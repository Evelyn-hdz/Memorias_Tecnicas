import {
  IsInt,
  IsOptional,
  IsString,
  IsDateString,
  MaxLength,
} from 'class-validator';

export class CreateFacturasSiteDto {
  @IsString()
  @MaxLength(30)
  NombreFS: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  Observaciones?: string;

  @IsInt()
  Version: number;

  // Acepta 'YYYY-MM-DD'
  @IsDateString({}, { message: 'Fecha debe ser ISO (YYYY-MM-DD)' })
  Fecha: string;

  // El archivo 'manual' llega por multipart/form-data
  @IsInt()
  sucursal_id: number;
}
