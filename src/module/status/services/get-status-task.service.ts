import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Status } from '../entities/status.entity';
import { Repository } from 'typeorm';
import { Request } from 'express';

@Injectable()
export class GetStatusService {
  constructor(
    @InjectRepository(Status)
    private statusRepository: Repository<Status>,
  ) {}

  async getAllStatusWithTasks(request: Request) {
    return await this.statusRepository.find({
      where: {
        userId: request['user'].id
      },
      relations: ['task'],
    });
  }
}
