
import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Req,
} from '@nestjs/common';

import { AccesosService } from './accesos.service.js';

@Controller('accesos')
export class AccesosController {
  constructor(
    private readonly accesosService: AccesosService,
  ) {}

  // REGISTRAR INGRESO O SALIDA
  @Post()
  registrar(@Body() datos: any, @Req() req: any) {
    return this.accesosService.registrar({
      ...datos,
      ip: req.ip,
      navegador: req.headers['user-agent'],
    });
  }

  // OBTENER HISTORIAL
  @Get()
  obtenerTodos() {
    return this.accesosService.obtenerTodos();
  }

  // LIMPIAR HISTORIAL
  @Delete()
  limpiar() {
    return this.accesosService.limpiar();
  }
}
