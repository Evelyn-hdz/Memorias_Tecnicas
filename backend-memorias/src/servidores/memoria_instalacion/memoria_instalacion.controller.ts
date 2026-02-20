// src/telecomunicaciones/memoria_instalacion/memoria_instalacion.controller.ts
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-return */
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
  BadRequestException,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import type { Response } from 'express';

import { MemoriaInstalacionService } from './memoria_instalacion.service';
import { CreateMemoriaInstalacionDto } from './dto/create-memoria_instalacion.dto';
import { UpdateMemoriaInstalacionDto } from './dto/update-memoria_instalacion.dto';

// Almacén en disco
const storage = diskStorage({
  destination: './uploads/memoria_instalacion',
  filename: (_req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + extname(file.originalname));
  },
});

// Filtros de archivos
// eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
const fileFilter = (_req: any, file: Express.Multer.File, cb: Function) => {
  const lower = extname(file.originalname).toLowerCase();
  const isDocx =
    file.mimetype ===
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    lower === '.docx';
  const isXlsx =
    file.mimetype ===
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
    lower === '.xlsx';

  if (!isDocx && !isXlsx) {
    return cb(
      new BadRequestException('Solo se aceptan archivos .docx o .xlsx'),
      false,
    );
  }
  cb(null, true);
};

@Controller('telecomunicaciones/memoria_instalacion')
export class MemoriaInstalacionController {
  constructor(private readonly service: MemoriaInstalacionService) {}

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'manual_word', maxCount: 1 },
        { name: 'manual_excel', maxCount: 1 },
      ],
      { storage, fileFilter },
    ),
  )
  create(
    @Body() dto: CreateMemoriaInstalacionDto,
    @UploadedFiles()
    files?: {
      manual_word?: Express.Multer.File[];
      manual_excel?: Express.Multer.File[];
    },
  ) {
    return this.service.create(dto, files);
  }

  /* -------- LISTAR POR SUCURSAL (opcional) -------- */
  @Get()
  findAll(@Query('sucursal_id') sucursal_id?: string) {
    return this.service.findAll(sucursal_id ? Number(sucursal_id) : undefined);
  }

  /* -------- READ ONE -------- */
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  /* -------- VER WORD -------- */
  @Get(':id/word')
  async verWord(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const data = await this.service.getWord(id);
    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    );
    res.setHeader(
      'Content-Disposition',
      'inline; filename="memoria_instalacion.docx"',
    );
    res.send(data);
  }

  /* -------- VER EXCEL -------- */
  @Get(':id/excel')
  async verExcel(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const data = await this.service.getExcel(id);
    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    );
    res.setHeader(
      'Content-Disposition',
      'inline; filename="memoria_instalacion.xlsx"',
    );
    res.send(data);
  }

  /* -------- UPDATE -------- */
  @Patch(':id')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'manual_word', maxCount: 1 },
        { name: 'manual_excel', maxCount: 1 },
      ],
      { storage, fileFilter },
    ),
  )
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateMemoriaInstalacionDto,
    @UploadedFiles()
    files?: {
      manual_word?: Express.Multer.File[];
      manual_excel?: Express.Multer.File[];
    },
  ) {
    return this.service.update(id, dto, files);
  }

  /* -------- DELETE -------- */
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
