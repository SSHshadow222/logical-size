import TYPE from '../entry-type.js';

import { BaseStrategy } from './base.js';

export class BlockDeviceStrategy extends BaseStrategy {
  static type = TYPE.BLOCK;
}
