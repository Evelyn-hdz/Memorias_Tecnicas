// src/telecomunicaciones/access_point/dto/create-access_point.dto.ts
import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  Matches,
} from 'class-validator';

export class CreateAccessPointDto {
  @IsString()
  @MaxLength(15)
  @Matches(/^(?:\d{1,3}\.){3}\d{1,3}$/, { message: 'IP inválida' })
  IP_AP: string;

  @IsString()
  @MaxLength(30)
  Nombre_host: string;

  @IsOptional()
  @IsString()
  @MaxLength(40)
  Serie?: string;

  @IsString()
  @MaxLength(30)
  Usuario: string;

  @IsString()
  @MaxLength(30)
  Contrasena: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Acceso?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Frecuencia?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  SSID?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Ubicacion?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
