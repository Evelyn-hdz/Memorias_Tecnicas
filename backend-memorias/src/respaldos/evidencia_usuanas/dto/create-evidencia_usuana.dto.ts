import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  IsDateString,
  Min,
} from 'class-validator';

export class CreateEvidenciaUsuanasDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;

  // La BD tiene default 1; lo dejamos opcional.
  @IsOptional()
  @IsInt()
  @Min(1)
  Version_actual?: number;

  // Permite enviar fecha manualmente (YYYY-MM-DD). Si no, el servicio pondrá la fecha actual.
  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string;
}
