import { ApiProperty, PartialType } from '@nestjs/swagger';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString, IsStrongPassword } from 'class-validator';

export class UpdateUserPasswordDto {
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @IsStrongPassword()
  @ApiProperty({
    example: '#@4mvfdvj',
  })
  password: string;
}
