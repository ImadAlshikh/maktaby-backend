import { Injectable } from '@nestjs/common';
import { TenantRepository } from './repositories/tenant.repository';
import { CreateTenantDto } from './dtos/tenant.create.dto';

@Injectable()
export class TenantsService {
  constructor(private readonly tenantRepo: TenantRepository) {}

  create(data: CreateTenantDto) {
    return this.tenantRepo.create(data);
  }

  getAll(){
    return this.tenantRepo.getAll()
  }
}
