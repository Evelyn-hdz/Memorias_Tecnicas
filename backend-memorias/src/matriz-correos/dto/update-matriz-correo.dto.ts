import { PartialType } from '@nestjs/mapped-types';
import { CreateMatrizCorreosDto } from './create-matriz-correo.dto';

export class UpdateMatrizCorreosDto extends PartialType(
  CreateMatrizCorreosDto,
) {}
