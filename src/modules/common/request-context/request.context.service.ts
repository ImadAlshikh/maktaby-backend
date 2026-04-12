import { Injectable } from '@nestjs/common';
import { AsyncLocalStorage } from 'async_hooks';
import { RequestcontextStore } from './reqeust-context.types';

@Injectable()
export class RequestContextService {
  private readonly als = new AsyncLocalStorage<RequestcontextStore>();

  run(store: RequestcontextStore, callback: () => void) {
    this.als.run(store, callback);
  }

  getStore(): RequestcontextStore {
    const store = this.als.getStore();
    if (!store) {
      throw new Error('Request context not initialized');
    }

    return store;
  }

  get<K extends keyof RequestcontextStore>(key: K): RequestcontextStore[K] {
    return this.getStore()?.[key];
  }

  set<K extends keyof RequestcontextStore>(
    key: K,
    value: RequestcontextStore[K],
  ): RequestcontextStore {
    const store = this.getStore();
    store[key] = value;
    return store;
  }
}
