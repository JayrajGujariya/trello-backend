import { AutoMap } from '@automapper/classes';
import { User } from 'src/module/user/entities/user.entity';
import { BaseEntity } from 'src/utils/entity/base.entity';
import { Column, Entity, OneToMany } from 'typeorm';

@Entity()
export class Role extends BaseEntity {
  @AutoMap()
  @Column({
    unique: true,
  })
  role: string;

  @AutoMap()
  @OneToMany(() => User, (user) => user.role)
  users: User[];
  
}
