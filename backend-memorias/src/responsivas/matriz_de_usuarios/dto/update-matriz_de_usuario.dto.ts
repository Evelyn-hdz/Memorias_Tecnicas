import { PartialType } from '@nestjs/mapped-types';
import { CreateMatrizUsuariosDto } from './create-matriz_de_usuario.dto';

export class UpdateMatrizUsuariosDto extends PartialType(
  CreateMatrizUsuariosDto,
) {}
