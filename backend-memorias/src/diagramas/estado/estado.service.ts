/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class EstadoService {
  constructor(private dataSource: DataSource) {}

  async obtenerEstadoDiagramas() {
    const diagramainter = await this.dataSource.query(
      `SELECT COUNT(*) AS total FROM DiagramaInterconexion`,
    );
    const diagramared = await this.dataSource.query(
      `SELECT COUNT(*) AS total FROM DiagramaDeRed`,
    );
    const diagramarack = await this.dataSource.query(
      `SELECT COUNT(*) AS total FROM DiagramaRacks`,
    );
    const matriz = await this.dataSource.query(
      `SELECT COUNT(*) AS total FROM MatrizSegmentacion`,
    );
    const unodos = await this.dataSource.query(
      `SELECT COUNT(*) AS total FROM UNodos`,
    );

    return {
      diagramainter: diagramainter[0].total > 0,
      diagramared: diagramared[0].total > 0,
      diagramarack: diagramarack[0].total > 0,
      matriz: matriz[0].total > 0,
      unodos: unodos[0].total > 0,
    };
  }
}
