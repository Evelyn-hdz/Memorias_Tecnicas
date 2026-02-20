// src/telecomunicaciones/pruebas_pentascaner/entities/pruebas_pentascaner.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('pruebas_pentascaner')
export class PruebasPentascanerEntity {
  @PrimaryGeneratedColumn({ name: 'Id_prueba' })
  id: number;

  @Column({ name: 'Nombre_prueba', type: 'varchar', length: 100 })
  nombre: string;

  @Column({
    name: 'Descripcion',
    type: 'varchar',
    length: 'max',
    nullable: true,
  })
  descripcion: string | null;

  @Column({ name: 'Version_actual', type: 'int', default: 1 })
  versionActual: number;

  @Column({
    name: 'Fecha_actualizacion',
    type: 'datetime',
    default: () => 'GETDATE()',
  })
  fechaActualizacion: Date;

  @Column({ name: 'Manual', type: 'varbinary', length: 'MAX', nullable: true })
  manual?: Buffer | null;

  @Column({ name: 'ManualPath', type: 'varchar', length: 255, nullable: true })
  manualPath?: string | null;

  @ManyToOne(() => Sucursal, { nullable: false })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal: Sucursal;
}
