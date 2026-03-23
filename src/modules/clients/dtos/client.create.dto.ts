import { Type } from 'class-transformer';
import { IsOptional, IsString } from 'class-validator';

export class CreateClientDto {
  @IsString()
  name: string;
  // @IsString()       // becuase should i drop the db
  // surname: string;
  @IsString()
  email: string;
  @IsString()
  phone: string;
  @IsString()
  identityNo: string;
}
