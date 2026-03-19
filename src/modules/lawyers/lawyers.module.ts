import { Module } from '@nestjs/common';
import { LawyersController } from './lawyers.controller';
import { LawyersService } from './lawyers.service';
import { LawyerRepository } from './repositories/lawyer.repository';
import { GlobalPermissionsGuard } from '../auth/guards/global-permissions.guard';

@Module({
  controllers: [LawyersController],
  providers: [LawyersService, LawyerRepository, GlobalPermissionsGuard],
})
export class LawyersModule {}
