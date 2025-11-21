import { EventoEntity } from 'src/evento/evento.entity';
import { Column, Entity, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';

@Entity()
export class AsistenteEntity {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column()
  nombre: string;

  @Column()
  codigoestudiante: number;

  @Column()
  email: string;

  @ManyToOne(() => EventoEntity, (evento) => evento.asistentes)
  evento: EventoEntity;
}
