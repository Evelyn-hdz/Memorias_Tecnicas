import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  IsDateString,
} from 'class-validator';

export class CreateEvilisCompDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  Version_actual?: number; // default: 1

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string; // formato ISO: YYYY-MM-DD

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
