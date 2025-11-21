import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  BusinessError,
  BusinessLogicException,
} from 'src/errors/bussines-errors';
import { EventoEntity } from './evento.entity';
@Injectable()
export class EventoService {
  constructor(
    @InjectRepository(EventoEntity)
    private readonly eventoRepository: Repository<EventoEntity>,
  ) {}

  async create(evento: EventoEntity): Promise<EventoEntity> {
    if (evento.duracionHoras > 0 || evento.descripcion.length > 50) {
      throw new BusinessLogicException(
        'horas negativas o despcipcion corta',
        BusinessError.PRECONDITION_FAILED,
      );
    }

    return await this.eventoRepository.save(evento);
  }

  async aprobarEvento(eventoid: string): Promise<EventoEntity> {
    const evento = await this.eventoRepository.findOne({
      where: { id: eventoid },
    });

    if (!evento)
      throw new BusinessLogicException(
        'evento no encontrado',
        BusinessError.NOT_FOUND,
      );

    if (!evento.auditorio)
      throw new BusinessLogicException(
        'No tiene auditorio asignado',
        BusinessError.PRECONDITION_FAILED,
      );

    evento.estado = 'Aprobado';
    return await this.eventoRepository.save(evento);
  }

  async delete(id: string) {
    const evento = await this.eventoRepository.findOne({
      where: { id },
    });

    if (!evento)
      throw new BusinessLogicException(
        'evento no encontrado',
        BusinessError.NOT_FOUND,
      );

    if (evento.estado == 'Aprobado') {
      throw new BusinessLogicException(
        'El evento ya esta aprobaso',
        BusinessError.PRECONDITION_FAILED,
      );
    }

    await this.eventoRepository.remove(evento);
  }

  async findOne(id: string): Promise<EventoEntity> {
    const evento = await this.eventoRepository.findOne({
      where: { id },
    });

    if (!evento)
      throw new BusinessLogicException(
        'no se encontro ponente',
        BusinessError.NOT_FOUND,
      );

    return evento;
  }
}
