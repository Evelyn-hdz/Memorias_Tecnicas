// src/telecomunicaciones/matriz_segmentacion/dto/update-matriz_segmentacion.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateMatrizSegmentacionDto } from './create-matriz-segmentacion.dto';

export class UpdateMatrizSegmentacionDto extends PartialType(
  CreateMatrizSegmentacionDto,
) {}
