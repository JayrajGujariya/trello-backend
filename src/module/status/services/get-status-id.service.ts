import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Status } from '../entities/status.entity';
import { Repository } from 'typeorm';
import { Request } from 'express';

@Injectable()
export class GetStatusIdService {
  constructor(
    @InjectRepository(Status)
    private statusRepository: Repository<Status>,
  ) {}

  async getIdByStatus(status: string,request:Request) {
    try {
      let result = await this.statusRepository.findOneBy({
        title: status,
        userId:request['user'].id
      });
      if (result==null) throw new NotFoundException('No status found');
      return result;
    } catch (error) {
        if(error instanceof NotFoundException) throw error;
        throw  new InternalServerErrorException('Something went wrong')
    }
  }
}
