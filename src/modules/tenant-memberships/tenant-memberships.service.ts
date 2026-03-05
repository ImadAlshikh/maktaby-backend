import { Injectable } from '@nestjs/common';
import { TenantMembershipRepository } from './repositories/tenant-membership.repository';
import { AddMemberDto } from './dtos/add-member.dto';
@Injectable()
export class TenantMembershipsService {
  constructor(
    private readonly tenantMembershipRepo: TenantMembershipRepository,
  ) {}

  addMember(data: AddMemberDto) {
    return this.tenantMembershipRepo.addMember(data);
  }
}
