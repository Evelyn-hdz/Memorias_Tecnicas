// src/documentacion/evidenciaabc/dto/update-evidenciaabc.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateEvidenciaABCDto } from './create-evidenciaabc.dto';

export class UpdateEvidenciaABCDto extends PartialType(CreateEvidenciaABCDto) {}
