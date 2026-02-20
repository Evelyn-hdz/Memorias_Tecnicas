/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class EstadoService {
  constructor(private dataSource: DataSource) {}

  async obtenerEstadoDiagramas() {
    const controldecambios = await this.dataSource.query(
      `SELECT COUNT(*) AS total FROM Control_de_cambios`,
    );
    const fichatecnica = await this.dataSource.query(
      `SELECT COUNT(*) AS total FROM Ficha_tecnicaCC`,
    );
    const memoriainstalacion = await this.dataSource.query(
      `SELECT COUNT(*) AS total FROM Memoria_instalacion`,
    );
    const planml = await this.dataSource.query(
      `SELECT COUNT(*) AS total FROM Plan_ML`,
    );

    return {
      controldecambios: controldecambios[0].total > 0,
      fichatecnica: fichatecnica[0].total > 0,
      memoriainstalacion: memoriainstalacion[0].total > 0,
      planml: planml[0].total > 0,
    };
  }
}
