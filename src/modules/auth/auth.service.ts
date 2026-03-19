import { ForbiddenException, Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { PasswordService } from 'src/common/security/password.service';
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
    const dbUser = await this.usersService.getUserByEmail(user.email);
    if (!dbUser) return null;
    return {
      ...dbUser,
      tenantId: user.tenantId,
      role: user.role,
    };
  }

  async selectTenant(user: any, tenantId: string) {
    const dbUser = await this.usersService.getUserByEmail(user.email);
    const selectedTenant = dbUser?.tenantUsers.find(
      (tu) => tu.tenantId === tenantId,
    );
    if (!selectedTenant) {
      throw new ForbiddenException('Tenant not allowed');
    }

    const userRole = selectedTenant.role;

    const payload = {
      sub: user.sub,
      email: user.email,
      tenantId: tenantId,
      role: userRole,
    };
    return this.jwtService.sign(payload);
  }
}
