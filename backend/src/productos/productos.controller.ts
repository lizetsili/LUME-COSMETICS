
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
} from '@nestjs/common';
import { JwtAuthGuard } from '../usuarios/jwt-auth.guard.js';
import { RolesGuard } from '../usuarios/roles.guard.js';

import { ProductosService } from './productos.service.js';
import { Producto } from './producto.entity.js';
import { CrearProductoDto } from './crear-producto.dto.js';
import {
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('productos')
export class ProductosController {
  constructor(
    private readonly productosService: ProductosService,
  ) {}

  // Mostrar todos los productos
  @Get()
  obtenerTodos(): Promise<Producto[]> {
    return this.productosService.obtenerTodos();
  }
  @Get('desactivados')
obtenerDesactivados(): Promise<Producto[]> {
  return this.productosService.obtenerDesactivados();
}

  // Buscar un producto por su ID
  @Get(':id')
  obtenerUno(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<Producto> {
    return this.productosService.obtenerUno(id);
  }


  // Crear producto con imagen (SOLO ADMINISTRADOR)
@UseGuards(JwtAuthGuard, RolesGuard)
@Post()
@UseInterceptors(
  FileInterceptor('imagen', {
    storage: diskStorage({
      destination: './uploads',
      filename: (req, file, callback) => {
        const nombreUnico = `${Date.now()}${extname(file.originalname)}`;
        callback(null, nombreUnico);
      },
    }),
  }),
)
crear(
  @Body() datos: CrearProductoDto,
  @UploadedFile() archivo?: {
    filename: string;
  },
): Promise<Producto> {
  if (archivo) {
    datos.imagen = `/uploads/${archivo.filename}`;
  }

  return this.productosService.crear(datos);
}


  // Actualizar producto con imagen
@UseGuards(JwtAuthGuard, RolesGuard)
@Put(':id')
@UseInterceptors(
  FileInterceptor('imagen', {
    storage: diskStorage({
      destination: './uploads',
      filename: (req, file, callback) => {
        const nombreUnico = `${Date.now()}${extname(file.originalname)}`;
        callback(null, nombreUnico);
      },
    }),
  }),
)
actualizar(
  @Param('id', ParseIntPipe) id: number,
  @Body() datos: Partial<Producto>,
  @UploadedFile() archivo?: {
    filename: string;
  },
): Promise<Producto> {
  if (archivo) {
    datos.imagen = `/uploads/${archivo.filename}`;
  }

  return this.productosService.actualizar(id, datos);
}

  // Eliminar un producto
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Delete(':id')
  eliminar(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<Producto> {
  return this.productosService.eliminar(id);
}

  // Reactivar un producto
  @UseGuards(JwtAuthGuard, RolesGuard)
@Put(':id/reactivar')
reactivar(
  @Param('id', ParseIntPipe) id: number,
): Promise<Producto> {
  return this.productosService.reactivar(id);
}

  // Eliminar producto definitivamente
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
