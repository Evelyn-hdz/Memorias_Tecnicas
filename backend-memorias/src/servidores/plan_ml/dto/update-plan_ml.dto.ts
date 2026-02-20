import { PartialType } from '@nestjs/mapped-types';
import { CreatePlanMlDto } from './create-plan_ml.dto';

export class UpdatePlanMlDto extends PartialType(CreatePlanMlDto) {}
