// src/telecomunicaciones/diag_troc/dto/update-diag_troc.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateDiagTrocDto } from './create-diag_troc.dto';
import { IsInt, IsOptional, Min, IsDateString } from 'class-validator';

export class UpdateDiagTrocDto extends PartialType(CreateDiagTrocDto) {
  @IsOptional()
  @IsInt()
  @Min(1)
  Version_actual?: number;

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
