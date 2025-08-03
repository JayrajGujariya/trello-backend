import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateRoleDto } from './create-role.dto';
import { IsNotEmpty, IsString } from 'class-validator';
import { AutoMap } from '@automapper/classes';

export class UpdateRoleDto extends PartialType(CreateRoleDto) {
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    example: 'Admin or Employee',
  })
  role: string;
}
