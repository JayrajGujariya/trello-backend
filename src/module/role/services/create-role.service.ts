import { InjectRepository } from '@nestjs/typeorm';
import { CreateRoleDto } from '../dto/request-dto/create-role.dto';
import { Role } from '../entities/role.entity';
import { QueryFailedError, Repository } from 'typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { CreateRoleResponseDto } from '../dto/response-dto/create-role.response.dto';
import {
  BadRequestException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';

export class CreateRoleService {
  constructor(
    @InjectRepository(Role)
    private roleRepository: Repository<Role>,
    @InjectMapper()
    private readonly mapper: Mapper,
  ) {}
  async create(createRoleDto: CreateRoleDto) {
    try {
      const result = await this.roleRepository.save(createRoleDto);
      const roleMapResult = this.mapper.map(
        result,
        Role,
        CreateRoleResponseDto,
      );
      return { message: 'New role added', response: roleMapResult };
    } catch (err) {
      if (err instanceof QueryFailedError) {
        const pgError = err.driverError;
        if (pgError.table == 'role' && pgError.constraint?.startsWith('UQ_')) {
          throw new BadRequestException('Role already exists');
        }
      }
      throw new InternalServerErrorException('An unexpected error occurred');
    }
  }
}
