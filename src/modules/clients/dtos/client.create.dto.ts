import { Type } from 'class-transformer';
import { IsOptional, IsString, IsUUID, ValidateNested } from 'class-validator';
import {
  CreateUserDto,
  CreateUserWithoutTenantDto,
} from 'src/modules/users/dtos/user.create.dto';

export class CreateClientDto {
  @ValidateNested()
  @Type(() => CreateUserWithoutTenantDto)
  user: CreateUserWithoutTenantDto;
}
