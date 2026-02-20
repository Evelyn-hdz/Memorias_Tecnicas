// src/telecomunicaciones/etiquetado-r-yp/dto/create-etiquetado-r-yp.dto.ts
import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateEtiquetadoRyPDto {
  @IsString()
  @IsNotEmpty()
  Nombre_etiquetado: string;

  @IsString()
  @IsOptional()
  Descripcion?: string;

  @IsInt()
  @IsNotEmpty()
  sucursal_id: number;
}
