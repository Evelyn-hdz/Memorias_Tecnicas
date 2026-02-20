// src/telecomunicaciones/switch/dto/create-switch.dto.ts
import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  Matches,
} from 'class-validator';

export class CreateSwitchDto {
  @IsString()
  @MaxLength(15)
  @Matches(/^(?:\d{1,3}\.){3}\d{1,3}$/, { message: 'IP inválida' })
  IP_SW: string;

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
  Ubicacion?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
