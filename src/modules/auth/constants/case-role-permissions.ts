export const CasePermission = {
  CASES_READ: 'cases:read',
  CASES_UPDATE: 'cases:update',
  CASES_CLOSE: 'cases:close',
  DOCS_UPLOAD: 'docs:upload',
} as const;

export type CasePermission =
  (typeof CasePermission)[keyof typeof CasePermission];

export type CaseRole = 'VIEWER' | 'EDITOR' | 'LEAD';

export const CASE_ROLE_PERMISSIONS: Record<CaseRole, CasePermission[]> = {
  VIEWER: [CasePermission.CASES_READ],
  EDITOR: [
    CasePermission.CASES_READ,
    CasePermission.CASES_UPDATE,
    CasePermission.DOCS_UPLOAD,
  ],
  LEAD: [
    CasePermission.CASES_READ,
    CasePermission.CASES_UPDATE,
    CasePermission.DOCS_UPLOAD,
    CasePermission.CASES_CLOSE,
  ],
};
