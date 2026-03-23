import { Module } from '@nestjs/common';
import { CasesController } from './cases.controller';
import { CasesService } from './cases.service';
import { B2Module } from 'src/modules/b2/b2.module';
import { CaseRepository } from './repositories/case.repository';

@Module({
  imports: [B2Module],
  controllers: [CasesController],
  providers: [CasesService, CaseRepository],

})
export class CasesModule {}
