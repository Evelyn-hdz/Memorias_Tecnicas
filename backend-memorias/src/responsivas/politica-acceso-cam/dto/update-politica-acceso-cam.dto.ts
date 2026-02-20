import { PartialType } from '@nestjs/mapped-types';
import { CreatePoliticaAccesoCamDto } from './create-politica-acceso-cam.dto';

export class UpdatePoliticaAccesoCamDto extends PartialType(
  CreatePoliticaAccesoCamDto,
) {}
