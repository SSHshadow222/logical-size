import TYPE from '../entry-type.js';

import { BaseStrategy } from './base.js';

export class RegularFileStrategy extends BaseStrategy {
  static type = TYPE.REGULAR;
}
