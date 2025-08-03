import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
} from '@nestjs/common';
import { GetStatusService } from './services/get-status-task.service';
import { Request } from 'express';
import { GetStatusIdService } from './services/get-status-id.service';
import { CreateStatusService } from './services/create-status.service';
import { CreateStatusDto } from './dto/request-dto/create-status.dto';

@Controller('status')
export class StatusController {
  constructor(
    private readonly getStatusService: GetStatusService,
    private readonly getStatusIdService: GetStatusIdService,
    private readonly createStatusService: CreateStatusService,
  ) {}

  @Post()
  create(@Body() createStatusDto: CreateStatusDto, @Req() request: Request) {
    return this.createStatusService.createStatus(createStatusDto, request);
  }

  @Get()
  findAll(@Req() request: Request) {
    return this.getStatusService.getAllStatusWithTasks(request);
  }

  @Get(':status')
  findOne(@Param('status') status: string,@Req() requsest:Request) {
    return this.getStatusIdService.getIdByStatus(status,requsest);
  }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateStatusDto: UpdateStatusDto) {
  //   return this.statusService.update(+id, updateStatusDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.statusService.remove(+id);
  // }
}
