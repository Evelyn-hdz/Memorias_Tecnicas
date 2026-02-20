import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Access_point')
export class AccessPoint {
  @PrimaryGeneratedColumn({ name: 'Id_accessp' })
  Id_accessp: number;

  @Column({ name: 'IP_AP', type: 'varchar', length: 15 })
  IP_AP: string;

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

  @Column({ name: 'Frecuencia', type: 'varchar', length: 30, nullable: true })
  Frecuencia?: string;

  @Column({ name: 'SSID', type: 'varchar', length: 30, nullable: true })
  SSID?: string;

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

  // FK REAL
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
