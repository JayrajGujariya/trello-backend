import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  UploadedFile,
  UseInterceptors,
  Req,
} from '@nestjs/common';
import { CreateUserDto } from './dto/request-dto/create-user.dto';
import { CreateUserService } from './services/create-user.service';
import { Public } from 'src/common/decorator/public.authguard';
import { ApiBearerAuth, ApiBody, ApiConsumes } from '@nestjs/swagger';
import { UpdatePasswordService } from './services/upadte-password.service';
import { UpdateUserPasswordDto } from './dto/request-dto/update-user-password.dto';
import { UpdateUserDto } from './dto/request-dto/update-user.dto';
import { UpdateUserService } from './services/update-user.service';
import { DeleteUserService } from './services/delete-user.service';
import { FindAllUserService } from './services/get-all-user.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { CreateUserResponseDto } from './dto/response-dto/create-user-response.dto';
import { User } from './entities/user.entity';
import { Roles } from 'src/common/decorator/roles.decorator';
import { USER_ROLE } from 'src/utils/roles/role';
import { FindCurrentUserService } from './services/find-current-user.service';
import { Request } from 'express';
import { FindUserByIdService } from './services/find-user.service';

@Controller('user')
@ApiBearerAuth('access-token')
export class UserController {
  constructor(
    private readonly userService: CreateUserService,
    private readonly findUserByIdService: FindUserByIdService,
    private readonly findCurrentUserService:FindCurrentUserService,
    private readonly updatePasswordService: UpdatePasswordService,
    private readonly updateUserService: UpdateUserService,
    private readonly deleteUserService: DeleteUserService,
    private readonly findAllUserService: FindAllUserService,
  ) {}

  @Post('signup')
  @Public()
  async create(
    @Body() createUserDto: CreateUserDto,
  ): Promise<CreateUserResponseDto> {
    return await this.userService.create(createUserDto);
  }

  @Get()
  @Roles(USER_ROLE.Admin,USER_ROLE.Employee)
  async findAll(): Promise<User[]> {
    return await this.findAllUserService.findAll();
  }

  @Get('user:id')
  @Roles(USER_ROLE.Admin,USER_ROLE.Employee)
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<User> {
    return await this.findUserByIdService.findOne(id);
  }

  @Get('currentuser')
  @Roles(USER_ROLE.Admin,USER_ROLE.Employee)
  async findCurrrentUser(@Req() request:Request) {
    return await this.findCurrentUserService.findOne(request);
  }


  @Patch('update-password:email')
  @Roles(USER_ROLE.Admin,USER_ROLE.Employee)
  async update(
    @Param('email') email: string,
    @Body() updateUserPasswordDto: UpdateUserPasswordDto,
  ): Promise<{
    message: string;
  }> {
    return await this.updatePasswordService.update(
      email,
      updateUserPasswordDto,
    );
  }

  @Patch('update-user-detail:email')
  @Roles(USER_ROLE.Admin,USER_ROLE.Employee)
  async updateUser(
    @Param('email') email: string,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<{
    message: string;
  }> {
    return await this.updateUserService.updateUserDetails(email, updateUserDto);
  }

  @Delete(':id')
  @Roles(USER_ROLE.Admin,USER_ROLE.Employee)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<{
    message: string;
  }> {
    return await this.deleteUserService.remove(id);
  }
}
