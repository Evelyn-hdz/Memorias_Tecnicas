import {
  IsOptional,
  IsString,
  MaxLength,
  Matches,
  IsInt,
} from 'class-validator';

export class CreateEnlacesDeInternetDto {
  @IsString()
  @MaxLength(15)
  @Matches(/^(?:\d{1,3}\.){3}\d{1,3}$/, { message: 'IP inválida' })
  IP_Gateway: string;

  @IsString()
  @MaxLength(30)
  Usuario: string;

  @IsString()
  @MaxLength(30)
  Contrasena: string;

  @IsString()
  @MaxLength(30)
  Enlace: string;

  @IsString()
  @MaxLength(30)
  Tipo_de_servicio: string;

  @IsString()
  @MaxLength(30)
  MB_Bajada: string;

  @IsString()
  @MaxLength(30)
  MB_Subida: string;

  @IsString()
  @MaxLength(30)
  Funcion: string;

  @IsString()
  @MaxLength(30)
  Ubicacion: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
