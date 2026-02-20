// src/telecomunicaciones/evidencia_bdexterna/dto/create-evidencia_bdexterna.dto.ts
import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  IsDateString,
  Min,
} from 'class-validator';

export class CreateEvidenciaBdExternaDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  Version_actual?: number; // por defecto 1 si no se envía

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string; // ISO date (YYYY-MM-DD)
}
