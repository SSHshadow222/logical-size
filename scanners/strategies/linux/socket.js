import TYPE from '../entry-type.js';

import { BaseStrategy } from './base.js';

export class SocketStrategy extends BaseStrategy {
  static type = TYPE.SOCKET;
}
