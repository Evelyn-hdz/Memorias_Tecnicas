import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('ListadoDeNomenclaturaDeEquipo')
export class ListadoNom {
  @PrimaryGeneratedColumn({ name: 'Id_LDNDE' })
  Id_LDNDE: number;

  @Column({ name: 'Nombre', type: 'varchar', length: 30, nullable: true })
  Nombre?: string;

  @Column({ name: 'Tipo', type: 'varchar', length: 30, nullable: true })
  Tipo?: string;

  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;

  @Column({
    name: 'Version_actual',
    type: 'int',
    default: () => '1',
  })
  Version_actual: number;

  @Column({ name: 'Manual', type: 'varbinary', length: 'MAX', nullable: true })
  Manual?: Buffer | null;

  @Column({ name: 'ManualPath', type: 'varchar', length: 255, nullable: true })
  ManualPath?: string | null;

  @Column({
    name: 'Fecha_actualizacion',
    type: 'date',
    default: () => 'GETDATE()',
  })
  Fecha_actualizacion: string; // o Date si prefieres
}
