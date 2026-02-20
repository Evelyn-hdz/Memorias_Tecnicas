// src/telecomunicaciones/politica_uso/dto/update-politica_uso.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreatePoliticaUsoDto } from './create-politicas-de-uso.dto';

export class UpdatePoliticaUsoDto extends PartialType(CreatePoliticaUsoDto) {}
