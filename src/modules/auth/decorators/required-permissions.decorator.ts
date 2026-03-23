import { SetMetadata } from '@nestjs/common';

export const REQUIRED_PERMISSIONS_KEY = Symbol('required-permissions');

export const RequiredPermissions = (...args: string[]) =>
  SetMetadata(REQUIRED_PERMISSIONS_KEY, args);
