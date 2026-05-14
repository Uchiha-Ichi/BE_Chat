import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { ConfigServiceKeys } from 'src/common/constants';
import * as Models from 'src/models';
 
const sequelizeModule = SequelizeModule.forRootAsync({
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => ({
    dialect: 'postgres',
    host: configService.getOrThrow(ConfigServiceKeys.DB_HOST),
    port: configService.getOrThrow(ConfigServiceKeys.DB_PORT),
    username: configService.getOrThrow(ConfigServiceKeys.DB_USERNAME),
    password: configService.getOrThrow(ConfigServiceKeys.DB_PASSWORD),
    database: configService.getOrThrow(ConfigServiceKeys.DB_NAME),
    models: Object.values(Models),
    timezone:
      configService.get(ConfigServiceKeys.TIMEZONE) || 'Asia/Ho_Chi_Minh',
    logging: (sql: string) => console.log(sql),
    pool: {
      max: 10,
      min: 0,
      idle: 60000,
    },
  }),
});

@Module({
  imports: [sequelizeModule],
})
export class DatabaseModule { }
