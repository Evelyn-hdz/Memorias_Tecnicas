// src/telecomunicaciones/diagrama_rack/dto/create-diagrama_rack.dto.ts
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateDiagramaRackDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  Nombre_diagrama: string;

  @IsString()
  @IsOptional()
  Descripcion?: string;

  @IsInt()
  @IsNotEmpty()
  sucursal_id: number;
}
