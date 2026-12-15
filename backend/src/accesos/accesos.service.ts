
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Acceso } from './acceso.entity.js';

@Injectable()
export class AccesosService {
  constructor(
    @InjectRepository(Acceso)
    private readonly accesosRepository: Repository<Acceso>,
  ) {}

  // REGISTRAR INGRESO O SALIDA
  async registrar(datos: {
    usuario: string;
    correo: string;
    evento: string;
    rol: string;
    ip?: string;
    navegador?: string;
  }) {
    const acceso = this.accesosRepository.create(datos);
    return await this.accesosRepository.save(acceso);
  }

  // OBTENER HISTORIAL
  async obtenerTodos() {
    return await this.accesosRepository.find({
      order: { fecha: 'DESC' },
    });
  }

  // LIMPIAR HISTORIAL
  async limpiar() {
    await this.accesosRepository.clear();

    return {
      mensaje: 'Historial de accesos eliminado correctamente.',
    };
  }
}
