import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm'

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ length: 100 })
  nombre: string

  @Column({ unique: true, length: 150 })
  correo: string

  @Column({ select: false })
  password: string

  @Column({ default: 'cliente', length: 20 })
  rol: string

  @Column({ default: true })
  activo: boolean
}