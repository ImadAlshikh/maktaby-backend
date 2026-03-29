import { Global, Module, forwardRef } from '@nestjs/common';
import { EventsService } from './events.service';
import { CasesModule } from 'src/modules/cases/cases.module';
import { CaseEventHandler } from './handlers/case.event.handler';
import { EmailModule } from 'src/modules/messaging/email/email.module';

@Global()
@Module({
  imports: [EmailModule, forwardRef(() => CasesModule)],
  providers: [EventsService, CaseEventHandler],
  exports: [EventsService],
})
export class EventsModule {}
