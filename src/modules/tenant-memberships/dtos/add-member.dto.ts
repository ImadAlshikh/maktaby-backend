import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';
import { CreateLawyerDto } from 'src/modules/lawyers/dtos/create-lawyer.dto';
import { CreateTenantDto } from 'src/modules/tenants/dtos/create-tenant.dto';
import { OmitType } from '@nestjs/mapped-types';

const CreateLawyerWithoutTenantDto = OmitType(CreateLawyerDto, [
  'tenantId',
] as const);

export class AddMemberDto {
  @ValidateNested()
  @Type(() => CreateTenantDto)
  tenant: CreateTenantDto;

  @ValidateNested()
  @Type(() => CreateLawyerWithoutTenantDto)
  lawyer: InstanceType<typeof CreateLawyerWithoutTenantDto>;
}
