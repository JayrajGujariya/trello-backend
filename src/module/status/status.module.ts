import { Module } from '@nestjs/common';
import { StatusController } from './status.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Status } from './entities/status.entity';
import { GetStatusService } from './services/get-status-task.service';
import { GetStatusIdService } from './services/get-status-id.service';
import { CreateStatusService } from './services/create-status.service';

@Module({
  imports:[TypeOrmModule.forFeature([Status])],
  controllers: [StatusController],
  providers: [GetStatusService,GetStatusIdService,CreateStatusService],
  exports:[GetStatusIdService]
})
export class StatusModule {}
