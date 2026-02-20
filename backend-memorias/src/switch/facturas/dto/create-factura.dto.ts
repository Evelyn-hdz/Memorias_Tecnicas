// src/telecomunicaciones/facturas_switch/dto/create-facturas_switch.dto.ts
import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  Min,
  IsDateString,
} from 'class-validator';

export class CreateFacturasSwitchDto {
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
  Fecha_actualizacion?: string; // YYYY-MM-DD

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
