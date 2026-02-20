// src/telecomunicaciones/evidencia_bdexterna/dto/update-evidencia_bdexterna.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateEvidenciaBdExternaDto } from './create-evidencia_bdexterna.dto';

export class UpdateEvidenciaBdExternaDto extends PartialType(
  CreateEvidenciaBdExternaDto,
) {}
