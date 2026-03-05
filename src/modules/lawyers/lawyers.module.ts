import { Module } from '@nestjs/common';
import { LawyersController } from './lawyers.controller';
import { LawyersService } from './lawyers.service';
import { LawyerRepository } from './repositories/lawyer.repository';

@Module({
  controllers: [LawyersController],
  providers: [LawyersService, LawyerRepository]
})
export class LawyersModule {}
