/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-return */
// src/control_de_cambios/control_de_cambios.controller.ts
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
  BadRequestException,
  Res,
  Query,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import type { Response } from 'express';

import { ControlDeCambiosService } from './control_de_cambios.service';
import { CreateControlDeCambioDto } from './dto/create-control_de_cambio.dto';
import { UpdateControlDeCambioDto } from './dto/update-control_de_cambio.dto';

const storage = diskStorage({
  destination: './uploads/control_cambios',
  filename: (_req, file, cb) => {
    const name = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, name + extname(file.originalname));
  },
});

// eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
const fileFilter = (_req: any, file: Express.Multer.File, cb: Function) => {
  const ok =
    file.mimetype ===
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    extname(file.originalname).toLowerCase() === '.docx';

  if (!ok) {
    return cb(
      new BadRequestException('El manual debe ser un archivo .docx'),
      false,
    );
  }
  cb(null, true);
};

@Controller('servidores/control_de_cambios') // puedes moverlo a 'telecomunicaciones/control_de_cambios' si deseas
export class ControlDeCambiosController {
  constructor(private readonly service: ControlDeCambiosService) {}

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'manual', maxCount: 1 }], {
      storage,
      fileFilter,
    }),
  )
  create(
    @Body() dto: CreateControlDeCambioDto,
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
    const bin = await this.service.getManual(id);
    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    );
    res.setHeader('Content-Disposition', 'inline; filename="manual.docx"');
    res.send(bin);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateControlDeCambioDto,
  ) {
    return this.service.update(id, dto);
  }

  @Patch(':id/manual')
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'manual', maxCount: 1 }], {
      storage,
      fileFilter,
    }),
  )
  updateManual(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFiles() files: { manual?: Express.Multer.File[] },
  ) {
    return this.service.updateManual(id, files);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
