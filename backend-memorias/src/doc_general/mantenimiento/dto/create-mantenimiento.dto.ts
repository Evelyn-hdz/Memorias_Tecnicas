// src/telecomunicaciones/mantenimiento/dto/create-mantenimiento.dto.ts
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateMantenimientoDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  Nombre_mant: string;

  @IsString()
  @IsOptional()
  Descripcion?: string;

  @IsInt()
  @IsNotEmpty()
  sucursal_id: number;
}
