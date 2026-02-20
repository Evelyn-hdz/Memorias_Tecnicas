import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  Min,
  IsDateString,
} from 'class-validator';

export class CreateFacturaEcDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;

  // El backend tiene default 1. Si lo mandas, debe ser >= 1
  @IsOptional()
  @IsInt()
  @Min(1)
  Version_actual?: number;

  // Normalmente la setea el backend; la dejo opcional por si importas históricos
  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string;
}
