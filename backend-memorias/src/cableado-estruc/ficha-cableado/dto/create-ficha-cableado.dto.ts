// src/telecomunicaciones/ficha_cableado/dto/create-ficha_cableado.dto.ts
import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  Min,
  IsDateString,
} from 'class-validator';

export class CreateFichaCableadoDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  Version_actual?: number; // por defecto 1 en DB

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string; // formato ISO: 'YYYY-MM-DD'

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
