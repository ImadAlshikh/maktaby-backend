import { BadRequestException, Injectable } from '@nestjs/common';
import { TenantMembershipRepository } from './repositories/tenant-membership.repository';
import { AddMemberDto } from './dtos/tenant-membership.add-member.dto';
import { PasswordService } from 'src/modules/common/security/password.service';
@Injectable()
export class TenantMembershipsService {
  constructor(
    private readonly tenantMembershipRepo: TenantMembershipRepository,
    private readonly passwordService: PasswordService,
  ) {}

  async addMember(data: AddMemberDto) {
    if (!data.user.password) {
      throw new BadRequestException('User password required');
    }
    const hashedPass = await this.passwordService.hash(data.user.password);
    const payload = { ...data, user: { ...data.user, password: hashedPass } };
    return this.tenantMembershipRepo.addMember(payload);
  }
}
