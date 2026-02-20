// src/telecomunicaciones/diag_troc/dto/create-diag_troc.dto.ts
import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  IsDateString,
} from 'class-validator';

export class CreateDiagTrocDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  Version_actual?: number; // default en DB = 1

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string; // ISO 8601 (YYYY-MM-DD)

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
