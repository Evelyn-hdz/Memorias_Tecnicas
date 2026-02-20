import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  IsDateString,
} from 'class-validator';

export class CreateTabletaDto {
  @IsString()
  @MaxLength(30)
  Marca: string;

  @IsString()
  @MaxLength(30)
  Modelo: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Serie?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Color?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  HDD?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Memoria?: string;

  @IsString()
  @MaxLength(30)
  Usuario: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Cuenta?: string;

  @IsString()
  @MaxLength(30)
  Contrasena: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Factura?: string;

  @IsOptional()
  @IsDateString()
  Fecha?: string; // formato ISO: 'YYYY-MM-DD'

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Proveedor?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Cubo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  CableCarga?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  PlumaTactil?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
