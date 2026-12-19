import {
  DirectoryStrategy,
  LinuxStrategyFactory,
  BaseStrategy
} from './strategies/linux/index.js';

export class LogicalSizeScanner {
  static errors = [];

  static scan(path, { recursive = false } = {}) {
    const strategy = LinuxStrategyFactory.create(path);

    try {
      return strategy.scan(path, this, { recursive });
    } catch (error) {
      this.errors.push([path, error.code]);

      return null;
    }
  }
}
