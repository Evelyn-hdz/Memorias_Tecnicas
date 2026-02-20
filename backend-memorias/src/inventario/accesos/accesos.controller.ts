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

import { AccesosService } from './accesos.service';
import { CreateAccesosDto } from './dto/create-acceso.dto';
import { UpdateAccesosDto } from './dto/update-acceso.dto';

@Controller('inventario/accesos')
export class AccesosController {
  constructor(private readonly service: AccesosService) {}

  @Post()
  create(@Body() dto: CreateAccesosDto) {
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
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateAccesosDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
