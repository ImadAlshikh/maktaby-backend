import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';
import { CreateLawyerDto } from 'src/modules/lawyers/dtos/lawyer.create.dto';
import { CreateTenantDto } from 'src/modules/tenants/dtos/create-tenant.dto';
import { CreateUserWithoutTenantDto } from 'src/modules/users/dtos/create-user.dto';

export class AddMemberDto {
  @ValidateNested()
  @Type(() => CreateTenantDto)
  tenant: CreateTenantDto;

  @ValidateNested()
  @Type(() => CreateUserWithoutTenantDto)
  user: CreateUserWithoutTenantDto;
}
