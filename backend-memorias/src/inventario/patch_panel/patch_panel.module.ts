import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PatchPanel } from './entities/patch_panel.entity';
import { PatchPanelService } from './patch_panel.service';
import { PatchPanelController } from './patch_panel.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PatchPanel, Sucursal])],
  controllers: [PatchPanelController],
  providers: [PatchPanelService],
  exports: [TypeOrmModule, PatchPanelService],
})
export class PatchPanelModule {}
