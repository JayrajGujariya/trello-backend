import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class AuthLoginDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'employee@gmail.com' })
  email: string;
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'Employee@123' })
  password: string;
}
