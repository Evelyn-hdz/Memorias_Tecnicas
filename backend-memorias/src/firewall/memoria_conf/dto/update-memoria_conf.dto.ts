import { PartialType } from '@nestjs/mapped-types';
import { CreateMemoriaConfDto } from './create-memoria_conf.dto';

export class UpdateMemoriaConfDto extends PartialType(CreateMemoriaConfDto) {}
