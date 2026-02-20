import { PartialType } from '@nestjs/mapped-types';
import { CreateFichaTecConmutadorDto } from './create-ficha_tec.dto';

export class UpdateFichaTecConmutadorDto extends PartialType(
  CreateFichaTecConmutadorDto,
) {}
