// src/telecomunicaciones/unodos/dto/create-unodos.dto.ts
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  IsDateString,
  Min,
} from 'class-validator';

export class CreateUnodosDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  Nombre_unodos: string;

  @IsOptional()
  @IsString()
  Descripcion?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  Version_actual?: number;

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string; // ISO string (el servicio la convierte a Date)

  @IsInt()
  @IsNotEmpty()
  sucursal_id: number;
}
