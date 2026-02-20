import { PartialType } from '@nestjs/mapped-types';
import { CreatePatchPanelDto } from './create-patch_panel.dto';

export class UpdatePatchPanelDto extends PartialType(CreatePatchPanelDto) {}
