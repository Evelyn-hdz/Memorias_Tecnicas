import { PartialType } from '@nestjs/mapped-types';
import { CreateEvidenciaBdnasDto } from './create-evidencia_bdna.dto';

export class UpdateEvidenciaBdnasDto extends PartialType(
  CreateEvidenciaBdnasDto,
) {}
