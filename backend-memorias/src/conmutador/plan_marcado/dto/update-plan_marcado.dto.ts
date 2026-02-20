import { PartialType } from '@nestjs/mapped-types';
import { CreatePlanMarcadoDto } from './create-plan_marcado.dto';

export class UpdatePlanMarcadoDto extends PartialType(CreatePlanMarcadoDto) {}
