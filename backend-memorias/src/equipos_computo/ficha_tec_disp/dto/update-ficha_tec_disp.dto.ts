// src/telecomunicaciones/ficha_tec_disp/dto/update-ficha_tec_disp.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateFichaTecDispDto } from './create-ficha_tec_disp.dto';

export class UpdateFichaTecDispDto extends PartialType(CreateFichaTecDispDto) {}
