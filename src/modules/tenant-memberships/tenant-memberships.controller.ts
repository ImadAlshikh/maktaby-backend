import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AddMemberDto } from './dtos/add-member.dto';
import { TenantMembershipsService } from './tenant-memberships.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('tenants/member')
export class TenantMembershipsController {
  constructor(private readonly membershipService: TenantMembershipsService) {}

  @Post()
  addMembership(@Body() data: AddMemberDto) {
    return this.membershipService.addMember(data);
  }
}
