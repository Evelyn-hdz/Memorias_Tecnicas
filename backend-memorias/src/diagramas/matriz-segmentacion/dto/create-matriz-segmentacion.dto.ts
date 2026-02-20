// src/telecomunicaciones/matriz_segmentacion/dto/create-matriz_segmentacion.dto.ts
import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateMatrizSegmentacionDto {
  @IsString()
  @IsNotEmpty()
  Nombre_matriz: string;

  @IsString()
  @IsOptional()
  Descripcion?: string;

  @IsInt()
  @IsNotEmpty()
  sucursal_id: number;
}
