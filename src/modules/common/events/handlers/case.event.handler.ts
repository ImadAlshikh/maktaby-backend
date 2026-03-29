import { Injectable, Inject, forwardRef } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { Events } from '../constants/event.constants';
import { EmailService } from 'src/modules/messaging/email/email.service';
import { type CaseCreatedEvent } from '../types/case.created.event';
import { CasesService } from 'src/modules/cases/cases.service';

@Injectable()
export class CaseEventHandler {
  constructor(
    private readonly emailService: EmailService,
    @Inject(forwardRef(() => CasesService))
    private readonly casesService: CasesService,
  ) {}

  @OnEvent(Events.CASE_CREATED)
  async handle(event: CaseCreatedEvent) {
    const caseData = await this.casesService.findById(event.id);
    const emailInfo = await this.emailService.sendWelcomeMail({
      name: caseData.client.name,
      email: caseData.client.email!,
    });

  }
}
