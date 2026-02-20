// src/telecomunicaciones/etiquetado-r-yp/dto/update-etiquetado-r-yp.dto.ts
import { IsInt, IsOptional, IsString } from 'class-validator';

export class UpdateEtiquetadoRyPDto {
  @IsString()
  @IsOptional()
  Nombre_etiquetado?: string;

  @IsString()
  @IsOptional()
  Descripcion?: string;

  @IsInt()
  @IsOptional()
  sucursal_id?: number;
}
