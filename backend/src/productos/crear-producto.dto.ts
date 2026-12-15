import {
  IsString,
  IsNotEmpty,
  IsNumber,
  Min,
  MaxLength,
  IsOptional
} from 'class-validator';
import { Type } from 'class-transformer';

export class CrearProductoDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nombre: string;

  @IsString()
  @IsNotEmpty()
  descripcion: string;

  @Type(() => Number)
  @IsNumber()
  @IsNumber()
  @Min(0)
  precio: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  categoria: string;

  @Type(() => Number)
  @IsNumber()
  @IsNumber()
  @Min(0)
  stock: number;

  @IsOptional()
  @IsString()
  imagen?: string;
}