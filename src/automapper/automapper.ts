import { createMap, Mapper } from "@automapper/core";
import { AutomapperProfile, InjectMapper } from "@automapper/nestjs";
import { Injectable } from "@nestjs/common";
import { CreateTaskDto } from "src/module/task/dto/request-dto/create-task.dto";
import { UpdateTaskDto } from "src/module/task/dto/request-dto/update-task.dto";
import { CreateTaskResponseDto } from "src/module/task/dto/response-dto/create-task-response.dto";
import { UpdateTaskResponseDto } from "src/module/task/dto/response-dto/update-task-response.dto";


@Injectable()
export class AutoMapperProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }
  override get profile() {
    return (mapper: Mapper) => {
      createMap(mapper, UpdateTaskDto, UpdateTaskResponseDto);
      createMap(mapper,CreateTaskDto,CreateTaskResponseDto)
    };
  }
}

