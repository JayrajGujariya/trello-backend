import { Injectable } from '@nestjs/common';
import { title } from 'process';
import { Role } from 'src/module/role/entities/role.entity';
import { Status } from 'src/module/status/entities/status.entity';
import { Task } from 'src/module/task/entities/task.entity';
import { User } from 'src/module/user/entities/user.entity';
import { generateHash } from 'src/utils/generate_hash';
import { DataSource } from 'typeorm';

@Injectable()
export class SeedService {
  constructor(private readonly dataSource: DataSource) {}
  async run() {
    await this.dataSource.query(
      'TRUNCATE TABLE role,"user","status",task RESTART IDENTITY CASCADE',
    );
    const roles = [{ role: 'Employee' }, { role: 'Admin' }];
    const users = [
      {
        firstName: 'employee',
        lastName: 'employee',
        email: 'employee@gmail.com',
        password: await generateHash('Employee@123'),
        roleId: 1,
      },
      {
        firstName: 'admin',
        lastName: 'admin',
        email: 'admin@gmail.com',
        password: await generateHash('Admin@123'),
        roleId: 2,
      },
    ];

    const status = [
      {
        title: 'To Do',
        userId:1
      },
      {
        title: 'In Progress',
        userId:1
      },
      {
        title: 'Review',
        userId:1
      },
      {
        title: 'Done',
        userId:1
      },
    ];

    const tasks = [
      {
        title: 'drag',
        priority: 'Low',
        assignee: 'Jayraj',
        duedate: '',
        description: '',
        userId: 1,
        parentId: 1,
      },
      {
        title: 'drag and drop',
        priority: 'Medium',
        assignee: 'Jayraj',
        duedate: '',
        description: '',
        userId: 1,
        parentId: 2,
      },
      {
        title: 'drop',
        priority: 'High',
        assignee: 'Jayraj',
        duedate: '',
        description: '',
        userId: 1,
        parentId: 3,
      },
      {
        title: 'drag_and_drop',
        priority: 'Low',
        assignee: 'Jayraj',
        duedate: '',
        description: '',
        userId: 1,
        parentId: 4,
      },
      {
        title: 'css',
        priority: 'Medium',
        assignee: 'Jayraj',
        duedate: '',
        description: '',
        userId: 1,
        parentId: 1,
      },
      {
        title: 'tailwind',
        priority: 'High',
        assignee: 'Jayraj',
        duedate: '',
        description: '',
        userId: 1,
        parentId: 2,
      },
      {
        title: 'auth',
        priority: 'Low',
        assignee: 'Jayraj',
        duedate: '',
        description: '',
        userId: 1,
        parentId: 3,
      },
      {
        title: 'login',
        priority: 'Low',
        assignee: 'Jayraj',
        duedate: '',
        description: '',
        userId: 1,
        parentId: 4,
      },
    ];

    await this.dataSource.transaction(async (manager) => {
      await manager.getRepository(Role).save(roles);
      await manager.getRepository(User).save(users);
      await manager.getRepository(Status).save(status);
      await manager.getRepository(Task).save(tasks)
    });
  }
}
