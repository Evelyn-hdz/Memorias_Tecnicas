// src/telecomunicaciones/ficha_enlaces/dto/update-ficha_enlace.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateFichaEnlaceDto } from './create-ficha-enlace.dto';

export class UpdateFichaEnlaceDto extends PartialType(CreateFichaEnlaceDto) {}
