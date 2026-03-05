import { Injectable } from '@nestjs/common';
import { LawyerRepository } from './repositories/lawyer.repository';
import { CreateLawyerDto } from './dtos/create-lawyer.dto';

@Injectable()
export class LawyersService {
  constructor(private readonly lawyerRepo: LawyerRepository) {}

  create(data: CreateLawyerDto) {
    return this.lawyerRepo.create(data);
  }

  getAll(){
    return this.lawyerRepo.getAll()
  }

  getById(id:string){
    return this.lawyerRepo.getById(id)
  }

}
