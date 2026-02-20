// src/telecomunicaciones/responsivas_claves_ycontrasenas/responsivas_claves_ycontrasenas.controller.ts
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UploadedFiles,
  UseInterceptors,
  Res,
  Query,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import type { Response } from 'express';

import { ResponsivasClavesyContrasenasService } from './responsivas-claves-ycontrasenas.service';
import { CreateResponsivasClavesyContrasenasDto } from './dto/create-responsivas-claves-ycontrasena.dto';
import { UpdateResponsivasClavesyContrasenasDto } from './dto/update-responsivas-claves-ycontrasena.dto';

const storage = diskStorage({
  destination: './uploads/responsivas_claves_ycontrasenas',
  filename: (_req, file, cb) => {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + extname(file.originalname));
  },
});

@Controller('responsivas/responsivas_claves_ycontrasenas')
export class ResponsivasClavesyContrasenasController {
  constructor(private readonly service: ResponsivasClavesyContrasenasService) {}

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'manual', maxCount: 1 }], { storage }),
  )
  create(
    @Body() dto: CreateResponsivasClavesyContrasenasDto,
    @UploadedFiles() files?: { manual?: Express.Multer.File[] },
  ) {
    return this.service.create(dto, files);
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

  @Get(':id/manual')
  async verManual(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const data = await this.service.getManual(id);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      'inline; filename="manual_responsiva.pdf"',
    );
    res.send(data);
  }

  @Patch(':id')
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'manual', maxCount: 1 }], { storage }),
  )
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateResponsivasClavesyContrasenasDto,
    @UploadedFiles() files?: { manual?: Express.Multer.File[] },
  ) {
    return this.service.update(id, dto, files);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
