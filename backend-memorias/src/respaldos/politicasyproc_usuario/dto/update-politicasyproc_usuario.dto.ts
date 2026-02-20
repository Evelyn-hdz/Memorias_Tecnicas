// src/documentos/politicasyproc_usuario/dto/update-politicasyproc_usuario.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreatePoliticasyprocUsuarioDto } from './create-politicasyproc_usuario.dto';

export class UpdatePoliticasyprocUsuarioDto extends PartialType(
  CreatePoliticasyprocUsuarioDto,
) {}
