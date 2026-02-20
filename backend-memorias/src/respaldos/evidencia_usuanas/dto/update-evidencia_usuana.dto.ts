import { PartialType } from '@nestjs/mapped-types';
import { CreateEvidenciaUsuanasDto } from './create-evidencia_usuana.dto';

export class UpdateEvidenciaUsuanasDto extends PartialType(
  CreateEvidenciaUsuanasDto,
) {}
