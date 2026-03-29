import { Module, forwardRef } from '@nestjs/common';
import { CasesController } from './cases.controller';
import { CasesService } from './cases.service';
import { B2Module } from 'src/modules/b2/b2.module';
import { CaseRepository } from './repositories/case.repository';
import { EventsModule } from '../common/events/events.module';

@Module({
  imports: [B2Module, forwardRef(() => EventsModule)],
  controllers: [CasesController],
  providers: [CasesService, CaseRepository],
  exports: [CasesService],
})
export class CasesModule {}
