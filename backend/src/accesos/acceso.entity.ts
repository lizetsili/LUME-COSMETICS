
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('accesos')
export class Acceso {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  usuario: string;

  @Column()
  correo: string;

  @Column()
  evento: string;

  @Column()
  rol: string;

  @Column({ nullable: true })
  ip: string;

  @Column({ nullable: true })
  navegador: string;

  @CreateDateColumn()
  fecha: Date;
}
