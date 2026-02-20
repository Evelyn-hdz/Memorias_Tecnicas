// src/telecomunicaciones/politica_uso/dto/create-politica_uso.dto.ts
import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  IsDateString,
  IsNotEmpty,
} from 'class-validator';

export class CreatePoliticaUsoDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  nombre: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  observaciones?: string;

  // versión puede ser "1.0.3" => lo dejamos como string
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  version: string;

  // ISO 8601 (YYYY-MM-DD o YYYY-MM-DDTHH:mm:ss)
  @IsDateString()
  fecha: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
