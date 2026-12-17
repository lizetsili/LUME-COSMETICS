
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class CorreoService {
  private transporter: nodemailer.Transporter;

  constructor(private configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: this.configService.get<string>('Kalegria047@gmail.com'),
        pass: this.configService.get<string>('abcdefghijklmnop'),
      },
    });
  }

  async enviarEnlaceRecuperacion(
    correoDestino: string,
    enlace: string,
  ) {
    await this.transporter.sendMail({
      from: `"LUMÉ COSMETICS" <${this.configService.get<string>('Kalegria047@gmail.com')}>`,
      to: correoDestino,
      subject: 'Recuperación de contraseña - LUMÉ COSMETICS',
      html: `
        <div style="
          font-family: Arial, sans-serif;
          background-color: #fff5f7;
          padding: 30px;
          color: #3d3035;
          text-align: center;
        ">
          <div style="
            max-width: 500px;
            margin: auto;
            background: white;
            padding: 35px;
            border-radius: 15px;
          ">
            <h1 style="color: #b76e79;">
              LUMÉ COSMETICS
            </h1>

            <h2>Recuperación de contraseña</h2>

            <p>
              Hemos recibido una solicitud para restablecer
              la contraseña de tu cuenta.
            </p>

            <p>
              Haz clic en el siguiente botón para crear
              una nueva contraseña:
            </p>

            <a
              href="${enlace}"
              style="
                display: inline-block;
                background-color: #b76e79;
                color: white;
                padding: 14px 25px;
                text-decoration: none;
                border-radius: 8px;
                font-weight: bold;
              "
            >
              Restablecer mi contraseña
            </a>

            <p style="margin-top: 25px;">
              Este enlace caduca en 15 minutos y solo
              puede utilizarse una vez.
            </p>

            <p style="font-size: 13px; color: #888;">
              Si no solicitaste este cambio, ignora este correo.
            </p>

            <hr style="border: 0; border-top: 1px solid #eee;">

            <p style="color: #b76e79;">
              LUMÉ COSMETICS 💗
            </p>
          </div>
        </div>
      `,
    });
  }
  
}
