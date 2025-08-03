import { DataSource, DataSourceOptions } from "typeorm";
import * as dotenv from 'dotenv';
import { User } from "src/module/user/entities/user.entity";
import { Role } from "src/module/role/entities/role.entity";
import { Task } from "src/module/task/entities/task.entity";
import { Status } from "src/module/status/entities/status.entity";
dotenv.config();
export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: process.env.DB_HOST,
  port: +process.env.DB_PORT!,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: false,
  // entities: ['dist/module/**/**/*.entity.js'],
  entities: [User,Role,Task,Status],
  migrations: ['dist/db/migration/*.js'],
  extra: {
    family: 4,
  },
};
const dataSource = new DataSource(dataSourceOptions);

console.log('database connected sucess,db name:', dataSource.driver.database);

export default dataSource;


