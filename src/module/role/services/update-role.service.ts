import { InjectRepository } from '@nestjs/typeorm';
import { Role } from '../entities/role.entity';
import { QueryFailedError, Repository } from 'typeorm';
import {
  BadRequestException,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { UpdateRoleDto } from '../dto/request-dto/update-role.dto';

export class UpdateRoleService {
  constructor(
    @InjectRepository(Role)
    private roleRepository: Repository<Role>,
  ) {}
  async update(id: number, updateRoleDto: UpdateRoleDto) {
    try {
      const findRole = await this.roleRepository.findOneBy({ id: id });
      if (!findRole) throw new NotFoundException('Please enter valid roleId');
      const result = await this.roleRepository.update(
        {
          id: id,
        },
        updateRoleDto,
      );
      if (result.affected == 0)
        throw new NotFoundException('Please enter valid roleId');
      return { message: 'role updated sucessfully' };
    } catch (err) {
      if (err instanceof NotFoundException) throw err;
      if (err instanceof QueryFailedError) {
        const pgError = err.driverError;
        if (pgError.table == 'role' && pgError.constraint?.startsWith('UQ_')) {
          throw new BadRequestException('Role already exists');
        }
      }
      throw new InternalServerErrorException('Failed to update role');
    }
  }
}
