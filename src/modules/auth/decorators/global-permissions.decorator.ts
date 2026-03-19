import { SetMetadata } from '@nestjs/common';
import { GlobalPermission } from '../constants/global-role-permissions';

export const GLOBAL_PERMISSIONS_KEY = Symbol('global-permissions');

export const GlobalPermissions = (...args: GlobalPermission[]) =>
  SetMetadata(GLOBAL_PERMISSIONS_KEY, args);
