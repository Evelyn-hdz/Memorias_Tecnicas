// src/telecomunicaciones/matriz_licencia/dto/create-matriz_licencia.dto.ts
import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  IsPositive,
  IsDateString,
} from 'class-validator';

export class CreateMatrizLicenciaDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  @IsPositive()
  Version_actual?: number; // default 1 en BD

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string; // ISO: YYYY-MM-DD

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
