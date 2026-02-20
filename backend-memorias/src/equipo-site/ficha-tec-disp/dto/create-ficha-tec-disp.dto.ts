// src/telecomunicaciones/ftdisp/dto/create-ftdisp.dto.ts
import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  IsDateString,
} from 'class-validator';

export class CreateFTDispDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  Version_actual?: number; // DB default = 1

  // Se manda como string 'YYYY-MM-DD'; validamos ISO date
  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
