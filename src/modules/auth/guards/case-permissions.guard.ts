// import {
//   CanActivate,
//   ExecutionContext,
//   ForbiddenException,
//   Injectable,
// } from '@nestjs/common';
// import { Reflector } from '@nestjs/core';
// import { Observable } from 'rxjs';
// import {
//   CASE_ROLE_PERMISSIONS,
//   CasePermission,
//   CaseRole,
// } from '../constants/case-role-permissions';
// import { CASE_PERMISSIONS_KEY } from '../decorators/case-permissions.decorator';

// @Injectable()
// export class CasePermissionsGuard implements CanActivate {
//   constructor(private readonly reflector: Reflector) {}

//   canActivate(
//     context: ExecutionContext,
//   ): boolean | Promise<boolean> | Observable<boolean> {
//     const required: CasePermission[] = this.reflector.getAllAndOverride(
//       CASE_PERMISSIONS_KEY,
//       [context.getClass(), context.getHandler()],
//     );

//     if (!required || required.length === 0) {
//       return true;
//     }

//     const { user } = context.switchToHttp().getRequest();

    

//     const caseRole: CaseRole = user?.caseRole;
//     if (!caseRole) {
//       throw new ForbiddenException('Case role not found');
//     }

//     const userPermissions: CasePermission[] = CASE_ROLE_PERMISSIONS[caseRole];
//     if (!userPermissions) {
//       throw new ForbiddenException('No permissions configured for case role');
//     }

//     const hasPermission = required.every((permission: CasePermission) =>
//       userPermissions.includes(permission),
//     );

//     return hasPermission;
//   }
// }
