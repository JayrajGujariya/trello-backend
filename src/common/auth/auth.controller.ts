import { Controller, Get, Post, Body, Res, Param, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthLoginDto } from './dto/auth-login.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { Public } from '../decorator/public.authguard';
import { Request, Response } from 'express';
import { Roles } from '../decorator/roles.decorator';
import { USER_ROLE } from 'src/utils/roles/role';

@Controller('auth')
@ApiBearerAuth('access-token')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post()
  @Public()
  async signIn(
    @Body() loginBody: AuthLoginDto,
    @Res() response: Response,
  ): Promise<Response> {
    return await this.authService.signIn(
      loginBody.email,
      loginBody.password,
      response,
    );
  }

  @Get('employee')
  @Roles(USER_ROLE.Employee)
  getEmployee(): {
    message: string;
  } {
    return {
      message: 'api for auth testing==> Employee',
    };
  }
  @Get('admin')
  @Roles(USER_ROLE.Admin)
  getAdmin(): {
    message: string;
  } {
    return {
      message: 'api for auth testing==>Admin',
    };
  }

  @Roles(USER_ROLE.Employee,USER_ROLE.Admin)
  @Get('logout')
  async logout(@Req() request: Request,@Res() response: Response){
    return await this.authService.logout(request,response);
  }

  @Roles(USER_ROLE.Employee,USER_ROLE.Admin)
  @Get('verify-token')
  async verifyToken(@Req() request: Request){
    return this.authService.verifyToken(request)
  }
}
