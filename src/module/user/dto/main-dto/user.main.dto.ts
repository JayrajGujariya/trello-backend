import { AutoMap } from '@automapper/classes';
import { Role } from 'src/module/role/entities/role.entity';

export class UserMainDto {
  @AutoMap()
  firstName: string;

  @AutoMap()
  lastName: string;

  @AutoMap()
  email: string;

  @AutoMap()
  password: string;

  @AutoMap()
  mobileNumber: string;

  @AutoMap()
  adress: string;

  profileUrl: string;

  @AutoMap()
  @AutoMap()
  roleId: number;

  @AutoMap()
  role: Role;

  @AutoMap()
  id: number;

  @AutoMap()
  public createdAt: Date;

  @AutoMap()
  public updatedAt: Date;

  @AutoMap()
  public deletedAt: Date;
}
