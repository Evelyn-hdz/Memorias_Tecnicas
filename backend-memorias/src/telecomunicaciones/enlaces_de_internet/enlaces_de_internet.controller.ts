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

import { EnlacesDeInternetService } from './enlaces_de_internet.service';
import { CreateEnlacesDeInternetDto } from './dto/create-enlaces_de_internet.dto';
import { UpdateEnlacesDeInternetDto } from './dto/update-enlaces_de_internet.dto';

const storage = diskStorage({
  destination: './uploads/enlaces_de_internet',
  filename: (_req, file, cb) => {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + extname(file.originalname));
  },
});

@Controller('telecomunicaciones/enlaces_de_internet')
export class EnlacesDeInternetController {
  constructor(private readonly service: EnlacesDeInternetService) {}

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'imagen', maxCount: 1 },
        { name: 'manual', maxCount: 1 },
      ],
      { storage },
    ),
  )
  create(
    @Body() dto: CreateEnlacesDeInternetDto,
    @UploadedFiles()
    files: {
      imagen?: Express.Multer.File[];
      manual?: Express.Multer.File[];
    },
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

  @Get(':id/imagen')
  async verImagen(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const data = await this.service.getImagen(id);
    res.setHeader('Content-Type', 'image/jpeg');
    res.send(data);
  }

  @Get(':id/manual')
  async verManual(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const data = await this.service.getManual(id);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'inline; filename="manual.pdf"');
    res.send(data);
  }

  @Patch(':id')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'imagen', maxCount: 1 },
        { name: 'manual', maxCount: 1 },
      ],
      { storage },
    ),
  )
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEnlacesDeInternetDto,
    @UploadedFiles()
    files?: {
      imagen?: Express.Multer.File[];
      manual?: Express.Multer.File[];
    },
  ) {
    return this.service.update(id, dto, files);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
