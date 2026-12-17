
import {
  Injectable,
  ConflictException,
  UnauthorizedException,
  InternalServerErrorException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { randomBytes, createHash, timingSafeEqual } from 'crypto';

import { Usuario } from './usuario.entity.js';
import { JwtService } from '@nestjs/jwt';
import { CorreoService } from '../correo/correo.service.js';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuariosRepository: Repository<Usuario>,
    private readonly jwtService: JwtService,
    private readonly correoService: CorreoService,
  ) {}

  // REGISTRAR USUARIO
  async registrar(datos: {
    nombre: string;
    correo: string;
    password: string;
  }) {
    const correo = datos.correo.trim().toLowerCase();

    const existente = await this.usuariosRepository.findOne({
      where: { correo },
    });

    if (existente) {
      throw new ConflictException('Este correo ya está registrado');
    }

    const passwordHash = await bcrypt.hash(datos.password, 12);

    const usuario = this.usuariosRepository.create({
      nombre: datos.nombre.trim(),
      correo,
      password: passwordHash,
      rol: 'cliente',
      activo: true,
    });

    const guardado = await this.usuariosRepository.save(usuario);

    return {
      mensaje: 'Usuario registrado correctamente',
      usuario: {
        id: guardado.id,
        nombre: guardado.nombre,
        correo: guardado.correo,
        rol: guardado.rol,
      },
    };
  }

  // INICIAR SESIÓN
  async iniciarSesion(datos: {
    correo: string;
    password: string;
  }) {
    const correo = datos.correo.trim().toLowerCase();

    const usuario = await this.usuariosRepository
      .createQueryBuilder('usuario')
      .addSelect('usuario.password')
      .where('usuario.correo = :correo', { correo })
      .getOne();

    if (!usuario || !usuario.activo) {
      throw new UnauthorizedException(
        'Correo o contraseña incorrectos',
      );
    }

    const passwordCorrecta = await bcrypt.compare(
      datos.password,
      usuario.password,
    );

    if (!passwordCorrecta) {
      throw new UnauthorizedException(
        'Correo o contraseña incorrectos',
      );
    }

    const token = this.jwtService.sign({
      sub: usuario.id,
      correo: usuario.correo,
      rol: usuario.rol,
    });

    return {
      mensaje: 'Inicio de sesión correcto',
      access_token: token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        correo: usuario.correo,
        rol: usuario.rol,
      },
    };
  }

  // SOLICITAR ENLACE DE RESTABLECIMIENTO
  async solicitarRestablecimiento(datos: { correo: string }) {
    const correo = datos.correo.trim().toLowerCase();

    const respuesta = {
      mensaje:
        'Si el correo está registrado, recibirás un enlace para restablecer tu contraseña.',
    };

    const usuario = await this.usuariosRepository.findOne({
      where: { correo, activo: true },
    });

    if (!usuario) {
      return respuesta;
    }

    // Generar token aleatorio seguro
    const token = randomBytes(32).toString('hex');

    // Guardar solamente el hash del token
    usuario.tokenRestablecimientoHash = createHash('sha256')
      .update(token)
      .digest('hex');

    // El enlace tendrá una validez de 15 minutos
    usuario.tokenRestablecimientoExpira = new Date(
      Date.now() + 15 * 60 * 1000,
    );

    await this.usuariosRepository.save(usuario);

    try {
      const frontendUrl = (
        process.env.FRONTEND_URL || 'http://localhost:5173'
      ).replace(/\/+$/, '');

      const enlace =
        `${frontendUrl}/restablecer-password?token=` +
        encodeURIComponent(token);

      await this.correoService.enviarEnlaceRecuperacion(
        correo,
        enlace,
      );
    } catch (error) {
      console.error('ERROR AL ENVIAR ENLACE:', error);

      usuario.tokenRestablecimientoHash = null;
      usuario.tokenRestablecimientoExpira = null;

      await this.usuariosRepository.save(usuario);

      throw new InternalServerErrorException(
        'No se pudo enviar el correo. Inténtalo nuevamente.',
      );
    }

    return respuesta;
  }

  // RESTABLECER CONTRASEÑA MEDIANTE TOKEN
  async restablecerPassword(datos: {
    token: string;
    nuevaPassword: string;
  }) {
    if (
      !datos.nuevaPassword ||
      datos.nuevaPassword.length < 8
    ) {
      throw new BadRequestException(
        'La contraseña debe tener al menos 8 caracteres.',
      );
    }

    if (!datos.token) {
      throw new UnauthorizedException(
        'El enlace es inválido o ha vencido.',
      );
    }

    const tokenHash = createHash('sha256')
      .update(datos.token)
      .digest('hex');

    const usuario = await this.usuariosRepository
      .createQueryBuilder('usuario')
      .addSelect('usuario.tokenRestablecimientoHash')
      .where('usuario.tokenRestablecimientoHash = :tokenHash', {
        tokenHash,
      })
      .andWhere('usuario.activo = :activo', { activo: true })
      .getOne();

    if (
      !usuario ||
      !usuario.tokenRestablecimientoHash ||
      !usuario.tokenRestablecimientoExpira ||
      usuario.tokenRestablecimientoExpira.getTime() < Date.now()
    ) {
      throw new UnauthorizedException(
        'El enlace es inválido o ha vencido.',
      );
    }

    const hashGuardado = Buffer.from(
      usuario.tokenRestablecimientoHash,
      'hex',
    );

    const hashRecibido = Buffer.from(tokenHash, 'hex');

    if (
      hashGuardado.length !== hashRecibido.length ||
      !timingSafeEqual(hashGuardado, hashRecibido)
    ) {
      throw new UnauthorizedException(
        'El enlace es inválido o ha vencido.',
      );
    }

    // Actualizar contraseña
    usuario.password = await bcrypt.hash(
      datos.nuevaPassword,
      12,
    );

    // Invalidar el enlace después de utilizarlo
    usuario.tokenRestablecimientoHash = null;
    usuario.tokenRestablecimientoExpira = null;

    await this.usuariosRepository.save(usuario);

    return {
      mensaje: 'Contraseña actualizada correctamente.',
    };
  }
}
