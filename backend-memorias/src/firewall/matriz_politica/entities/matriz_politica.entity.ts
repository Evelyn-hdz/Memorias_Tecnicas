// src/firewall/matriz_politica/entities/matriz_politica.entity.ts
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('matriz_politica')
export class MatrizPolitica {
  @PrimaryGeneratedColumn({ name: 'id' })
  id: number;

  @Column({ name: 'nombre', type: 'varchar', length: 150 })
  nombre: string;

  @Column({ name: 'descripcion', type: 'varchar', length: 500, nullable: true })
  descripcion?: string;

  @Column({ name: 'manual', type: 'varbinary', length: 'MAX', nullable: true })
  manual?: Buffer | null;

  @Column({ name: 'manual_path', type: 'varchar', length: 255, nullable: true })
  manual_path?: string | null;

  @Column({ name: 'version', type: 'varchar', length: 30 })
  version: string;

  @Column({ name: 'fecha', type: 'datetime' })
  fecha: Date;

  // FK REAL
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
