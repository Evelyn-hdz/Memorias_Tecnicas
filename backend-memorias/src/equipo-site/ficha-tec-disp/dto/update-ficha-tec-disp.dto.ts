// src/telecomunicaciones/ftdisp/dto/update-ftdisp.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateFTDispDto } from './create-ficha-tec-disp.dto';

export class UpdateFTDispDto extends PartialType(CreateFTDispDto) {}
