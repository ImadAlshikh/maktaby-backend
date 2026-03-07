import { Injectable } from '@nestjs/common';
import { ClientRepository } from './repositories/client.repository';
import { CreateClientDto } from './dtos/create-client.dto';

@Injectable()
export class ClientsService {
  constructor(private readonly clientRepo: ClientRepository) {}

  create(data: CreateClientDto) {
    return this.clientRepo.create(data);
  }

  getById(id:string){
    return this.clientRepo.getById(id)
  }

  getByTenant(id:string){
    return this.clientRepo.getByTenant(id)
  }
}
