// src/telecomunicaciones/unodos/dto/update-unodos.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateUnodosDto } from './create-unodo.dto';
import { IsInt, IsOptional, Min } from 'class-validator';

export class UpdateUnodosDto extends PartialType(CreateUnodosDto) {
  @IsOptional()
  @IsInt()
  @Min(1)
  Version_actual?: number;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
