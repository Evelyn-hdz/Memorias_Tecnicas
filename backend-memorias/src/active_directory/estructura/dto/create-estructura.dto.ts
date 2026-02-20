import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  IsDateString,
} from 'class-validator';

export class CreateEstructuraAdDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  // Si no lo envías, la BD pone 1 por defecto
  @IsOptional()
  @IsInt()
  Version_actual?: number;

  @IsOptional()
  @IsDateString({}, { message: 'Fecha_actualizacion debe ser YYYY-MM-DD' })
  Fecha_actualizacion?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
