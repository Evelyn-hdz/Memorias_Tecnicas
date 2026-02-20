// src/telecomunicaciones/diagrama_rack/dto/update-diagrama_rack.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateDiagramaRackDto } from './create-diagrama-rack.dto';
import { IsInt, IsOptional } from 'class-validator';

export class UpdateDiagramaRackDto extends PartialType(CreateDiagramaRackDto) {
  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
