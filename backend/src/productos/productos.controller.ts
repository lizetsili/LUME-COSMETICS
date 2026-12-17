
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  UseGuards,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';

import cloudinary from '../cloudinary.js';
import { JwtAuthGuard } from '../usuarios/jwt-auth.guard.js';
import { RolesGuard } from '../usuarios/roles.guard.js';
import { ProductosService } from './productos.service.js';
import { Producto } from './producto.entity.js';
import { CrearProductoDto } from './crear-producto.dto.js';

@Controller('productos')
export class ProductosController {
  constructor(
    private readonly productosService: ProductosService,
  ) {}

  // Subir imagen a Cloudinary
  private subirImagen(archivo: Express.Multer.File): Promise<string> {
    return new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          { folder: 'lume-cosmetics' },
          (error, resultado) => {
            if (error) {
              reject(error);
              return;
            }

            if (!resultado) {
              reject(new Error('No se pudo subir la imagen'));
              return;
            }

            resolve(resultado.secure_url);
          },
        )
        .end(archivo.buffer);
    });
  }

  // Mostrar todos los productos
  @Get()
  obtenerTodos(): Promise<Producto[]> {
    return this.productosService.obtenerTodos();
  }

  @Get('desactivados')
  obtenerDesactivados(): Promise<Producto[]> {
    return this.productosService.obtenerDesactivados();
  }

  // Buscar un producto por ID
  @Get(':id')
  obtenerUno(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<Producto> {
    return this.productosService.obtenerUno(id);
  }

  // Crear producto
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Post()
  @UseInterceptors(
    FileInterceptor('imagen', {
      storage: memoryStorage(),
    }),
  )
  async crear(
    @Body() datos: CrearProductoDto,
    @UploadedFile() archivo?: Express.Multer.File,
  ): Promise<Producto> {
    if (archivo) {
      datos.imagen = await this.subirImagen(archivo);
    }

    return this.productosService.crear(datos);
  }

  // Actualizar producto
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Put(':id')
  @UseInterceptors(
    FileInterceptor('imagen', {
      storage: memoryStorage(),
    }),
  )
  async actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: Partial<Producto>,
    @UploadedFile() archivo?: Express.Multer.File,
  ): Promise<Producto> {
    if (archivo) {
      datos.imagen = await this.subirImagen(archivo);
    }

    return this.productosService.actualizar(id, datos);
  }

  // Eliminar producto lógicamente
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Delete(':id')
  eliminar(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<Producto> {
    return this.productosService.eliminar(id);
  }

  // Reactivar producto
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Put(':id/reactivar')
  reactivar(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<Producto> {
    return this.productosService.reactivar(id);
  }

  // Eliminar definitivamente
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Delete(':id/definitivo')
  async eliminarDefinitivamente(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<{ mensaje: string }> {
    await this.productosService.eliminarDefinitivamente(id);

    return {
      mensaje: 'Producto eliminado definitivamente',
    };
  }
}
