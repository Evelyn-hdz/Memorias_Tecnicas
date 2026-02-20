// src/telecomunicaciones/access_point/dto/update-access_point.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateAccessPointDto } from './create-access_point.dto';

export class UpdateAccessPointDto extends PartialType(CreateAccessPointDto) {}
