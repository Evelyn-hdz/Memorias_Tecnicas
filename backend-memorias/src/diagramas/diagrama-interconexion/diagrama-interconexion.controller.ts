// src/telecomunicaciones/diagrama-interconexion/diagrama_interconexion.controller.ts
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

import { DiagramaInterconexionService } from './diagrama-interconexion.service';
import { CreateDiagramaInterconexionDto } from './dto/create-diagrama-interconexion.dto';
import { UpdateDiagramaInterconexionDto } from './dto/update-diagrama-interconexion.dto';

const storage = diskStorage({
  destination: './uploads/diagramas',
  filename: (_req, file, cb) => {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + extname(file.originalname));
  },
});

@Controller('diagramas/diagrama_interconexion')
export class DiagramaInterconexionController {
  constructor(private readonly service: DiagramaInterconexionService) {}

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'manual', maxCount: 1 }], { storage }),
  )
  create(
    @Body() dto: CreateDiagramaInterconexionDto,
    @UploadedFiles() files: { manual?: Express.Multer.File[] },
  ) {
    return this.service.create(dto, files.manual);
  }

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
    res.setHeader('Content-Disposition', 'inline; filename="manual.pdf"');
    res.send(data);
  }

  @Patch(':id')
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'manual', maxCount: 1 }], { storage }),
  )
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateDiagramaInterconexionDto,
    @UploadedFiles() files?: { manual?: Express.Multer.File[] },
  ) {
    return this.service.update(id, dto, files?.manual);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
