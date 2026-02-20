// src/matriz_de_usuarios/matriz_de_usuarios.controller.ts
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

import { MatrizUsuariosService } from './matriz_de_usuarios.service';
import { CreateMatrizUsuariosDto } from './dto/create-matriz_de_usuario.dto';
import { UpdateMatrizUsuariosDto } from './dto/update-matriz_de_usuario.dto';

const storage = diskStorage({
  destination: './uploads/matriz_usuarios',
  filename: (_req, file, cb) => {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + extname(file.originalname));
  },
});

@Controller('responsivas/matriz_usuarios')
export class MatrizUsuariosController {
  constructor(private readonly service: MatrizUsuariosService) {}

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'manual', maxCount: 1 }], { storage }),
  )
  create(
    @Body() dto: CreateMatrizUsuariosDto,
    @UploadedFiles() files: { manual?: Express.Multer.File[] },
  ) {
    return this.service.create(dto, files);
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
    res.send(data);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateMatrizUsuariosDto,
  ) {
    return this.service.update(id, dto);
  }

  @Patch(':id/manual')
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'manual', maxCount: 1 }], { storage }),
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
