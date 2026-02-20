// src/telecomunicaciones/aterrizar_rack/dto/create-aterrizar_rack.dto.ts
import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  IsDateString,
} from 'class-validator';

export class CreateAterrizarRackDto {
  @IsString()
  @MaxLength(30)
  NombreRack: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  Version_actual?: number; // si no lo envías, se usa el DEFAULT (1) de la BD

  @IsOptional()
  @IsDateString()
  Fecha_actualizada?: string; // formato ISO 'YYYY-MM-DD'

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
