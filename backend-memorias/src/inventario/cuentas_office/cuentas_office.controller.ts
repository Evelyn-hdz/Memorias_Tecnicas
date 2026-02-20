// src/telecomunicaciones/cuentas_office/cuentas_office.controller.ts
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
import { CuentasOfficeService } from './cuentas_office.service';
import { CreateCuentasOfficeDto } from './dto/create-cuentas_office.dto';
import { UpdateCuentasOfficeDto } from './dto/update-cuentas_office.dto';

@Controller('inventario/cuentas_office')
export class CuentasOfficeController {
  constructor(private readonly service: CuentasOfficeService) {}

  @Post()
  create(@Body() dto: CreateCuentasOfficeDto) {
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
    @Body() dto: UpdateCuentasOfficeDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
