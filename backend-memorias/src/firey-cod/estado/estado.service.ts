/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class EstadoService {
  constructor(private dataSource: DataSource) {}

  async obtenerEstado() {
    const firewall = await this.dataSource.query(
      `SELECT COUNT(*) AS total FROM Firewall`,
    );
    const planMarcado = await this.dataSource.query(
      `SELECT COUNT(*) AS total FROM Plan_Marcado`,
    );
    const etiquetado = await this.dataSource.query(
      `SELECT COUNT(*) AS total FROM Etiquetado_RyP`,
    );
    const codigos = await this.dataSource.query(
      `SELECT COUNT(*) AS total FROM CodigosDeSeguridad`,
    );
    const diagramas = await this.dataSource.query(
      `SELECT COUNT(*) AS total FROM DiagramasDeTroncales`,
    );
    const memoria = await this.dataSource.query(
      `SELECT COUNT(*) AS total FROM Memoria_Confy_Equi`,
    );

    return {
      firewall: firewall[0].total > 0,
      plan_marcado: planMarcado[0].total > 0,
      etiquetado: etiquetado[0].total > 0,
      codigos: codigos[0].total > 0,
      diagramas: diagramas[0].total > 0,
      memoria: memoria[0].total > 0,
    };
  }
}
