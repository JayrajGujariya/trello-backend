import { InjectRepository } from '@nestjs/typeorm';
import { Task } from '../entities/task.entity';
import { QueryFailedError, Repository } from 'typeorm';
import { CreateTaskDto } from '../dto/request-dto/create-task.dto';
import { Request } from 'express';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { CreateTaskResponseDto } from '../dto/response-dto/create-task-response.dto';
import { GetStatusIdService } from 'src/module/status/services/get-status-id.service';

export class CreateTaskService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
    private readonly getStatusIdService: GetStatusIdService,
    @InjectMapper()
    private mapper: Mapper,
  ) {}

  async createTask(createTaskDto: CreateTaskDto, request: Request) {
    try {
      createTaskDto.userId = request['user'].id;
      if (!createTaskDto.parentId) {
        const stausResult = await this.getStatusIdService.getIdByStatus(
          createTaskDto.status,
          request,
        );
        createTaskDto.parentId=stausResult.id;
      }
      const mappingResult = this.mapper.map(
        createTaskDto,
        CreateTaskDto,
        CreateTaskResponseDto,
      );
      const result = await this.taskRepository.save(mappingResult);
      return result;
    } catch (error) {
      if (error instanceof QueryFailedError) {
      }
      throw error;
    }
  }
}
