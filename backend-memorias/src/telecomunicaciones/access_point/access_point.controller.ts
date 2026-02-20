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

import { AccessPointService } from './access_point.service';
import { CreateAccessPointDto } from './dto/create-access_point.dto';
import { UpdateAccessPointDto } from './dto/update-access_point.dto';

const storage = diskStorage({
  destination: './uploads/access_point',
  filename: (_req, file, cb) => {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + extname(file.originalname));
  },
});

@Controller('telecomunicaciones/access_point')
export class AccessPointController {
  constructor(private readonly service: AccessPointService) {}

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
    @Body() dto: CreateAccessPointDto,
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
    @Body() dto: UpdateAccessPointDto,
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
