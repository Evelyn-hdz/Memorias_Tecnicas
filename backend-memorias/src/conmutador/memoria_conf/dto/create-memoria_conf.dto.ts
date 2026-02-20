import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  Min,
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
  @Min(1)
  Version_actual?: number; // default 1 (lo mantiene la BD si no lo mandas)

  @IsOptional()
  @IsDateString({}, { message: 'Fecha_actualizacion debe ser YYYY-MM-DD' })
  Fecha_actualizacion?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
