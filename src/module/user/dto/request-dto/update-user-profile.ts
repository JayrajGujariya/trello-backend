import { ApiProperty } from '@nestjs/swagger';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString } from 'class-validator';

export class UpdateUserProfileDto {
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'profile' })
  profileUrl: string;
}
