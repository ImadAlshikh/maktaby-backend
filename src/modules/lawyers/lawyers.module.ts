import { Module } from '@nestjs/common';
import { LawyersController } from './lawyers.controller';
import { LawyersService } from './lawyers.service';
import { LawyerRepository } from './repositories/lawyer.repository';
import { RequiredPermissionsGuard } from '../auth/guards/required-permissions.guard';
import { RbacModule } from '../rbac/rbac.module';
import { PasswordModule } from 'src/modules/common/security/password.module';

@Module({
  imports: [RbacModule, PasswordModule],
  controllers: [LawyersController],
  providers: [LawyersService, LawyerRepository, RequiredPermissionsGuard],
})
export class LawyersModule {}
