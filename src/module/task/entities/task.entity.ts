import { AutoMap } from '@automapper/classes';
import { Status } from 'src/module/status/entities/status.entity';
import { User } from 'src/module/user/entities/user.entity';
import {
  Column,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('task')
export class Task {
  @AutoMap()
  @PrimaryGeneratedColumn()
  id: number;

  @AutoMap()
  @DeleteDateColumn({
    type: 'timestamp',
    nullable: true,
  })
  public deletedAt: Date | null;

  @AutoMap()
  @Column({
    type: 'varchar',
  })
  title: string;

  @AutoMap()
  @Column({
    type: Number,
  })
  parentId: number;

  @AutoMap()
  @Column({
    type: 'varchar',
  })
  priority: string;

  @AutoMap()
  @Column({
    type: 'varchar',
    nullable: true,
  })
  assignee: string;

  @AutoMap()
  @Column({
    nullable: true,
  })
  duedate: string;

  @AutoMap()
  @Column({
    type: 'text',
    nullable: true,
  })
  description: string;

  @AutoMap()
  @ManyToOne(() => Status, (status) => status.task, {
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE',
  })
  @JoinColumn({
    name: 'parentId',
    referencedColumnName: 'id',
    foreignKeyConstraintName: 'parentId',
  })
  status: Status;

  @Column()
  userId: number;

  @ManyToOne(() => User, (user) => user.task, {
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE',
  })
  @JoinColumn({
    name: 'userId',
    referencedColumnName: 'id',
    foreignKeyConstraintName: 'userId',
  })
  user: User;
}
