// src/telecomunicaciones/responsivas_equipos_site/dto/create-responsivas_equipos_site.dto.ts
import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  IsDateString,
} from 'class-validator';

export class CreateResponsivasEquiposSiteDto {
  @IsString()
  @MaxLength(120)
  Nombre: string;

  @IsOptional()
  @IsString()
  @MaxLength(4000)
  Observaciones?: string;

  @IsInt()
  Version: number;

  @IsDateString()
  Fecha: string; // Se recibe como string ISO, se transformará a Date en el service

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
