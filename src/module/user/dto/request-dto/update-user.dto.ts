import { ApiProperty, PartialType } from '@nestjs/swagger';
import { AutoMap } from '@automapper/classes';
import { IsOptional, IsString } from 'class-validator';

export class UpdateUserDto {
  @AutoMap()
  @ApiProperty({ example: 'firstname' })
  @IsString()
  @IsOptional()
  firstName: string;

  @AutoMap()
  @ApiProperty({ example: 'lastname' })
  @IsString()
  @IsOptional()
  lastName: string;

  @AutoMap()
  @ApiProperty({ example: '+91 1234567890' })
  @IsString()
  @IsOptional()
  mobileNumber: string;

  @AutoMap()
  @ApiProperty({ example: 'xyz city,India' })
  @IsString()
  @IsOptional()
  adress: string;
}
