import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { GLOBAL_PERMISSIONS_KEY } from '../decorators/global-permissions.decorator';
import {
  GLOBAL_ROLE_PERMISSIONS,
  GlobalPermission,
} from '../constants/global-role-permissions';

@Injectable()
export class GlobalPermissionsGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const requiredPermissions: GlobalPermission[] =
      this.reflector.getAllAndOverride(GLOBAL_PERMISSIONS_KEY, [
        context.getClass(),
        context.getHandler(),
      ]);

    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();

    if (!user || (!user.tenantId && !user.sub)) {
      throw new ForbiddenException('No tenant selected');
    }

    const userRole = user.role;
    if (!userRole) {
      throw new ForbiddenException('User role not found in tenant');
    }

    const currentPermissions: GlobalPermission[] =
      GLOBAL_ROLE_PERMISSIONS[userRole];

    if (!currentPermissions) {
      throw new ForbiddenException('No permissions configured for user role');
    }

    const hasPermission = requiredPermissions.every((permission) =>
      currentPermissions.includes(permission),
    );

    return hasPermission;
  }
}
