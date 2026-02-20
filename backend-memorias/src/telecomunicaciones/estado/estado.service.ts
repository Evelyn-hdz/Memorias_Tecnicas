/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class EstadoService {
  constructor(private dataSource: DataSource) {}

  async obtenerEstadoDiagramas() {
    const accesspoint = await this.dataSource.query(
      `SELECT COUNT(*) AS total FROM Access_point`,
    );
    const enlacesdeinternet = await this.dataSource.query(
      `SELECT COUNT(*) AS total FROM Enlaces_de_internet`,
    );
    const Switch = await this.dataSource.query(
      `SELECT COUNT(*) AS total FROM Switch`,
    );

    return {
      accesspoint: accesspoint[0].total > 0,
      enlacesdeinternet: enlacesdeinternet[0].total > 0,
      Switch: Switch[0].total > 0,
    };
  }
}
