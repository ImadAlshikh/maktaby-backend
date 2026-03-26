-- DropForeignKey
ALTER TABLE "TenantRolePermission" DROP CONSTRAINT "TenantRolePermission_permissionId_fkey";

-- DropForeignKey
ALTER TABLE "TenantUserRole" DROP CONSTRAINT "TenantUserRole_roleId_fkey";

-- DropForeignKey
ALTER TABLE "TenantUserRole" DROP CONSTRAINT "TenantUserRole_tenantId_userId_fkey";

-- AddForeignKey
ALTER TABLE "TenantUserRole" ADD CONSTRAINT "TenantUserRole_tenantId_userId_fkey" FOREIGN KEY ("tenantId", "userId") REFERENCES "TenantUser"("tenantId", "userId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantUserRole" ADD CONSTRAINT "TenantUserRole_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "TenantRole"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantRolePermission" ADD CONSTRAINT "TenantRolePermission_permissionId_fkey" FOREIGN KEY ("permissionId") REFERENCES "Permission"("id") ON DELETE CASCADE ON UPDATE CASCADE;
