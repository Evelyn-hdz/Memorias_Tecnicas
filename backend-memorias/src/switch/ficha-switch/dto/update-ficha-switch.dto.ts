// src/telecomunicaciones/ficha_switch/dto/update-ficha_switch.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateFichaSwitchDto } from './create-ficha-switch.dto';

export class UpdateFichaSwitchDto extends PartialType(CreateFichaSwitchDto) {}
