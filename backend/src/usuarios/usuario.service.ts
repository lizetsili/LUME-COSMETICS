import {
  Injectable,
  ConflictException,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import * as bcrypt from 'bcrypt'
import { Usuario } from './usuario.entity.js'
import { UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuariosRepository: Repository<Usuario>,
    private readonly jwtService: JwtService,
  ) {}
  async registrar(datos: {
    nombre: string
    correo: string
    password: string
  }) {
    const correo = datos.correo.trim().toLowerCase()

    const existente = await this.usuariosRepository.findOne({
      where: { correo },
    })

    if (existente) {
      throw new ConflictException('Este correo ya está registrado')
    }

    const passwordHash = await bcrypt.hash(datos.password, 12)

    const usuario = this.usuariosRepository.create({
      nombre: datos.nombre.trim(),
      correo,
      password: passwordHash,
      rol: 'cliente',
      activo: true,
    })

    const guardado = await this.usuariosRepository.save(usuario)

    return {
      mensaje: 'Usuario registrado correctamente',
      usuario: {
        id: guardado.id,
        nombre: guardado.nombre,
        correo: guardado.correo,
        rol: guardado.rol,
      },
    }
  }
  async iniciarSesion(datos: {
  correo: string
  password: string
}) {
  const correo = datos.correo.trim().toLowerCase()

  const usuario = await this.usuariosRepository
    .createQueryBuilder('usuario')
    .addSelect('usuario.password')
    .where('usuario.correo = :correo', { correo })
    .getOne()

  if (!usuario || !usuario.activo) {
    throw new UnauthorizedException('Correo o contraseña incorrectos')
  }

  const passwordCorrecta = await bcrypt.compare(
    datos.password,
    usuario.password,
  )

  if (!passwordCorrecta) {
    throw new UnauthorizedException('Correo o contraseña incorrectos')
  }

  const token = this.jwtService.sign({
    sub: usuario.id,
    correo: usuario.correo,
    rol: usuario.rol,
  })

  return {
    mensaje: 'Inicio de sesión correcto',
    access_token: token,
    usuario: {
      id: usuario.id,
      nombre: usuario.nombre,
      correo: usuario.correo,
      rol: usuario.rol,
    },
  }
}

async recuperarPassword(datos: {
  correo: string;
  nuevaPassword: string;
}) {
  const correo = datos.correo.trim().toLowerCase();

  const usuario = await this.usuariosRepository.findOne({
    where: { correo, activo: true },
  });

  if (!usuario) {
    throw new UnauthorizedException(
      'No encontramos una cuenta registrada con ese correo.',
    );
  }

  const passwordHash = await bcrypt.hash(
    datos.nuevaPassword,
    12,
  );

  usuario.password = passwordHash;

  await this.usuariosRepository.save(usuario);

  return {
    mensaje: 'Contraseña actualizada correctamente.',
  };
}

}