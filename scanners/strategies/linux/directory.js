import TYPE from '../entry-type.js';

import { BaseStrategy } from './base.js';
import { readdirSync } from 'fs';
import { join } from 'path';

export class DirectoryStrategy extends BaseStrategy {
  static type = TYPE.DIRECTORY;

  static scan(path, scanner, { recursive = false } = {}) {
    const result = super.scan(path);

    if (recursive) {
      const entries = readdirSync(path);

      [result[2], result[3]] = entries.reduce(
        ([size, children], entry) => {
          const nextPath = join(path, entry);
          const child = scanner.scan(nextPath, { recursive: true });

          if (child === null) {
            return [size, children]
          }

          children.push(child);
          size += child[2];

          return [size, children];
        },
        [result[2], []]
      );
    }

    return result;
  }
}
