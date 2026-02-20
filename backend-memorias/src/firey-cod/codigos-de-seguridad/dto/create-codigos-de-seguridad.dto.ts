// src/telecomunicaciones/codigos-de-seguridad/dto/create-codigos-de-seguridad.dto.ts
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Matches,
} from 'class-validator';

export class CreateCodigosDeSeguridadDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  Equipo: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  Marca: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  Modelo: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  Serie: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  @Matches(/^(?:\d{1,3}\.){3}\d{1,3}$/, { message: 'IP inválida' })
  Ip: string;

  @IsInt()
  @IsNotEmpty()
  EXT: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  DID: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  Usuario: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
