import { Injectable, NestMiddleware } from '@nestjs/common';
import { RequestContextService } from './request.context.service';

@Injectable()
export class RequestContextMiddleware implements NestMiddleware {
  constructor(private readonly context: RequestContextService) {}
  use(req: any, res: any, next: () => void) {
    const tenantId = req.headers['x-tenant-id'];
    const userId = req.headders['x-user-id'];
    const isAdmin = req.headers['x-admin'] === 'true';

    this.context.run({ tenantId, userId, isAdmin }, () => next);
  }
}
