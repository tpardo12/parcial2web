import { AsistenteEntity } from 'src/asistente/asistente.entity';
import { AuditorioEntity } from 'src/auditorio/auditorio.entity';
import { PonenteEntity } from 'src/ponente/ponente.entity';
import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class EventoEntity {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column()
  titulo: string;

  @Column()
  duracionHoras: number;

  @Column()
  descripcion: string;

  @Column()
  estado: string;

  @Column({ type: 'date' })
  fecha: Date;

  @ManyToOne(() => PonenteEntity, (ponete) => ponete.eventos)
  ponente: PonenteEntity;

  @OneToMany(() => AsistenteEntity, (asistente) => asistente.evento)
  asistentes: AsistenteEntity[];

  @ManyToOne(() => AuditorioEntity, (auditorio) => auditorio.eventos)
  auditorio: AuditorioEntity;
}
