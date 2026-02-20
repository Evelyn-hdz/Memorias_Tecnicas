// src/telecomunicaciones/diagrama-interconexion/dto/update-diagrama_interconexion.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateDiagramaInterconexionDto } from './create-diagrama-interconexion.dto';

export class UpdateDiagramaInterconexionDto extends PartialType(
  CreateDiagramaInterconexionDto,
) {}
