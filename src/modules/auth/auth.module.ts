import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersModule } from '../users/users.module';
import { PasswordModule } from 'src/modules/common/security/password.module';
import { LocalAuthStrategy } from './strategies/local-auth.strategy';
import { JwtModule } from '@nestjs/jwt';
import { JwtAuthStrategy } from './strategies/jwt-auth.strategy';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { RequiredPermissionsGuard } from './guards/required-permissions.guard';
// import { CasePermissionsGuard } from './guards/case-permissions.guard';
import { PrismaModule } from '../../prisma/prisma.module';
import { RbacModule } from '../rbac/rbac.module';

@Module({
  controllers: [AuthController],
  providers: [
    AuthService,
    LocalAuthStrategy,
    JwtAuthStrategy,
    RequiredPermissionsGuard,
    // CasePermissionsGuard,
  ],
  imports: [
    UsersModule,
    PasswordModule,
    PrismaModule,
    RbacModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
      }),
    }),
  ],
})
export class AuthModule {}
