import { AutoMap } from '@automapper/classes';
import { Task } from 'src/module/task/entities/task.entity';
import { User } from 'src/module/user/entities/user.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryColumn,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';

@Unique(['userId', 'title']) 
@Entity('status')
export class Status {
  @AutoMap()
  @PrimaryGeneratedColumn()
  id: number;

  @AutoMap()
  @Column()
  title: string;

  @AutoMap()
  @OneToMany(() => Task, (task) => task.status)
  task: Task[];

  @Column()
  @AutoMap()
  userId: number;

  @AutoMap()
  @ManyToOne(() => User, (user) => user.status, {
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE',
  })
  @JoinColumn({
    name:'userId',
    referencedColumnName:'id',
    foreignKeyConstraintName:'userId'
  })
  user: User;
}
