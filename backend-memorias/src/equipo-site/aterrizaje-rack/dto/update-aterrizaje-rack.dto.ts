// src/telecomunicaciones/aterrizar_rack/dto/update-aterrizar_rack.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateAterrizarRackDto } from './create-aterrizaje-rack.dto';

export class UpdateAterrizarRackDto extends PartialType(
  CreateAterrizarRackDto,
) {}
