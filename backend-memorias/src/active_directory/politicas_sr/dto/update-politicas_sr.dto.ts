// src/seguridad/politicas_sr/dto/update-politicas_sr.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreatePoliticasSrDto } from './create-politicas_sr.dto';

export class UpdatePoliticasSrDto extends PartialType(CreatePoliticasSrDto) {}
