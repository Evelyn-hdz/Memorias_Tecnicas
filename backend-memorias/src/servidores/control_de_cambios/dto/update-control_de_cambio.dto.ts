// src/control_de_cambios/dto/update-control_de_cambio.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateControlDeCambioDto } from './create-control_de_cambio.dto';
import { IsInt, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateControlDeCambioDto extends PartialType(
  CreateControlDeCambioDto,
) {
  @IsOptional()
  @IsString()
  @MaxLength(30)
  Nombre_cdc?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Tipo_cdc?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
