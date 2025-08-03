import { AutoMap } from '@automapper/classes';
import { Status } from 'src/module/status/entities/status.entity';

export class UpdateTaskResponseDto {
  @AutoMap()
  id: number;

  @AutoMap()
  title: string;

  @AutoMap()
  parentId: number;

  @AutoMap()
  assignee: string;

  @AutoMap()
  duedate: string;

  @AutoMap()
  description: string;

  @AutoMap()
  priority: string;
}
