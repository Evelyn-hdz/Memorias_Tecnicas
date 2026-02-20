import { PartialType } from '@nestjs/mapped-types';
import { CreateTabletaDto } from './create-tableta.dto';

export class UpdateTabletaDto extends PartialType(CreateTabletaDto) {}
