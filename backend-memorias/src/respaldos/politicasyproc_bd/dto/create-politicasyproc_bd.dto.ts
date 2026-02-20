// src/documentacion/politicasyproc_bd/dto/create-politicasyproc_bd.dto.ts
import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  IsDateString,
} from 'class-validator';

export class CreatePoliticasyprocBdDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  Version_actual?: number; // por defecto 1 en BD si no lo envías

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string; // formato ISO (YYYY-MM-DD)

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
