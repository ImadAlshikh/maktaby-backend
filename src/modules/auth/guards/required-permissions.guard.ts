import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Global,
  Inject,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { REQUIRED_PERMISSIONS_KEY } from '../decorators/required-permissions.decorator';
import { PermissionsService } from 'src/modules/rbac/permissions.service';

@Injectable()
export class RequiredPermissionsGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly permissionsService: PermissionsService,
  ) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const requiredPermissions = this.reflector.getAllAndOverride(
      REQUIRED_PERMISSIONS_KEY,
      [context.getClass(), context.getHandler()],
    );

    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();

    if (!user || (!user.tenantId && !user.sub)) {
      throw new ForbiddenException('No tenant selected');
    }

    const hasPermission = this.permissionsService.hasPermission(
      user.sub,
      user.tenantId,
      requiredPermissions,
    );

    return hasPermission;
  }
}
