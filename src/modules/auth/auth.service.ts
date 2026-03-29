import { ForbiddenException, Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { PasswordService } from 'src/modules/common/security/password.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly passwordService: PasswordService,
    private readonly jwtService: JwtService,
  ) {}

  async validate(email: string, password: string) {
    const user = await this.usersService.getUserByEmail(email);
    if (!user || !user.password) {
      return null;
    }
    const isMatch = await this.passwordService.verify(user.password, password);
    if (!isMatch) {
      return null;
    }

    const { password: _, ...result } = user;
    return result;
  }

  async login(user: any) {
    const payload = { sub: user.id, email: user.email };
    return this.jwtService.sign(payload);
  }

  async getProfile(user: any) {
    const tenantId = user.tenantId;
    const dbUser = await this.usersService.getUserByEmailAndTenant(
      user.email,
      tenantId,
    );
    if (!dbUser || !dbUser.tenantUsers.length) return null;
    return {
      ...dbUser,
      tenantId: user.tenantId,
      role: user.role,
    };
  }

  async selectTenant(user: any, tenantId: string) {
    const dbUser = await this.usersService.getUserByEmailAndTenant(
      user.email,
      tenantId,
    );
    const selectedTenant = dbUser?.tenantUsers;

    if (!selectedTenant) {
      throw new ForbiddenException('Tenant not allowed');
    }

    const payload = {
      sub: user.sub,
      email: user.email,
      tenantId: tenantId,
    };
    return this.jwtService.sign(payload);
  }
}
