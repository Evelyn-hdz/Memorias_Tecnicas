// src/telecomunicaciones/codigo_seg/dto/update-codigo_seg.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateCodigoSegConmutadorDto } from './create-codigos_seg.dto';
import { IsInt, IsOptional, Min } from 'class-validator';

export class UpdateCodigoSegConmutadorDto extends PartialType(
  CreateCodigoSegConmutadorDto,
) {
  @IsOptional()
  @IsInt()
  @Min(1)
  Version_actual?: number;
}
