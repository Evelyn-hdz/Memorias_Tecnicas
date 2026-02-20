import { PartialType } from '@nestjs/mapped-types';
import { CreateTelefonosExtDto } from './create-telefonos_ext.dto';

export class UpdateTelefonosExtDto extends PartialType(CreateTelefonosExtDto) {}
