import { EventoEntity } from 'src/evento/evento.entity';
import { Column, Entity, PrimaryGeneratedColumn, OneToMany } from 'typeorm';

@Entity()
export class AuditorioEntity {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column()
  capacidad: string;

  @Column()
  semestre: number;

  @Column()
  ubicacion: string;

  @OneToMany(() => EventoEntity, (evento) => evento.auditorio)
  eventos: EventoEntity[];
}
