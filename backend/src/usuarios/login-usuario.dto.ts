import { IsEmail, IsString, IsNotEmpty, MaxLength } from 'class-validator'

export class LoginUsuarioDto {
  @IsEmail()
  @MaxLength(150)
  correo: string

  @IsString()
  @IsNotEmpty()
  @MaxLength(72)
  password: string
}