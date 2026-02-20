// src/telecomunicaciones/impresoras/dto/update-impresora.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateImpresoraDto } from './create-impresora.dto';

export class UpdateImpresoraDto extends PartialType(CreateImpresoraDto) {}
