import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';
import { CreateUserDto } from 'src/modules/users/dtos/create-user.dto';

export class CreateAssistantDto {
  @ValidateNested()
  @Type(() => CreateUserDto)
  user: CreateUserDto;
}
