import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Enlaces_de_internet')
export class EnlacesDeInternet {
  @PrimaryGeneratedColumn({ name: 'Id_enlacesdi' })
  Id_enlacesdi: number;

  @Column({ name: 'IP_Gateway', type: 'varchar', length: 15 })
  IP_Gateway: string;

  @Column({ name: 'Usuario', type: 'varchar', length: 30 })
  Usuario: string;

  @Column({ name: 'Contrasena', type: 'varchar', length: 30 })
  Contrasena: string;

  @Column({ name: 'Enlace', type: 'varchar', length: 30 })
  Enlace: string;

  @Column({ name: 'Tipo_de_servicio', type: 'varchar', length: 30 })
  Tipo_de_servicio: string;

  @Column({ name: 'MB_Bajada', type: 'varchar', length: 30 })
  MB_Bajada: string;

  @Column({ name: 'MB_Subida', type: 'varchar', length: 30 })
  MB_Subida: string;

  @Column({ name: 'Funcion', type: 'varchar', length: 30 })
  Funcion: string;

  @Column({ name: 'Ubicacion', type: 'varchar', length: 30 })
  Ubicacion: string;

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
