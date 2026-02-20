// src/telecomunicaciones/codigos-de-seguridad/codigos-de-seguridad.controller.ts
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import { CodigosDeSeguridadService } from './codigos-de-seguridad.service';
import { CreateCodigosDeSeguridadDto } from './dto/create-codigos-de-seguridad.dto';
import { UpdateCodigosDeSeguridadDto } from './dto/update-codigos-de-seguridad.dto';

@Controller('fireycod/codigos-de-seguridad')
export class CodigosDeSeguridadController {
  constructor(private readonly service: CodigosDeSeguridadService) {}

  @Post()
  create(@Body() dto: CreateCodigosDeSeguridadDto) {
    return this.service.create(dto);
  }

  /* -------- LISTAR POR SUCURSAL -------- */
  @Get()
  findAll(@Query('sucursal_id') sucursal_id?: string) {
    return this.service.findAll(sucursal_id ? Number(sucursal_id) : undefined);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCodigosDeSeguridadDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
