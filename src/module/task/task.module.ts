import { Module } from '@nestjs/common';
import { TaskController } from './task.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Task } from './entities/task.entity';
import { GetTaskService } from './services/get-task.service';
import { UpdateTaskService } from './services/update-task.service';
import { StatusModule } from '../status/status.module';
import { DeleteTaskService } from './services/delete-task.service';
import { CreateTaskService } from './services/create-task.service';

@Module({
  imports:[TypeOrmModule.forFeature([Task]),StatusModule],
  controllers: [TaskController],
  providers: [GetTaskService,UpdateTaskService,DeleteTaskService,CreateTaskService],
})
export class TaskModule {}
