import { Module } from '@nestjs/common';
import { AssistantsService } from './assistants.service';
import { AssistantsController } from './assistants.controller';
import { AssistantRepository } from './repositories/assistant.repository';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PasswordModule } from 'src/modules/common/security/password.module';

@Module({
  imports: [PrismaModule, PasswordModule],
  controllers: [AssistantsController],
  providers: [AssistantsService, AssistantRepository],
  exports: [AssistantsService],
})
export class AssistantsModule {}
