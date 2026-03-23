import { Injectable } from '@nestjs/common';
import { UserRepository } from './repositories/user.repository';

@Injectable()
export class UsersService {
  constructor(private readonly userRepo: UserRepository) {}

  getUserByEmail(email:string){
        return this.userRepo.getUserByEmail(email);

  }

  getUserByEmailAndTenant(email: string, tenantId: string) {
    return this.userRepo.getUserByEmailAndTenant(email, tenantId);
  }
}
