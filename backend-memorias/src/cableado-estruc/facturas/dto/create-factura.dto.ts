// src/telecomunicaciones/facturas/dto/create-factura.dto.ts
import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  IsDateString,
} from 'class-validator';

export class CreateFacturaDto {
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
  Version_actual?: number; // por defecto 1 si no lo mandas

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string; // ISO 8601 (yyyy-mm-dd)
}
