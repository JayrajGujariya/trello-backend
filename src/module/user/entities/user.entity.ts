import { AutoMap } from '@automapper/classes';
import { Role } from 'src/module/role/entities/role.entity';
import { Status } from 'src/module/status/entities/status.entity';
import { Task } from 'src/module/task/entities/task.entity';
import { BaseEntity } from 'src/utils/entity/base.entity';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';

@Entity()
export class User extends BaseEntity {
  @AutoMap()
  @Column({ type: 'varchar' })
  firstName: string;

  @AutoMap()
  @Column({ type: 'varchar' })
  lastName: string;

  @AutoMap()
  @Column({ type: 'varchar', unique: true })
  email: string;

  @AutoMap()
  @Column({ type: 'varchar' })
  password: string;

  @AutoMap()
  @Column({ type: 'varchar', nullable: true })
  mobileNumber: string;

  @AutoMap()
  @Column({ type: 'text', nullable: true })
  adress: string;

  @AutoMap()
  @Column({ nullable: true })
  profileUrl: string;

  @AutoMap()
  @Column({
    nullable: true,
  })
  roleId: number;

  @AutoMap()
  @ManyToOne(() => Role, (role) => role.users, {
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE',
  })
  @JoinColumn({
    name: 'roleId',
    referencedColumnName: 'id',
    foreignKeyConstraintName: 'roleId',
  })
  role: Role;

  @OneToMany(() => Task, (task) => task.user)
  task: Task[];

  @OneToMany(() => Status, (status) => status.user)
  status: Status[];
}
