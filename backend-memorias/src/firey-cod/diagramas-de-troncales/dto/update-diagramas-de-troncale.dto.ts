// src/telecomunicaciones/diagramas-troncales/dto/update-diagramas_troncales.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateDiagramasTroncalesDto } from './create-diagramas-de-troncale.dto';

export class UpdateDiagramasTroncalesDto extends PartialType(
  CreateDiagramasTroncalesDto,
) {}
