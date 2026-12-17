
import {
  Controller,
  Post,
  Body,
  Get,
  UseGuards,
  Request,
} from '@nestjs/common';

import { UsuariosService } from './usuario.service.js';
import { RegistroUsuarioDto } from './registro-usuario.dto.js';
import { LoginUsuarioDto } from './login-usuario.dto.js';
import { JwtAuthGuard } from './jwt-auth.guard.js';

@Controller('usuarios')
export class UsuariosController {
  constructor(
    private readonly usuariosService: UsuariosService,
  ) {}

  // REGISTRO
  @Post('registro')
  registrar(@Body() datos: RegistroUsuarioDto) {
    return this.usuariosService.registrar(datos);
  }

  // INICIO DE SESIÓN
  @Post('login')
  iniciarSesion(@Body() datos: LoginUsuarioDto) {
    return this.usuariosService.iniciarSesion(datos);
  }

  // SOLICITAR ENLACE DE RECUPERACIÓN
  @Post('solicitar-restablecimiento')
  solicitarRestablecimiento(
    @Body() datos: { correo: string },
  ) {
    return this.usuariosService.solicitarRestablecimiento(datos);
  }

  // RESTABLECER CONTRASEÑA
  @Post('restablecer-password')
  restablecerPassword(
    @Body()
    datos: {
      token: string;
      nuevaPassword: string;
    },
  ) {
    return this.usuariosService.restablecerPassword(datos);
  }

  // PERFIL PROTEGIDO
  @UseGuards(JwtAuthGuard)
  @Get('perfil')
  obtenerPerfil(@Request() req: any) {
    return {
      mensaje: 'Token JWT válido',
      usuario: req.user,
    };
  }
}
