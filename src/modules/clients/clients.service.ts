import { Injectable } from '@nestjs/common';
import { ClientRepository } from './repositories/client.repository';
import { CreateClientDto } from './dtos/client.create.dto';

@Injectable()
export class ClientsService {
  constructor(private readonly clientRepo: ClientRepository) {}

  create(data: CreateClientDto, tenantId: string) {
    return this.clientRepo.create(data, tenantId);
  }

  getById(id: string) {
    return this.clientRepo.getById(id);
  }

  getByTenant(id: string) {
    return this.clientRepo.getByTenant(id);
  }

  update(id: string, data: any) {
    return this.clientRepo.update(id, data);
  }
}
