  import { AutoMap } from '@automapper/classes';
  import { ApiProperty } from '@nestjs/swagger';
  import { IsNotEmpty, IsString, IsStrongPassword } from 'class-validator';

  export class CreateUserDto {
    @AutoMap()
    @ApiProperty({ example: 'jayraj' })
    @IsString()
    @IsNotEmpty()
    firstName: string;

    @AutoMap()
    @ApiProperty({ example: 'gujariya' })
    @IsString()
    @IsNotEmpty()
    lastName: string;

    @AutoMap()
    @ApiProperty({ example: 'gujriyajayraj@gmail.com' })
    @IsString()
    @IsNotEmpty()
    email: string;

    @AutoMap()
    @ApiProperty({ example: 'User@123' })
    @IsString()
    @IsNotEmpty()
    @IsStrongPassword()
    password: string;

    @AutoMap()
    @IsNotEmpty()
    @ApiProperty({ example: 1 })
    roleId: number;
  }
                                                      