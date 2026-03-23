import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TenantsModule } from './modules/tenants/tenants.module';
import { LawyersModule } from './modules/lawyers/lawyers.module';
import { PrismaModule } from './prisma/prisma.module';
import { TenantMembershipsModule } from './modules/tenant-memberships/tenant-memberships.module';
import { ConfigModule } from '@nestjs/config';
import { CasesModule } from './modules/cases/cases.module';
import { ClientsModule } from './modules/clients/clients.module';
import { FilesModule } from './modules/files/files.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { PasswordModule } from './common/security/password.module';
import { AssistantsModule } from './modules/assistants/assistants.module';
import { CourtsModule } from './modules/courts/courts.module';
import { RbacModule } from './modules/rbac/rbac.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TenantsModule,
    LawyersModule,
    PrismaModule,
    TenantMembershipsModule,
    CasesModule,
    ClientsModule,
    FilesModule,
    UsersModule,
    PasswordModule,
    AuthModule,
    AssistantsModule,
    CourtsModule,
    RbacModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
