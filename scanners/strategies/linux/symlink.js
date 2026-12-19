import TYPE from '../entry-type.js';

import { BaseStrategy } from './base.js';
import { 
  resolve,
  dirname 
} from 'path';
import { 
  readlinkSync,
  statSync
} from 'fs';

export class SymlinkStrategy extends BaseStrategy {
  static type = TYPE.SYMLINK;

  static scan(path, scanner, { recursive = false } = {}) {
    const result = super.scan(path);

    if (recursive) {
      const nextPath = resolve(dirname(path), readlinkSync(path));

      const stats = statSync(nextPath);
      const id = `${stats.dev}:${stats.ino}`;

      if (scanner.visited.has(id)) {
        return result;
      }

      const target = scanner.scan(nextPath, { recursive: true });

      if (target === null) {
        return result;
      }

      result[3] = target;
      result[2] += target[2];
    }

    return result;
  }
}
