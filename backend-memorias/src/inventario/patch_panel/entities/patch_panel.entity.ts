import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('PatchPanel')
export class PatchPanel {
  @PrimaryGeneratedColumn({ name: 'Id_PP' })
  Id_PP: number;

  @Column({ name: 'Nombre', type: 'varchar', length: 30 })
  Nombre: string;

  @Column({ name: 'Nodo', type: 'varchar', length: 30 })
  Nodo: string;

  @Column({ name: 'Puerto', type: 'varchar', length: 30 })
  Puerto: string;

  @Column({ name: 'PuertoSwitch', type: 'varchar', length: 30 })
  PuertoSwitch: string;

  @Column({ name: 'Ubicacion', type: 'varchar', length: 30, nullable: true })
  Ubicacion?: string;

  @Column({ name: 'Usuario', type: 'varchar', length: 30 })
  Usuario: string;

  // FK REAL
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
