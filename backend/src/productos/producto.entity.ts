
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('productos')
export class Producto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nombre: string;

  @Column('text')
  descripcion: string;

  @Column('decimal', { precision: 10, scale: 2 })
  precio: number;

  @Column({ length: 50 })
  categoria: string;

  @Column({ default: 0 })
  stock: number;

  @Column({ default: true })
  activo: boolean;

  @Column({ type: 'varchar', length: 255, nullable: true })
  imagen: string;
}
