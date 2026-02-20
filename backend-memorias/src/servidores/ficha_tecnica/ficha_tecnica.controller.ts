/* eslint-disable @typescript-eslint/no-unsafe-call */
// src/telecomunicaciones/ficha_tecnica/ficha_tecnica.controller.ts
import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UploadedFiles,
  UseInterceptors,
  Res,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import type { Response } from 'express';

import { FichaTecnicaService } from './ficha_tecnica.service';
import { CreateFichaTecnicaDto } from './dto/create-ficha_tecnica.dto';
import { UpdateFichaTecnicaDto } from './dto/update-ficha_tecnica.dto';

const storage = diskStorage({
  destination: './uploads/ficha_tecnica',
  filename: (_req, file, cb) => {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + extname(file.originalname));
  },
});

// eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
const fileFilter = (_req: any, file: Express.Multer.File, cb: Function) => {
  const ok =
    file.mimetype ===
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    extname(file.originalname).toLowerCase() === '.docx';

  if (!ok) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return cb(
      new BadRequestException('El manual debe ser un archivo .docx'),
      false,
    );
  }
  cb(null, true);
};

@Controller('telecomunicaciones/ficha_tecnica')
export class FichaTecnicaController {
  constructor(private readonly service: FichaTecnicaService) {}

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'manual', maxCount: 1 }], {
      storage,
      fileFilter,
    }),
  )
  create(
    @Body() dto: CreateFichaTecnicaDto,
    @UploadedFiles() files: { manual?: Express.Multer.File[] },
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
    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    );
    res.setHeader('Content-Disposition', 'inline; filename="manual.docx"');
    res.send(data);
  }

  @Patch(':id')
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'manual', maxCount: 1 }], {
      storage,
      fileFilter,
    }),
  )
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateFichaTecnicaDto,
    @UploadedFiles() files?: { manual?: Express.Multer.File[] },
  ) {
    return this.service.update(id, dto, files);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
