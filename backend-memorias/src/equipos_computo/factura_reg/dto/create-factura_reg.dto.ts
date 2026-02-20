import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  IsDateString,
} from 'class-validator';

export class CreateFacturaRegDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  Version_actual?: number; // DB default = 1

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string; // ISO date string

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
