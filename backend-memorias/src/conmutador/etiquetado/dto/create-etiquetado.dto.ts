import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  Min,
  IsDateString,
} from 'class-validator';

export class CreateEtiquetadoDto {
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
  @Min(1)
  Version_actual?: number; // La BD tiene DEFAULT 1; si no lo mandas, el service lo setea

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string; // ISO date (YYYY-MM-DD)

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
