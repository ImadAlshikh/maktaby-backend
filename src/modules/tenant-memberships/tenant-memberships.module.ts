import { Module } from '@nestjs/common';
import { TenantMembershipsController } from './tenant-memberships.controller';
import { TenantMembershipsService } from './tenant-memberships.service';
import { TenantMembershipRepository } from './repositories/tenant-membership.repository';
import { PasswordModule } from 'src/modules/common/security/password.module';

@Module({
  controllers: [TenantMembershipsController],
  providers: [TenantMembershipsService, TenantMembershipRepository],
  imports: [PasswordModule],
})
export class TenantMembershipsModule {}
