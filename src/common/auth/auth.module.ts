import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './util/constants';
import { RedisModule } from '@nestjs-modules/ioredis';
import { UserModule } from 'src/module/user/user.module';
import { GlobalRedisModule } from '../redis/redis.module';

@Module({
  imports: [
    RedisModule,
    UserModule,
    GlobalRedisModule,
    JwtModule.register({
      global: true,
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}
