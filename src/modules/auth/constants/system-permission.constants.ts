export const PermissionPermissions = {
  CREATE: 'permission:create',
  READ: 'permission:read',
  UPDATE: 'permission:update',
  DELETE: 'permission:delete',
} as const;

export const SystemPermission = {
  PERMISSION: PermissionPermissions,
} as const;

export type SystemPermission =
  (typeof SystemPermission)[keyof typeof SystemPermission];
