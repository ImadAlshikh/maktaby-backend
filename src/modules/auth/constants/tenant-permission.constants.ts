export const CasePermissions = {
  CREATE: 'case:create',
  READ: 'case:read',
  UPDATE: 'case:update',
  DELETE: 'case:delete',
} as const;

export const UserPermissions = {
  CREATE: 'user:create',
  READ: 'user:read',
  UPDATE: 'user:update',
  DELETE: 'user:delete',
} as const;

export const ClientPermissions = {
  CREATE: 'client:create',
  READ: 'client:read',
  UPDATE: 'client:update',
  DELETE: 'client:delete',
} as const;

export const FilePermissions = {
  CREATE: 'file:create',
  READ: 'file:read',
  UPDATE: 'file:update',
  DELETE: 'file:delete',
} as const;

export const RolePermissions = {
  CREATE: 'role:create',
  READ: 'role:read',
  UPDATE: 'role:update',
  DELETE: 'role:delete',
} as const;

export const CaseAssignmentPermissions = {};

export const TenantPermission = {
  CASE: CasePermissions,

  USER: UserPermissions,

  CLIENT: ClientPermissions,

  FILE: FilePermissions,

  ROLE: RolePermissions,
} as const;

export type TenantPermission =
  (typeof TenantPermission)[keyof typeof TenantPermission];
