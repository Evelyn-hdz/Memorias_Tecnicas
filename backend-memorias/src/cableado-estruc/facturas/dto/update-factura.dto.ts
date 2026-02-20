// src/telecomunicaciones/facturas/dto/update-factura.dto.ts
import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  IsDateString,
} from 'class-validator';

export class UpdateFacturaDto {
  @IsOptional()
  @IsString()
  @MaxLength(30)
  Nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Tipo?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;

  @IsOptional()
  @IsInt()
  Version_actual?: number; // si no lo mandas y subes manual se incrementa

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string;
}
