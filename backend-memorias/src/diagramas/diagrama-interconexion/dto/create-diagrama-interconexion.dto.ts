// src/telecomunicaciones/diagrama-interconexion/dto/create-diagrama_interconexion.dto.ts
import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateDiagramaInterconexionDto {
  @IsString()
  @IsNotEmpty()
  Nombre_diagrama: string;

  @IsString()
  @IsOptional()
  Descripcion?: string;

  @IsInt()
  @IsNotEmpty()
  sucursal_id: number;
}
