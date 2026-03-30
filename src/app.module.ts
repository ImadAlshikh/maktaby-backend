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
import { PasswordModule } from './modules/common/security/password.module';
import { AssistantsModule } from './modules/assistants/assistants.module';
import { CourtsModule } from './modules/courts/courts.module';
import { RbacModule } from './modules/rbac/rbac.module';
import { EmailModule } from './modules/messaging/email/email.module';
import { EventsModule } from './modules/common/events/events.module';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { TemplatesModule } from './modules/messaging/templates/templates.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    EventEmitterModule.forRoot(),
    EventsModule,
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
    EmailModule,
    TemplatesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
