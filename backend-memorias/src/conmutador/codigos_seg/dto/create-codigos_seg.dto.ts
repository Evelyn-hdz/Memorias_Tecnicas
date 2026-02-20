// src/telecomunicaciones/codigo_seg/dto/create-codigo_seg.dto.ts
import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  IsDateString,
} from 'class-validator';

export class CreateCodigoSegConmutadorDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  Version_actual?: number;

  @IsDateString(
    {},
    { message: 'Fecha_actualizacion debe tener formato ISO (YYYY-MM-DD)' },
  )
  Fecha_actualizacion: string; // se espera YYYY-MM-DD

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
