import { PartialType } from '@nestjs/mapped-types';
import { CreateEnlacesDeInternetDto } from './create-enlaces_de_internet.dto';

export class UpdateEnlacesDeInternetDto extends PartialType(
  CreateEnlacesDeInternetDto,
) {}
