import { PartialType } from '@nestjs/mapped-types';
import { CreateEvidenciaBDDiariaDto } from './create-evidencia_bddiaria.dto';

export class UpdateEvidenciaBDDiariaDto extends PartialType(
  CreateEvidenciaBDDiariaDto,
) {}
