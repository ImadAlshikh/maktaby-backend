const CasePermissions = {
  CREATE: 'case:create',
  READ: 'case:read',
  UPDATE: 'case:update',
  DELETE: 'case:delete',
} as const;

const UserPermissions = {
  CREATE: 'user:create',
  READ: 'user:read',
  UPDATE: 'user:update',
  DELETE: 'user:delete',
} as const;

const ClientPermissions = {
  CREATE: 'client:create',
  READ: 'client:read',
  UPDATE: 'client:update',
  DELETE: 'client:delete',
} as const;

const FilePermissions = {
  CREATE: 'file:create',
  READ: 'file:read',
  UPDATE: 'file:update',
  DELETE: 'file:delete',
} as const;

const RolePermissions = {
  CREATE: 'role:create',
  READ: 'role:read',
  UPDATE: 'role:update',
  DELETE: 'role:delete',
} as const;

const CaseAssignmentPermissions = {};

const TemplatePermissions = {
  CREATE: 'template:create',
  READ: 'template:read',
  UPDATE: 'template:update',
  DELETE: 'template:delete',
};

export const TenantPermission = {
  CASE: CasePermissions,

  USER: UserPermissions,

  CLIENT: ClientPermissions,

  FILE: FilePermissions,

  ROLE: RolePermissions,

  TEMPLATE: TemplatePermissions,
} as const;

export type TenantPermission =
  (typeof TenantPermission)[keyof typeof TenantPermission];
