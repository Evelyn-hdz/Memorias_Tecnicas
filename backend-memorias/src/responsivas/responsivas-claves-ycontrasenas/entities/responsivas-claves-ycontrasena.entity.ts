// src/telecomunicaciones/responsivas_claves_ycontrasenas/entities/responsivas_claves_ycontrasenas.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Responsivas_Claves_Contrasenas')
export class ResponsivasClavesyContrasenasEntity {
  @PrimaryGeneratedColumn({ name: 'Id_responsivaServidor' })
  id: number;

  @Column({ name: 'Nombre_responsiva', type: 'varchar', length: 255 })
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

  @Column({ name: 'Fecha_actualizacion', type: 'datetime' })
  fechaActualizacion: Date;

  @Column({ name: 'Manual', type: 'varbinary', length: 'MAX', nullable: true })
  manual?: Buffer | null;

  @Column({ name: 'ManualPath', type: 'varchar', length: 255, nullable: true })
  manualPath?: string | null;

  @Column({ name: 'sucursal_id', type: 'int' })
  sucursal_id: number;

  @ManyToOne(() => Sucursal, { nullable: false })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal: Sucursal;
}
