// src/telecomunicaciones/facturas_conmutador/dto/create-factura_conmutador.dto.ts
import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  Min,
  IsDateString,
} from 'class-validator';

export class CreateFacturaConmutadorDto {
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
  @IsDateString(
    {},
    { message: 'Fecha_actualizacion debe ser ISO (YYYY-MM-DD)' },
  )
  Fecha_actualizacion?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
