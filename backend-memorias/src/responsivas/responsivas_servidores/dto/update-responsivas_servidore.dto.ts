// src/telecomunicaciones/responsivas_servidores/dto/update-responsivas_servidores.dto.ts
import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  IsDateString,
} from 'class-validator';

export class UpdateResponsivasServidoresDto {
  @IsString()
  @IsOptional()
  @MaxLength(255)
  Nombre_responsiva?: string;

  @IsString()
  @IsOptional()
  Descripcion?: string;

  @IsInt()
  @IsOptional()
  Version_actual?: number;

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string;

  @IsInt()
  @IsOptional()
  sucursal_id?: number;
}
