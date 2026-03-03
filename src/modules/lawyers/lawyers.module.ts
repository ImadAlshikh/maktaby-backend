import { Module } from '@nestjs/common';
import { LawyersController } from './lawyers.controller';

@Module({
  controllers: [LawyersController]
})
export class LawyersModule {}
