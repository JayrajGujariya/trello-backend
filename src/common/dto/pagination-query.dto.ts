import { Type } from 'class-transformer';
import { IsOptional, IsPositive, Min } from 'class-validator';

export class PaginationQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsPositive({ message: 'please enter page greater than 0' })
  page?: number;
  @Type(() => Number)
  @IsPositive({ message: 'please enter limit greater than 0' })
  limit?: number;
}
