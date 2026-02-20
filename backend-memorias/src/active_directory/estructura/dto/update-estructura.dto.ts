import { PartialType } from '@nestjs/mapped-types';
import { CreateEstructuraAdDto } from './create-estructura.dto';

export class UpdateEstructuraAdDto extends PartialType(CreateEstructuraAdDto) {}
