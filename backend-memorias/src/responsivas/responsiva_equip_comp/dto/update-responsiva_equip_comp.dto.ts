import { PartialType } from '@nestjs/mapped-types';
import { CreateResponsivaEquipCompDto } from './create-responsiva_equip_comp.dto';

export class UpdateResponsivaEquipCompDto extends PartialType(
  CreateResponsivaEquipCompDto,
) {}
