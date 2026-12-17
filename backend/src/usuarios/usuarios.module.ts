
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { Usuario } from './usuario.entity.js';
import { UsuariosService } from './usuario.service.js';
import { UsuariosController } from './usuarios.controller.js';
import { JwtStrategy } from './jwt.strategy.js';
import { CorreoModule } from '../correo/correo.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Usuario]),
    CorreoModule,

    PassportModule.register({
      defaultStrategy: 'jwt',
    }),

    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.getOrThrow<string>('JWT_SECRET'),
        signOptions: { expiresIn: '1h' },
      }),
    }),
  ],

  controllers: [UsuariosController],

  providers: [
    UsuariosService,
    JwtStrategy,
  ],

  exports: [
    UsuariosService,
    PassportModule,
  ],
})
export class UsuariosModule {}
