import { AutoMap } from '@automapper/classes';
import { User } from 'src/module/user/entities/user.entity';

export class RoleMainDto {
  @AutoMap()
  role: string;

  @AutoMap()
  users: User[];

  @AutoMap()
  id: number;

  @AutoMap()
  public createdAt: Date;

  @AutoMap()
  public updatedAt: Date;

  @AutoMap()
  public deletedAt: Date;
}
