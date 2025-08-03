import { InjectRepository } from '@nestjs/typeorm';
import { Task } from '../entities/task.entity';
import { Repository } from 'typeorm';
import { Request } from 'express';
import { UpdateTaskDto } from '../dto/request-dto/update-task.dto';
import { GetStatusIdService } from 'src/module/status/services/get-status-id.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { UpdateTaskResponseDto } from '../dto/response-dto/update-task-response.dto';

export class UpdateTaskService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
    private readonly getStatusIdService: GetStatusIdService,
    @InjectMapper()
    private mapper: Mapper,
  ) {}

  async updateTask(updateTaskDto: UpdateTaskDto, request: Request) {
    try {
      const stausResult = await this.getStatusIdService.getIdByStatus(
        updateTaskDto.status,
        request,
      );
      updateTaskDto.parentId = stausResult.id;
      const mapResult = this.mapper.map(
        updateTaskDto,
        UpdateTaskDto,
        UpdateTaskResponseDto,
      );
     await this.taskRepository.update(
        {
          id: updateTaskDto.id,
        },
        mapResult,
      );
      return {
        message: 'task updated sucessfully',
      };
    } catch (error) {
      return error;
    }
  }
}
