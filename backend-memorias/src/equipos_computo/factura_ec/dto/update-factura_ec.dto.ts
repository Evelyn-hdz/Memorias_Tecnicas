import { PartialType } from '@nestjs/mapped-types';
import { CreateFacturaEcDto } from './create-factura_ec.dto';

export class UpdateFacturaEcDto extends PartialType(CreateFacturaEcDto) {}
