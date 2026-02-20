// src/telecomunicaciones/celulares/dto/create-celular.dto.ts
import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  IsDateString,
} from 'class-validator';

export class CreateCelularDto {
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

  // Usuario asignado al equipo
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
  Fecha?: string;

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
  @IsInt()
  sucursal_id?: number;
}
