import { PartialType } from '@nestjs/mapped-types';
import { CreateResponsivasEquiposVasDto } from './create-responsivas_equipos_va.dto';

export class UpdateResponsivasEquiposVasDto extends PartialType(
  CreateResponsivasEquiposVasDto,
) {}
