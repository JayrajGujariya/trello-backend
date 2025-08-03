import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CreateUserService } from './services/create-user.service';
import { FindUserByEmailService } from './services/find-userby-email.service';
import { UpdatePasswordService } from './services/upadte-password.service';
import { UpdateUserService } from './services/update-user.service';
import { DeleteUserService } from './services/delete-user.service';
import { FindAllUserService } from './services/get-all-user.service';
import { User } from './entities/user.entity';
import { FindCurrentUserService } from './services/find-current-user.service';
import { FindUserByIdService } from './services/find-user.service';
@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UserController],
  providers: [
    CreateUserService,
    FindUserByIdService,
    FindUserByEmailService,
    UpdatePasswordService,
    UpdateUserService,
    DeleteUserService,
    FindAllUserService,
    FindCurrentUserService
  ],
  exports: [FindUserByIdService, FindUserByEmailService],
})
export class UserModule {}
