// src/licencias/facturas/dto/create-factura.dto.ts
import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  Min,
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
  @Min(1)
  Version_actual?: number; // default 1 (en DB)

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string; // formato ISO: "YYYY-MM-DD"

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
