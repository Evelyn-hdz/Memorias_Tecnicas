// src/telecomunicaciones/facturas_cableado_estruc/dto/create-facturas_cableado_estruc.dto.ts
import { IsOptional, IsString, MaxLength, IsInt } from 'class-validator';

export class CreateFacturasCableadoEstrucDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;

  // Opcional: si quieres permitir que el cliente envíe la fecha
  @IsOptional()
  @IsString()
  Fecha_actualizacion?: string; // formato 'YYYY-MM-DD'
}
