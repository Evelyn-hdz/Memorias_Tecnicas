// src/telecomunicaciones/plan_marcado/entities/plan_marcado.entity.ts
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Plan_Marcado')
export class PlanMarcado {
  @PrimaryGeneratedColumn({ name: 'Id_planMarcado' })
  Id_planMarcado: number;

  @Column({ name: 'Nombre_plan', type: 'varchar', length: 150 })
  Nombre_plan: string;

  @Column({
    name: 'Descripcion',
    type: 'varchar',
    length: 'MAX',
    nullable: true,
  })
  Descripcion?: string | null;

  @Column({ name: 'Version_actual', type: 'int', default: 1 })
  Version_actual: number;

  @Column({
    name: 'Fecha_actualizacion',
    type: 'datetime',
    default: () => 'GETDATE()',
  })
  Fecha_actualizacion: Date;

  @Column({ name: 'Manual', type: 'varbinary', length: 'MAX', nullable: true })
  Manual?: Buffer | null;

  @Column({ name: 'ManualPath', type: 'varchar', length: 255, nullable: true })
  ManualPath?: string | null;

  @Column({ name: 'sucursal_id', type: 'int' })
  sucursal_id: number;

  @ManyToOne(() => Sucursal, { nullable: false })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal: Sucursal;
}
