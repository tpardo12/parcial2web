import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  BusinessError,
  BusinessLogicException,
} from 'src/errors/bussines-errors';
import { AuditorioEntity } from './auditorio.entity';
@Injectable()
export class AuditorioService {
  constructor(
    @InjectRepository(AuditorioEntity)
    private readonly auditorioRepository: Repository<AuditorioEntity>,
  ) {}

  async create(auditorio: AuditorioEntity): Promise<AuditorioEntity> {
    if (auditorio.capacidad > 0) {
      throw new BusinessLogicException(
        'horas negativas o despcipcion corta',
        BusinessError.PRECONDITION_FAILED,
      );
    }

    return await this.auditorioRepository.save(auditorio);
  }
}
