// src/mantenimiento_prev/dto/create-mantenimiento_prev.dto.ts
import {
  IsInt,
  IsOptional,
  IsString,
  IsDateString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateMantenimientoPrevDto {
  @IsString()
  @MaxLength(30)
  NombreMP: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  Version_actual?: number; // si no lo envías, queda en 1 por default en DB

  @IsOptional()
  @IsDateString(
    {},
    { message: 'Fecha_actualizacion debe tener formato YYYY-MM-DD' },
  )
  Fecha_actualizacion?: string; // vendrá del form como string

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
