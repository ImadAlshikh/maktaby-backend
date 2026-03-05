import { Module } from '@nestjs/common';
import { TenantMembershipsController } from './tenant-memberships.controller';
import { TenantMembershipsService } from './tenant-memberships.service';
import { TenantMembershipRepository } from './repositories/tenant-membership.repository';

@Module({
  controllers: [TenantMembershipsController],
  providers: [TenantMembershipsService, TenantMembershipRepository],
})
export class TenantMembershipsModule {}
