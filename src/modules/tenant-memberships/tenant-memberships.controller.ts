import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AddMemberDto } from './dtos/tenant-membership.add-member.dto';
import { TenantMembershipsService } from './tenant-memberships.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { TenantJwtAuthGuard } from '../auth/guards/tenant-jwt-auth.guard';

@Controller('tenants/member')
export class TenantMembershipsController {
  constructor(private readonly membershipService: TenantMembershipsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  addMembership(@Body() data: AddMemberDto) {
    return this.membershipService.addMember(data);
  }
}
