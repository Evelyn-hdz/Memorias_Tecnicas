import { PartialType } from '@nestjs/mapped-types';
import { CreatePlanDeSustDto } from './create-plan-de-sust.dto';
import { IsInt, IsOptional } from 'class-validator';

export class UpdatePlanDeSustDto extends PartialType(CreatePlanDeSustDto) {
  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
