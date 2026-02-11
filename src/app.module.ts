import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';

import databaseConfig from "./config/data-source"
import supabaseConfig from "./config/supabase.conf"

// Entities
import { Test } from './entities/Test';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig, supabaseConfig],
      envFilePath: '.env'
    }),

    TypeOrmModule.forRootAsync({
      useFactory: (configService: ConfigService) => {
        const ddbConfig = configService.get("database")
        return {
          ...ddbConfig,
          entities: [
            Test
          ]
        }
      },
      inject: [ConfigService]
    }),

    TypeOrmModule.forFeature([
      Test
    ])
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
