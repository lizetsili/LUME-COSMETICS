import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from './producto.entity.js';

@Injectable()
export class ProductosService {
  constructor(
    @InjectRepository(Producto)
    private readonly productosRepository: Repository<Producto>,
  ) {}

  // Obtener todos los productos
  async obtenerTodos(): Promise<Producto[]> {
  return this.productosRepository.find({
    where: { activo: true },
  });
}
async obtenerDesactivados(): Promise<Producto[]> {
  return this.productosRepository.find({
    where: { activo: false },
  });
}


  // Obtener un producto por su ID
  async obtenerUno(id: number): Promise<Producto> {
  const producto = await this.productosRepository.findOneBy({
    id,
    activo: true,
  });

  if (!producto) {
    throw new NotFoundException('Producto no encontrado');
  }

  return producto;
}

  // Crear un producto
  async crear(datos: Partial<Producto>): Promise<Producto> {
  const producto = this.productosRepository.create({
    ...datos,
    activo: true,
  });

  return this.productosRepository.save(producto);
}

  // Actualizar un producto
  async actualizar(
  id: number,
  datos: Partial<Producto>,
): Promise<Producto> {
  const producto = await this.obtenerUno(id);

  delete datos.id;
  delete datos.activo;

  Object.assign(producto, datos);

  return this.productosRepository.save(producto);
}

  // Eliminar un producto solo (marcar como inactivo)
  async eliminar(id: number): Promise<Producto> {
  const producto = await this.obtenerUno(id);

  producto.activo = false;

  return this.productosRepository.save(producto);
}
async reactivar(id: number): Promise<Producto> {
  const producto = await this.productosRepository.findOneBy({ id });

  if (!producto) {
    throw new NotFoundException('Producto no encontrado');
  }

  producto.activo = true;

  return this.productosRepository.save(producto);
}
// Eliminar producto definitivamente
async eliminarDefinitivamente(id: number): Promise<void> {
  const producto = await this.productosRepository.findOneBy({ id });

  if (!producto) {
    throw new NotFoundException('Producto no encontrado');
  }

  await this.productosRepository.remove(producto);
}
}
