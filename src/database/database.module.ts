import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.getOrThrow('MAIN_DB_URI'),
        port: config.getOrThrow('MAIN_DB_PORT'),
        username: config.getOrThrow('MAIN_DB_USER'),
        password: config.getOrThrow('MAIN_DB_PASSWORD'),
        database: config.getOrThrow('MAIN_DB_DATABASE'),
        autoLoadEntities: true,
        synchronize: false,
        logging: false,
        poolSize: config.getOrThrow('MAIN_DB_POOLSIZE'),
        subscribers: [],
      }),
      inject: [ConfigService],
    }),
  ],
})
export class DatabaseModule {}
