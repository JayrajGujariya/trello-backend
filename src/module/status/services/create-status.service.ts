import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Status } from '../entities/status.entity';
import { QueryFailedError, Repository } from 'typeorm';
import { Request } from 'express';
import { CreateStatusDto } from '../dto/request-dto/create-status.dto';

@Injectable()
export class CreateStatusService {
  constructor(
    @InjectRepository(Status)
    private statusRepository: Repository<Status>,
  ) {}

  async createStatus(createStatusDto: CreateStatusDto, request: Request) {
    try {
      createStatusDto.userId = request['user'].id;
      let result = await this.statusRepository.save(createStatusDto);
      return result;
    } catch (error) {
      if (error instanceof QueryFailedError) {
        const pgError = error.driverError;
        if (
          pgError.table == 'status' &&
          pgError.constraint?.startsWith('UQ_')
        ) {
          throw new BadRequestException('Status alredy exists');
        }
        throw new InternalServerErrorException('Something went wrong');
      }
    }
  }
}
