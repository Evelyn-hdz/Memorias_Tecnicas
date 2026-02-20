import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  IsDateString,
} from 'class-validator';

export class CreateMemoriaConfDto {
  @IsOptional()
  @IsString()
  @MaxLength(30)
  Nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Tipo?: string;

  @IsOptional()
  @IsInt()
  Version_actual?: number; // default en DB = 1

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string; // 'YYYY-MM-DD'

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
