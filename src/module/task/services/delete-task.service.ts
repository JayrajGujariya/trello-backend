import { InjectRepository } from '@nestjs/typeorm';
import { Task } from '../entities/task.entity';
import { Repository } from 'typeorm';
import { InternalServerErrorException, NotFoundException } from '@nestjs/common';

export class DeleteTaskService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
  ) {}

  async deleteTaskById(id: number) {
    try {
      let result = await this.taskRepository.delete({
        id: id,
      });
      if (result.affected == 0)
        throw new NotFoundException('Task id not found');
      return {
        message: 'Task deleted success',
      };
    } catch (error) {
      if(error instanceof NotFoundException) throw error
      throw new InternalServerErrorException('Something went wrong')
    }
  }
}
