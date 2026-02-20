// src/inventario_general/inventario_general.controller.ts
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

import { InventarioGeneralService } from './inventario_general.service';
import { CreateInventarioGeneralDto } from './dto/create-inventario_general.dto';
import { UpdateInventarioGeneralDto } from './dto/update-inventario_general.dto';

@Controller('inventario/inventario_general')
export class InventarioGeneralController {
  constructor(private readonly service: InventarioGeneralService) {}

  @Post()
  create(@Body() dto: CreateInventarioGeneralDto) {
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
    @Body() dto: UpdateInventarioGeneralDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
