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

import { PlanMlService } from './plan_ml.service';
import { CreatePlanMlDto } from './dto/create-plan_ml.dto';
import { UpdatePlanMlDto } from './dto/update-plan_ml.dto';

/* ---------------- MULTER: docx ---------------- */
const storage = diskStorage({
  destination: './uploads/plan_ml',
  filename: (_req, file, cb) => {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + extname(file.originalname)); // .docx
  },
});

@Controller('telecomunicaciones/plan_ml')
export class PlanMlController {
  constructor(private readonly service: PlanMlService) {}

  /* -------- CREATE (manual opcional .docx) -------- */
  @Post()
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'manual', maxCount: 1 }], { storage }),
  )
  create(
    @Body() dto: CreatePlanMlDto,
    @UploadedFiles()
    files: {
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

  /* -------- READ ONE -------- */
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  /* -------- DESCARGAR / VER MANUAL .DOCX -------- */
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

  /* -------- UPDATE (JSON + manual opcional) -------- */
  @Patch(':id')
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'manual', maxCount: 1 }], { storage }),
  )
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePlanMlDto,
    @UploadedFiles()
    files?: {
      manual?: Express.Multer.File[];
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
