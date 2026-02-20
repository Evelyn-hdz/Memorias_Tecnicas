// src/inventario_general/dto/create-inventario_general.dto.ts
import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  Matches,
  IsDateString,
  IsNumber,
} from 'class-validator';

export class CreateInventarioGeneralDto {
  @IsOptional()
  @IsString()
  @MaxLength(15)
  @Matches(/^(?:\d{1,3}\.){3}\d{1,3}$/, { message: 'IP inválida' })
  IP?: string;

  @IsString()
  @MaxLength(60)
  Nomenglatura: string; // Se respeta el nombre tal como lo proporcionaste

  @IsOptional()
  @IsString()
  @MaxLength(60)
  UsuarioEmple?: string;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  Departamento?: string;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  UsuarioSO?: string;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  Contrasena?: string;

  @IsOptional()
  @IsString()
  @MaxLength(40)
  Marca?: string;

  @IsOptional()
  @IsString()
  @MaxLength(40)
  Modelo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Tipo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  NS?: string;

  @IsOptional()
  @IsString()
  @MaxLength(40)
  Procesador?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Memoria?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  HDD?: string;

  @IsOptional()
  @IsDateString()
  InicioGarantia?: string; // ISO 8601 (YYYY-MM-DD)

  @IsOptional()
  @IsNumber()
  Antiguedad?: number; // años o unidad que uses

  @IsOptional()
  @IsString()
  @MaxLength(50)
  Factura?: string;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  Proveedor?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Office?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Antivirus?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
