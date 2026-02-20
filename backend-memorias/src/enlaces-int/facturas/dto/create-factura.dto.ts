// src/telecomunicaciones/facturas_enlaces/dto/create-factura_enlace.dto.ts
import { IsInt, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateFacturaEnlaceDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
