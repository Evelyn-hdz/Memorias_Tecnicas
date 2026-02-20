// src/telecomunicaciones/responsivas_claves_ycontrasenas/dto/create-responsivas_claves_ycontrasenas.dto.ts
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsDateString,
  Min,
} from 'class-validator';

export class CreateResponsivasClavesyContrasenasDto {
  @IsString()
  @IsNotEmpty()
  Nombre_responsiva: string;

  @IsString()
  @IsOptional()
  Descripcion?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  Version_actual?: number;

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string; // ISO (yyyy-mm-dd) ó con hora

  @IsInt()
  @IsNotEmpty()
  sucursal_id: number;
}
