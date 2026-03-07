import { Type } from 'class-transformer';
import { IsOptional, IsString, IsUUID, ValidateNested } from 'class-validator';
import { CreateUserDto } from 'src/modules/users/dtos/create-user.dto';

export class CreateClientDto {
  @ValidateNested()
  @Type(() => CreateUserDto)
  user: CreateUserDto;
}
