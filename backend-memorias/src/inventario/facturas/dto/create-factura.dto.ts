import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  IsDateString,
} from 'class-validator';

export class CreateFacturaDto {
  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsString()
  @MaxLength(30)
  Marca: string;

  @IsString()
  @MaxLength(30)
  Modelo: string;

  @IsString()
  @MaxLength(30)
  Serie: string;

  @IsString()
  @MaxLength(30)
  Procesador: string;

  @IsString()
  @MaxLength(30)
  Memoria: string;

  @IsString()
  @MaxLength(30)
  DD: string;

  @IsString()
  @MaxLength(30)
  InicioGarantia: string;

  @IsString()
  @MaxLength(30)
  Factura: string;

  // Acepta 'YYYY-MM-DD'
  @IsDateString()
  Fecha: string;

  @IsString()
  @MaxLength(30)
  Proveedor: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
