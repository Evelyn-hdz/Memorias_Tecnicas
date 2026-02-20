// src/telecomunicaciones/memoria_instalacion/entities/memoria_instalacion.entity.ts
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Memorias_instalacion')
export class MemoriaInstalacion {
  @PrimaryGeneratedColumn({ name: 'Id_memoriainst' })
  Id_memoriainst: number;

  @Column({ name: 'Nombre_instalacion', type: 'varchar', length: 60 })
  Nombre_instalacion: string;

  @Column({ name: 'Descripcion', type: 'varchar', length: 255, nullable: true })
  Descripcion?: string | null;

  @Column({ name: 'Comentarios', type: 'varchar', length: 255, nullable: true })
  Comentarios?: string | null;

  @Column({ name: 'Version_actual', type: 'int', default: 1 })
  Version_actual: number;

  @Column({ name: 'Fecha_actualizacion', type: 'datetime', nullable: true })
  Fecha_actualizacion?: Date | null;

  // Archivos
  @Column({
    name: 'ManualWord',
    type: 'varbinary',
    length: 'MAX',
    nullable: true,
  })
  ManualWord?: Buffer | null;

  @Column({
    name: 'ManualWordPath',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  ManualWordPath?: string | null;

  @Column({
    name: 'ManualExcel',
    type: 'varbinary',
    length: 'MAX',
    nullable: true,
  })
  ManualExcel?: Buffer | null;

  @Column({
    name: 'ManualExcelPath',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  ManualExcelPath?: string | null;

  // FK REAL
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
