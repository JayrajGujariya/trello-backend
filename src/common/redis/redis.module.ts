import { RedisModule } from '@nestjs-modules/ioredis';
import { Global, Module } from '@nestjs/common';

@Global()
@Module({
  imports: [
    RedisModule.forRoot({
      url: 'redis://default:zwX6SMVcGM0IjCZfPdL0JDjaiG3wnGrW@redis-13112.c322.us-east-1-2.ec2.redns.redis-cloud.com:13112',
      type: 'single',
    }),
  ],
  exports: [RedisModule],
})
export class GlobalRedisModule {}
