import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PonenteEntity } from './ponente.entity';
import { Repository } from 'typeorm';
import {
  BusinessError,
  BusinessLogicException,
} from 'src/errors/bussines-errors';

@Injectable()
export class PonenteService {
  constructor(
    @InjectRepository(PonenteEntity)
    private readonly ponenteRepository: Repository<PonenteEntity>,
  ) {}

  async create(ponente: PonenteEntity): Promise<PonenteEntity> {
    if (ponente.tipoPonente == 'Interno' || ponente.email.includes('.edu')) {
      throw new BusinessLogicException(
        'el ponente debe terminar en .edu',
        BusinessError.PRECONDITION_FAILED,
      );
    }
    if (ponente.tipoPonente == 'Invitado' || ponente.email.includes('@')) {
      throw new BusinessLogicException(
        'no contiene @dominio',
        BusinessError.PRECONDITION_FAILED,
      );
    }

    return await this.ponenteRepository.save(ponente);
  }

  async findOne(id: string): Promise<PonenteEntity> {
    const ponente = await this.ponenteRepository.findOne({
      where: { id },
    });

    if (!ponente)
      throw new BusinessLogicException(
        'no se encontro ponente',
        BusinessError.NOT_FOUND,
      );

    return ponente;
  }

  async eliminarPonente(id: string): Promise<void> {
    const ponente = await this.ponenteRepository.findOne({
      where: { id },
      relations: ['eventos'],
    });

    if (!ponente)
      throw new BusinessLogicException(
        'no se encontro ponente',
        BusinessError.NOT_FOUND,
      );

    if (ponente.eventos && ponente.eventos.length > 0) {
      throw new BusinessLogicException(
        'tiene eventos asociados',
        BusinessError.PRECONDITION_FAILED,
      );
    }

    await this.ponenteRepository.remove(ponente);
  }
}
