import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';
import { CreateUserWithoutTenantDto } from 'src/modules/users/dtos/user.create.dto';

export class CreateAssistantDto {
  @ValidateNested()
  @Type(() => CreateUserWithoutTenantDto)
  user: CreateUserWithoutTenantDto;
}
