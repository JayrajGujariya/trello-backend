import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateStatusDto {
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'new status',
  })
  title: string;

  @AutoMap()
  @IsOptional()
  @ApiProperty({
    example: '1',
  })
  userId: number;
}
