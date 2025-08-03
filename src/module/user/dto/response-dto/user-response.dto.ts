import { AutoMap } from '@automapper/classes';

export class UserResponseDto {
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

  @AutoMap()
  role: string;

  @AutoMap()
  id: number;

  @AutoMap()
  public createdAt: Date;

  @AutoMap()
  public updatedAt: Date;

  @AutoMap()
  public deletedAt: Date;
}
