import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';
import {
  CreateUserDto,
  CreateUserWithoutTenantDto,
} from 'src/modules/users/dtos/user.create.dto';

export class CreateLawyerDto {
  @ValidateNested()
  @Type(() => CreateUserWithoutTenantDto)
  user: CreateUserWithoutTenantDto;
}
