import { Injectable } from '@nestjs/common';
import { CourtRepository } from './repositories/court.repository';
import { CreateCourtDto } from './dtos/court.create.dto';

@Injectable()
export class CourtsService {
  constructor(private readonly courtRepo: CourtRepository) {}

  create(data: CreateCourtDto) {
    return this.courtRepo.create(data);
  }

  findAll() {
    return this.courtRepo.findAll();
  }

  findById(id: string) {
    return this.courtRepo.findById(id);
  }
}
