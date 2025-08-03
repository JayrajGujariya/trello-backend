import { AutoMap } from '@automapper/classes';

export class CreateTaskResponseDto {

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

  @AutoMap()
  userId:number
}
