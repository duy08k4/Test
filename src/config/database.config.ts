import { registerAs } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { dataSourceOptions } from './data-source';

export default registerAs('database', (): TypeOrmModuleOptions => {
  return {
    ...dataSourceOptions,
    autoLoadEntities: true,
  } as TypeOrmModuleOptions;
});
