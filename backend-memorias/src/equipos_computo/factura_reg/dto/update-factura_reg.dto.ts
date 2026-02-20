import { PartialType } from '@nestjs/mapped-types';
import { CreateFacturaRegDto } from './create-factura_reg.dto';

export class UpdateFacturaRegDto extends PartialType(CreateFacturaRegDto) {}
