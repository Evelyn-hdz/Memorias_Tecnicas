// src/telecomunicaciones/diagramas-troncales/dto/create-diagramas_troncales.dto.ts
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateDiagramasTroncalesDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  NombreTroc: string;

  @IsString()
  @IsOptional()
  Tipo?: string;

  @IsInt()
  @IsNotEmpty()
  sucursal_id: number;
}
