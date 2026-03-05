import { Module } from '@nestjs/common';
import { TenantsService } from './tenants.service';
import { TenantRepository } from './repositories/tenant.repository';
import { TenantsController } from './tenants.controller';

@Module({
  providers: [TenantsService, TenantRepository],
  controllers: [TenantsController],
})
export class TenantsModule {}
