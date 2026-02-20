// src/telecomunicaciones/ficha_enlaces/dto/create-ficha_enlace.dto.ts
import {
  IsDateString,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateFichaEnlaceDto {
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
  Version_actual?: number;

  @IsOptional()
  @IsDateString()
  // ISO-8601, ej: "2026-02-19"
  Fecha_actualizacion?: string;
}
