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

import { FichaTecService } from './ficha_tec.service';
import { CreateFichaTecDto } from './dto/create-ficha_tec.dto';
import { UpdateFichaTecDto } from './dto/update-ficha_tec.dto';

// Configuración de almacenamiento local
const storage = diskStorage({
  destination: './uploads/ficha_tec',
  filename: (_req, file, cb) => {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + extname(file.originalname));
  },
});

@Controller('firewall/ficha_tec')
export class FichaTecController {
  constructor(private readonly service: FichaTecService) {}

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'manual', maxCount: 1 }], { storage }),
  )
  async create(
    @Body() dto: CreateFichaTecDto,
    @UploadedFiles() files: { manual?: Express.Multer.File[] },
  ) {
    return await this.service.create(dto, files);
  }

  @Get()
  async findAll(@Query('sucursal_id') sucursal_id?: string) {
    // Convertimos explícitamente a número para evitar errores de tipo en el Service
    const id = sucursal_id ? parseInt(sucursal_id, 10) : undefined;
    return await this.service.findAll(id);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return await this.service.findOne(id);
  }

  @Get(':id/manual')
  async getManual(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const pdf = await this.service.getManual(id);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'inline; filename=manual.pdf');
    return res.send(pdf);
  }

  @Patch(':id')
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'manual', maxCount: 1 }], { storage }),
  )
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateFichaTecDto,
    @UploadedFiles() files?: { manual?: Express.Multer.File[] },
  ) {
    return await this.service.update(id, dto, files);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return await this.service.remove(id);
  }
}
