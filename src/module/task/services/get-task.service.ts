import { InjectRepository } from '@nestjs/typeorm';
import { Task } from '../entities/task.entity';
import { Repository } from 'typeorm';
import { Request } from 'express';

export class GetTaskService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
  ) {}

  async getTaskById(id: number, request: Request) {
    try {
      let result = await this.taskRepository.findOne({
        where: {
          id: id,
          userId: request['user'].id,
        },
        relations:['status']
      });
      return result;
    } catch (error) {
      return error;
    }
  }
}
