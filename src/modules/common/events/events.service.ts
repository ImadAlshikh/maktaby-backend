import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class EventsService {
  constructor(private readonly emitter: EventEmitter2) {}

  emit<T>(event: string, payload: T) {
    this.emitter.emit(event, payload);
  }
}
