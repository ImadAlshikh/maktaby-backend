import { Body, Controller, Get, Post } from '@nestjs/common';
import { AddMemberDto } from './dtos/add-member.dto';
import { TenantMembershipsService } from './tenant-memberships.service';

@Controller('tenants/member')
export class TenantMembershipsController {
  constructor(private readonly membershipService: TenantMembershipsService) {}

  @Post()
  addMembership(@Body() data: AddMemberDto) {
    return this.membershipService.addMember(data);
  }
}
