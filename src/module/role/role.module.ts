import { Module } from '@nestjs/common';
import { RoleController } from './role.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Role } from './entities/role.entity';
import { User } from '../user/entities/user.entity';
import { CreateRoleService } from './services/create-role.service';
import { UpdateRoleService } from './services/update-role.service';
import { GetAllRoleService } from './services/get-all-role.service';
import { GetRoleByIdService } from './services/get-role-by-id.service';
import { DeleteRoleService } from './services/delete-role.service';

@Module({
  imports: [TypeOrmModule.forFeature([Role, User])],
  controllers: [RoleController],
  providers: [
    CreateRoleService,
    UpdateRoleService,
    GetAllRoleService,
    GetRoleByIdService,
    DeleteRoleService,
  ],
})
export class RoleModule {}
