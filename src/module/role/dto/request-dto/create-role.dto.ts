import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateRoleDto {
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    example: 'Admin or Employee',
  })
  role: string;
}
