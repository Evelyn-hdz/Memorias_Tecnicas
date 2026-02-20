import { PartialType } from '@nestjs/mapped-types';
import { CreateFichaTecDto } from './create-ficha_tec.dto';

export class UpdateFichaTecDto extends PartialType(CreateFichaTecDto) {}
