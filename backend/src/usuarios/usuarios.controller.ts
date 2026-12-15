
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
import { RecuperarPasswordDto } from './recuperar-password.dto.js';

@Controller('usuarios')
export class UsuariosController {
  constructor(
    private readonly usuariosService: UsuariosService,
  ) {}

  @Post('registro')
  registrar(@Body() datos: RegistroUsuarioDto) {
    return this.usuariosService.registrar(datos);
  }

  @Post('login')
  iniciarSesion(@Body() datos: LoginUsuarioDto) {
    return this.usuariosService.iniciarSesion(datos);
  }

  @Post('recuperar-password')
  recuperarPassword(@Body() datos: RecuperarPasswordDto) {
    return this.usuariosService.recuperarPassword(datos);
  }

  // RUTA PROTEGIDA PARA COMPROBAR JWT
  @UseGuards(JwtAuthGuard)
  @Get('perfil')
  obtenerPerfil(@Request() req: any) {
    return {
      mensaje: 'Token JWT válido',
      usuario: req.user,
    };
  }
}
