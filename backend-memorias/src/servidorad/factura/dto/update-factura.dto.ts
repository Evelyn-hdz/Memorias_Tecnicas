import { PartialType } from '@nestjs/mapped-types';
import { CreateFacturasServidorADDto } from './create-factura.dto';

export class UpdateFacturasServidorADDto extends PartialType(
  CreateFacturasServidorADDto,
) {}
