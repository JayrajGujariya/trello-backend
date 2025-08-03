import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Req } from '@nestjs/common';
import { CreateTaskDto } from './dto/request-dto/create-task.dto';
import { UpdateTaskDto } from './dto/request-dto/update-task.dto';
import { GetTaskService } from './services/get-task.service';
import { Request } from 'express';
import { UpdateTaskService } from './services/update-task.service';
import { DeleteTaskService } from './services/delete-task.service';
import { CreateTaskService } from './services/create-task.service';

@Controller('task')
export class TaskController {
  constructor(
    private readonly getTaskService: GetTaskService,
    private readonly updateTaskService:UpdateTaskService,
    private readonly deleteTaskService:DeleteTaskService,
    private readonly createTaskService:CreateTaskService
  ) {}

  @Post()
  create(@Body() createTaskDto: CreateTaskDto,@Req() request:Request) {
    return this.createTaskService.createTask(createTaskDto,request);
  }

  // @Get()
  // findAll() {
  //   return this.taskService.findAll();
  // }

  @Get(':id')
  findOne(@Param('id',ParseIntPipe) id: number,@Req() request:Request) {
    return this.getTaskService.getTaskById(id,request);
  }

  @Patch('update')
  update(@Body() updateTaskDto: UpdateTaskDto,@Req() request:Request) {
    return this.updateTaskService.updateTask(updateTaskDto,request);
  }

  @Delete('delete/:id')
  remove(@Param('id',ParseIntPipe) id: number) {
    return this.deleteTaskService.deleteTaskById(id);
  }

}
