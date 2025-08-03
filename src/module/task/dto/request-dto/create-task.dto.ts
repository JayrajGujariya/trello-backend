import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';
export class CreateTaskDto {
  @AutoMap()
  @IsString()
    @IsOptional()
  @ApiProperty({
    example: 'css',
  })
  title: string;
  @AutoMap()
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
  @IsOptional()
  @IsNumber()
  @ApiProperty({
    example: 1,
  })
  userId: number;

  @AutoMap()
  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 'To Do',
  })
  status: string;
}
