import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { FindUserByEmailService } from 'src/module/user/services/find-userby-email.service';
import * as bcrypt from 'bcrypt';
import { Request, Response } from 'express';
import { Redis } from 'ioredis';
import * as jwt from 'jsonwebtoken';
import { InjectRedis } from '@nestjs-modules/ioredis';
import { jwtConstants } from './util/constants';
@Injectable()
export class AuthService {
  constructor(
    private readonly findUserbyEmailService: FindUserByEmailService,
    private jwtService: JwtService,
    @InjectRedis() private readonly redisClient: Redis,
  ) {}

  async signIn(email: string, pass: string, response: Response): Promise<any> {
    const user = await this.findUserbyEmailService.findUserByEmail(email);
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const valid_user = await bcrypt.compare(pass, user?.password);
    if (!valid_user) throw new UnauthorizedException('Invalid credentials');
    const payload = {
      id: user.id,
      username: user.email,
      role: user.role.role,
      roleId: user.roleId,
    };
    const access_token = await this.jwtService.signAsync(payload);
    response.cookie('token', access_token, { httpOnly: true, secure: true });
    return response.send(access_token);
  }

  async logout(request:Request,response: Response) {
    const token = request.cookies.token;
    if(!token){
      response.send( {message: 'user already logged out sucessfully'})
    }
    const decoded: any = jwt.decode(token);
    const tokenExpiry = decoded.exp * 1000;
    const currentTime = Date.now();
    const remaingTimeToExpire = tokenExpiry - currentTime;
    if (remaingTimeToExpire > 0) {
      await this.redisClient.set(
        token,
        'blacklisted',
        'PX',
        remaingTimeToExpire,
      );
    }
    response.clearCookie('token', {
      httpOnly: true,
      secure: true,
    });

    return response.send({
      message: 'user logged out sucessfully',
    });
  }

  async verifyToken(request: Request) {
    const token = request.cookies.token;
    if (!token) {
      throw new UnauthorizedException();
    }
    try {
      const result = await this.jwtService.verifyAsync(token, {
        secret: jwtConstants.secret,
      });
      if(result) return {
        user:request['user'].username,
        loggedIn:true
      };
    } catch (error) {
      if (error.name == 'TokenExpiredError') {
        throw new UnauthorizedException('Token expired');
      } else if (error.name == 'JsonWebTokenError') {
        throw new UnauthorizedException('Invalid token');
      } else {
        throw new UnauthorizedException('Token verification failed');
      }
    }
  }
}
