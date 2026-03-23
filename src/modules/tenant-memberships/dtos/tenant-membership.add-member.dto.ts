import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';
import { CreateTenantDto } from 'src/modules/tenants/dtos/tenant.create.dto';
import { CreateUserWithoutRoleDto, CreateUserWithoutTenantDto } from 'src/modules/users/dtos/user.create.dto';

export class AddMemberDto {
  @ValidateNested()
  @Type(() => CreateTenantDto)
  tenant: CreateTenantDto;

  @ValidateNested()
  @Type(() => CreateUserWithoutRoleDto)
  user: CreateUserWithoutRoleDto;
}
