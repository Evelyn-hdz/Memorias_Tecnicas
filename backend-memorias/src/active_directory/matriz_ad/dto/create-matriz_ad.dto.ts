// src/telecomunicaciones/matriz_ad/dto/create-matriz_ad.dto.ts
import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  IsDateString,
  Min,
} from 'class-validator';

export class CreateMatrizADDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  Version_actual?: number; // por defecto 1 en BD

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string; // 'YYYY-MM-DD'
}
