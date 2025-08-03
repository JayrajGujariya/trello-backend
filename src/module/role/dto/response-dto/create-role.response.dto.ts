import { AutoMap } from '@automapper/classes';
import { IsIn } from 'class-validator';

export class CreateRoleResponseDto {
  @AutoMap()
  role: string;
}
