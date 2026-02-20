import { PartialType } from '@nestjs/mapped-types';
import { CreateEvilisCompDto } from './create-evilis_comp.dto';

export class UpdateEvilisCompDto extends PartialType(CreateEvilisCompDto) {}
