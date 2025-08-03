import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateTaskDto {
  @AutoMap()
  @IsNumber()
  @IsOptional()
  @ApiProperty({
    example: 5,
  })
  id: number;
  @AutoMap()
  @IsString()
  @ApiProperty({
    example: 'css',
  })
  title: string;
  @AutoMap()
  @IsNumber()
  @IsOptional()
  @ApiProperty({
    example: 5,
  })
  parentId: number;
  @AutoMap()
  @IsString()
  @ApiProperty({
    example: 'Jayraj',
  })
  assignee: string;
  @AutoMap()
  @IsString()
  @ApiProperty({
    example: '',
  })
  duedate: string;
  @AutoMap()
  @IsString()
  @ApiProperty({
    example: '',
  })
  description: string;
  @AutoMap()
  @IsString()
  @ApiProperty({
    example: 'Medium',
  })
  priority: string;

  @AutoMap()
  @IsString()
  @ApiProperty({
    example: 'Done ',
  })
  status: string;

  @AutoMap()
  @IsOptional()
  deletedAt: string;

  @AutoMap()
  @IsOptional()
  userId: number;
}
