import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TenantModule } from './modules/tenant/tenant.module';
import { LawyersModule } from './modules/lawyers/lawyers.module';
import { LaywersController } from './modules/laywers/laywers.controller';
import { PrismaModule } from './prisma/prisma/prisma.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [TenantModule, LawyersModule, PrismaModule],
  controllers: [AppController, LaywersController],
  providers: [AppService],
})
export class AppModule {}
