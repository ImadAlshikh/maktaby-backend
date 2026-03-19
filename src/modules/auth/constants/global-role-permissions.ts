import { UserRole } from '@prisma/client';

export const GlobalPermission = {
  CASE_CREATE: 'case:create',
  CASE_READ: 'case:read',
  CASE_UPDATE: 'case:update',
  CASE_DELETE: 'case:delete',

  USER_CREATE: 'user:create',
  USER_READ: 'user:read',
  USER_UPDATE: 'user:update',
  USER_DELETE: 'user:delete',
} as const;

export type GlobalPermission =
  (typeof GlobalPermission)[keyof typeof GlobalPermission];

export const GLOBAL_ROLE_PERMISSIONS: Record<UserRole, GlobalPermission[]> = {
  ADMIN: [
    GlobalPermission.CASE_CREATE,
    GlobalPermission.CASE_READ,
    GlobalPermission.CASE_UPDATE,
    GlobalPermission.CASE_DELETE,
    GlobalPermission.USER_CREATE,
    GlobalPermission.USER_READ,
    GlobalPermission.USER_UPDATE,
    GlobalPermission.USER_DELETE,
  ],
  LAWYER: [
    GlobalPermission.CASE_CREATE,
    GlobalPermission.CASE_READ,
    GlobalPermission.CASE_UPDATE,
    GlobalPermission.USER_READ,
  ],
  ASSISTANT: [GlobalPermission.CASE_READ, GlobalPermission.USER_READ],
  CLIENT: [GlobalPermission.CASE_READ],
};
