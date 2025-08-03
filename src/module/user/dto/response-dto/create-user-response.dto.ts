import { AutoMap } from '@automapper/classes';

export class CreateUserResponseDto {
  @AutoMap()
  firstName: string;

  @AutoMap()
  lastName: string;

  @AutoMap()
  email: string;

  @AutoMap()
  password: string;

  @AutoMap()
  roleId: number;
}
