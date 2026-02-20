import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  IsDateString,
} from 'class-validator';

export class CreateMatrizLicenciaDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  Version_actual?: number; // default 1 (se aplica en BD)

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string; // ISO 'YYYY-MM-DD'

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
