import { Controller, Get } from '@nestjs/common';
import { EstadoService } from './estado.service';

@Controller('estado-modulos')
export class EstadoController {
  constructor(private readonly estadoService: EstadoService) {}

  @Get()
  getEstado() {
    return this.estadoService.obtenerEstado();
  }
}
