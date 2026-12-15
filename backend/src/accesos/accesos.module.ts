
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Acceso } from './acceso.entity.js';
import { AccesosService } from './accesos.service.js';
import { AccesosController } from './accesos.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([Acceso])],
  controllers: [AccesosController],
  providers: [AccesosService],
  exports: [AccesosService],
})
export class AccesosModule {}
