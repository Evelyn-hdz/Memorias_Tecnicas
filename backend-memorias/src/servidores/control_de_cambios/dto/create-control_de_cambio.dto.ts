// src/control_de_cambios/dto/create-control_de_cambio.dto.ts
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateControlDeCambioDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  Nombre_cdc: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  Tipo_cdc: string;

  // Igual que access_point: sucursal_id es opcional y numérica
  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
