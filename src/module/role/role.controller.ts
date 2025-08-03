import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { CreateRoleDto } from './dto/request-dto/create-role.dto';
import { UpdateRoleDto } from './dto/request-dto/update-role.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { Role as RoleEntity } from '../role/entities/role.entity';
import { CreateRoleService } from './services/create-role.service';
import { UpdateRoleService } from './services/update-role.service';
import { GetAllRoleService } from './services/get-all-role.service';
import { GetRoleByIdService } from './services/get-role-by-id.service';
import { DeleteRoleService } from './services/delete-role.service';
import { CreateRoleResponseDto } from './dto/response-dto/create-role.response.dto';

@Controller('role')
@ApiBearerAuth('access-token')
export class RoleController {
  constructor(
    private readonly createRoleService: CreateRoleService,
    private readonly updateRoleService: UpdateRoleService,
    private readonly getAllRoleService: GetAllRoleService,
    private readonly getRoleByIdService: GetRoleByIdService,
    private readonly deleteRoleService: DeleteRoleService,
  ) {}

  async create(@Body() createRoleDto: CreateRoleDto): Promise<{
    message: string;
    response: CreateRoleResponseDto;
  }> {
    return await this.createRoleService.create(createRoleDto);
  }

  @Get()
  async findAll(): Promise<RoleEntity[]> {
    return await this.getAllRoleService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<RoleEntity> {
    return await this.getRoleByIdService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateRoleDto: UpdateRoleDto,
  ): Promise<{
    message: string;
  }> {
    return await this.updateRoleService.update(id, updateRoleDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<{
    message: string;
  }> {
    return await this.deleteRoleService.remove(id);
  }
}
