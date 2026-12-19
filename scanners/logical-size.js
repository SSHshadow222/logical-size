import {
  LinuxStrategyFactory
} from './strategies/linux/index.js';
import { lstatSync } from 'fs';

export class LogicalSizeScanner {
  static errors = [];
  static visited = new Set();

  static scan(path, { recursive = false } = {}) {
    const strategy = LinuxStrategyFactory.create(path);

    try {
      const entryStats = lstatSync(path);
      const entryId = `${entryStats.dev}:${entryStats.ino}`;

      this.visited.add(entryId);

      return strategy.scan(path, this, { recursive });
    } catch (error) {
      this.errors.push([path, error.code]);

      return null;
    }
  }
}
