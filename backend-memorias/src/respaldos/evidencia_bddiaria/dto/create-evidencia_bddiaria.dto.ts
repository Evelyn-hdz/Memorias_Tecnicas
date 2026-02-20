import {
  IsString,
  IsOptional,
  MaxLength,
  IsInt,
  IsDateString,
} from 'class-validator';

export class CreateEvidenciaBDDiariaDto {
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
  @IsDateString()
  Fecha_actualizacion?: string;
}
