// src/telecomunicaciones/matriz_ad/dto/update-matriz_ad.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateMatrizADDto } from './create-matriz_ad.dto';

export class UpdateMatrizADDto extends PartialType(CreateMatrizADDto) {}
