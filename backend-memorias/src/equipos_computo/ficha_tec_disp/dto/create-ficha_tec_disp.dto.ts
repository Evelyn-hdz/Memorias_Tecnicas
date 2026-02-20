// src/telecomunicaciones/ficha_tec_disp/dto/create-ficha_tec_disp.dto.ts
import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  IsDateString,
  Min,
} from 'class-validator';

export class CreateFichaTecDispDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  Version_actual?: number; // default: 1

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string; // ISO string (YYYY-MM-DD)
}
