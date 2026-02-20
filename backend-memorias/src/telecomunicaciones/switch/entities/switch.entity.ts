import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Switch')
export class SwitchEntity {
  @PrimaryGeneratedColumn({ name: 'Id_switch' })
  Id_switch: number;

  @Column({ name: 'IP_SW', type: 'varchar', length: 15 })
  IP_SW: string;

  @Column({ name: 'Nombre_host', type: 'varchar', length: 30 })
  Nombre_host: string;

  @Column({ name: 'Serie', type: 'varchar', length: 40, nullable: true })
  Serie?: string;

  @Column({ name: 'Usuario', type: 'varchar', length: 30 })
  Usuario: string;

  @Column({ name: 'Contrasena', type: 'varchar', length: 30 })
  Contrasena: string;

  @Column({ name: 'Acceso', type: 'varchar', length: 30, nullable: true })
  Acceso?: string;

  @Column({ name: 'Ubicacion', type: 'varchar', length: 30, nullable: true })
  Ubicacion?: string;

  @Column({ name: 'Imagen', type: 'varbinary', length: 'MAX', nullable: true })
  Imagen?: Buffer | null;

  @Column({ name: 'Manual', type: 'varbinary', length: 'MAX', nullable: true })
  Manual?: Buffer | null;

  @Column({ name: 'ImagenPath', type: 'varchar', length: 255, nullable: true })
  ImagenPath?: string | null;

  @Column({ name: 'ManualPath', type: 'varchar', length: 255, nullable: true })
  ManualPath?: string | null;

  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
