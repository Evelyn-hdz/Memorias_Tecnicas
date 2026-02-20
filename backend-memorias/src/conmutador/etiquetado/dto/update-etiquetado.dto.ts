import { PartialType } from '@nestjs/mapped-types';
import { CreateEtiquetadoDto } from './create-etiquetado.dto';

export class UpdateEtiquetadoDto extends PartialType(CreateEtiquetadoDto) {}
