
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport'; //permite utilizar la autenticación.
import { JwtModule } from '@nestjs/jwt'; //administra los token de JWT
import { ConfigModule, ConfigService } from '@nestjs/config';

import { Usuario } from './usuario.entity.js';
import { UsuariosService } from './usuario.service.js';
import { UsuariosController } from './usuarios.controller.js';
import { JwtStrategy } from './jwt.strategy.js'; //CONTROLA LOS TOKEN

@Module({
  imports: [
    TypeOrmModule.forFeature([Usuario]),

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

  providers: [UsuariosService, JwtStrategy],

  exports: [UsuariosService, PassportModule],
})
export class UsuariosModule {}