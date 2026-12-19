import { basename } from 'path';
import { lstatSync } from 'fs';

export class BaseStrategy {
  static scan(path) {
    const stats = lstatSync(path);
    const name = basename(path);

    return [this.type, name, stats.size];
  }
}
