import { PartialType } from '@nestjs/mapped-types';
import { CreateFacturaLicenciaDto } from './create-factura.dto';

export class UpdateFacturaLicenciaDto extends PartialType(
  CreateFacturaLicenciaDto,
) {}
