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

import { TabletasService } from './tabletas.service';
import { CreateTabletaDto } from './dto/create-tableta.dto';
import { UpdateTabletaDto } from './dto/update-tableta.dto';

@Controller('inventario/tabletas')
export class TabletasController {
  constructor(private readonly service: TabletasService) {}

  @Post()
  create(@Body() dto: CreateTabletaDto) {
    return this.service.create(dto);
  }

  /* -------- LISTAR POR SUCURSAL (opcional) -------- */
  @Get()
  findAll(@Query('sucursal_id') sucursal_id?: string) {
    return this.service.findAll(sucursal_id ? Number(sucursal_id) : undefined);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTabletaDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
