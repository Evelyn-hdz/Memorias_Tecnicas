import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('FacturasSite')
export class FacturasSite {
  @PrimaryGeneratedColumn({ name: 'Id_Fact' })
  Id_Fact: number;

  @Column({ name: 'NombreFS', type: 'varchar', length: 30 })
  NombreFS: string;

  @Column({
    name: 'Observaciones',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  Observaciones?: string | null;

  @Column({ name: 'Version', type: 'int' })
  Version: number;

  @Column({ name: 'Fecha', type: 'date' })
  Fecha: string; // puedes mapear a Date si prefieres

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
