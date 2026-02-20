// src/telecomunicaciones/responsivas_claves_ycontrasenas/dto/update-responsivas_claves_ycontrasenas.dto.ts
import {
  IsInt,
  IsOptional,
  IsString,
  IsDateString,
  Min,
} from 'class-validator';

export class UpdateResponsivasClavesyContrasenasDto {
  @IsOptional()
  @IsString()
  Nombre_responsiva?: string;

  @IsOptional()
  @IsString()
  Descripcion?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  Version_actual?: number;

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
