// src/telecomunicaciones/garantia_servidor_ad/dto/create-garantia_servidor_ad.dto.ts
import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  IsDateString,
} from 'class-validator';

export class CreateGarantiaServidorAdDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  Version_actual?: number; // Si no lo envías, en DB queda en 1 por DEFAULT

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string; // yyyy-mm-dd

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
