import { Injectable } from '@nestjs/common';
import * as argon from 'argon2';

// @Injectable()
export class PasswordService {
  hash(password: string) {
    return argon.hash(password);
  }

  verify(hash: string, password: string) {
    return argon.verify(hash, password);
  }
}
