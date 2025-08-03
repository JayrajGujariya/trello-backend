import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AutomapperModule } from '@automapper/nestjs';
import { AutoMapperProfile } from './automapper/automapper';
import { classes } from '@automapper/classes';
import { SeedModule } from './seed/seed.module';
import { UserModule } from './module/user/user.module';
import { AuthModule } from './common/auth/auth.module';
import { dataSourceOptions } from './db/data-source';
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from './common/gurad/auth.guard';
import { RolesGuard } from './common/gurad/role.guard';
import { StatusModule } from './module/status/status.module';
import { TaskModule } from './module/task/task.module';

@Module({
  imports: [
    TypeOrmModule.forRoot(dataSourceOptions),
    AutomapperModule.forRoot({
      strategyInitializer: classes(),
    }),
    AuthModule,
    UserModule,
    SeedModule,
    StatusModule,
    TaskModule,
  ],
  controllers: [],
  providers: [
    AutoMapperProfile,
    AutoMapperProfile,
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
})
export class AppModule {}