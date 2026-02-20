import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  Min,
  IsDateString,
} from 'class-validator';

export class CreatePlanMarcadoDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  Version_actual?: number; // por defecto será 1 si no lo envías

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string; // ISO string (yyyy-mm-dd), opcional

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
