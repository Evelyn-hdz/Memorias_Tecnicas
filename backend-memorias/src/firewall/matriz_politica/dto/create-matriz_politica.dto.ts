// src/firewall/matriz_politica/dto/create-matriz_politica.dto.ts
import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  IsDateString,
} from 'class-validator';

export class CreateMatrizPoliticaDto {
  @IsString()
  @MaxLength(150)
  nombre: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  descripcion?: string;

  @IsString()
  @MaxLength(30)
  version: string;

  // ISO 8601 (ej. "2026-02-12" o "2026-02-12T00:00:00Z")
  @IsDateString()
  fecha: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
