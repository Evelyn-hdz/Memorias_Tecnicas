import { PartialType } from '@nestjs/mapped-types';
import { CreateNodosDto } from './create-nodo.dto';
import { IsInt, IsOptional } from 'class-validator';

export class UpdateNodosDto extends PartialType(CreateNodosDto) {
  @IsInt()
  @IsOptional()
  Version_actual?: number;
}
