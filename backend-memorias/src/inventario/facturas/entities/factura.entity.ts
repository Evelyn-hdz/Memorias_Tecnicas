import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Facturas')
export class Factura {
  @PrimaryGeneratedColumn({ name: 'Id_Factura' })
  Id_Factura: number;

  @Column({ name: 'Tipo', type: 'varchar', length: 30 })
  Tipo: string;

  @Column({ name: 'Marca', type: 'varchar', length: 30 })
  Marca: string;

  @Column({ name: 'Modelo', type: 'varchar', length: 30 })
  Modelo: string;

  @Column({ name: 'Serie', type: 'varchar', length: 30 })
  Serie: string;

  @Column({ name: 'Procesador', type: 'varchar', length: 30 })
  Procesador: string;

  @Column({ name: 'Memoria', type: 'varchar', length: 30 })
  Memoria: string;

  @Column({ name: 'DD', type: 'varchar', length: 30 })
  DD: string;

  @Column({ name: 'InicioGarantia', type: 'varchar', length: 30 })
  InicioGarantia: string;

  @Column({ name: 'Factura', type: 'varchar', length: 30 })
  Factura: string;

  @Column({ name: 'Fecha', type: 'date' })
  Fecha: string; // también puede ser Date si prefieres

  @Column({ name: 'Proveedor', type: 'varchar', length: 30 })
  Proveedor: string;

  // FK real
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
