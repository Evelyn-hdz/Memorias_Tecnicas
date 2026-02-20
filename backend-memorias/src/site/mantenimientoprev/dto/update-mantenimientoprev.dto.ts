// src/mantenimiento_prev/dto/update-mantenimiento_prev.dto.ts
import {
  IsInt,
  IsOptional,
  IsString,
  IsDateString,
  MaxLength,
  Min,
} from 'class-validator';

export class UpdateMantenimientoPrevDto {
  @IsOptional()
  @IsString()
  @MaxLength(30)
  NombreMP?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Tipo?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  Version_actual?: number;

  @IsOptional()
  @IsDateString(
    {},
    { message: 'Fecha_actualizacion debe tener formato YYYY-MM-DD' },
  )
  Fecha_actualizacion?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
