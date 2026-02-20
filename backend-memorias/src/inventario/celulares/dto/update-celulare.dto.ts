// src/telecomunicaciones/celulares/dto/update-celular.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateCelularDto } from './create-celulare.dto';

export class UpdateCelularDto extends PartialType(CreateCelularDto) {}
