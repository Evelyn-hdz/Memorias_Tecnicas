import { Controller, Get } from '@nestjs/common';
import { EstadoService } from './estado.service';

@Controller()
export class EstadoController {
  constructor(private readonly estadoService: EstadoService) {}

  @Get('estado-telecomunicaciones')
  obtenerEstadoDiagramas() {
    return this.estadoService.obtenerEstadoDiagramas();
  }
}
