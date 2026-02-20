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

import { TelefonosExtService } from './telefonos_ext.service';
import { CreateTelefonosExtDto } from './dto/create-telefonos_ext.dto';
import { UpdateTelefonosExtDto } from './dto/update-telefonos_ext.dto';

@Controller('inventario/telefonos_ext')
export class TelefonosExtController {
  constructor(private readonly service: TelefonosExtService) {}

  @Post()
  create(@Body() dto: CreateTelefonosExtDto) {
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
    @Body() dto: UpdateTelefonosExtDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
