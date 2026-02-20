// src/politicas/politica_cancelacion/dto/update-politica_cancelacion.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreatePoliticaCancelacionDto } from './create-politica-de-cancelacion.dto';

export class UpdatePoliticaCancelacionDto extends PartialType(
  CreatePoliticaCancelacionDto,
) {}
