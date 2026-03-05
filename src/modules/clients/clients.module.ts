import { Module } from '@nestjs/common';
import { ClientsController } from './clients.controller';
import { ClientsService } from './clients.service';
import { ClientRepository } from './repositories/client.repository';

@Module({
  controllers: [ClientsController],
  providers: [ClientsService, ClientRepository],
})
export class ClientsModule {}
