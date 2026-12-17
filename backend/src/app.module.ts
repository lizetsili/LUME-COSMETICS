
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

import { Producto } from './productos/producto.entity.js';
import { ProductosModule } from './productos/productos.module.js';

import { Usuario } from './usuarios/usuario.entity.js';
import { UsuariosModule } from './usuarios/usuarios.module.js';

import { Acceso } from './accesos/acceso.entity.js';
import { AccesosModule } from './accesos/accesos.module.js';

import { CorreoModule } from './correo/correo.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      entities: [Producto, Usuario, Acceso],
      synchronize: true,
      ssl: {
        rejectUnauthorized: true,
      },
    }),

    ProductosModule,
    UsuariosModule,
    AccesosModule,
    CorreoModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
