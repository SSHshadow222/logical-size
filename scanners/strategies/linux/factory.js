import TYPE from '../entry-type.js';

import { LinuxStrategyRegistry } from './registry.js';
import { lstatSync } from 'fs';

export class LinuxStrategyFactory {
  static create(path) {
    const stats = lstatSync(path);
    let type;

    if (stats.isCharacterDevice()) type = TYPE.CHARACTER;
    else if (stats.isDirectory()) type = TYPE.DIRECTORY;
    else if (stats.isBlockDevice()) type = TYPE.BLOCK;
    else if (stats.isSocket()) type = TYPE.SOCKET;
    else if (stats.isFile()) type = TYPE.REGULAR;
    else if (stats.isFIFO()) type = TYPE.PIPE;
    else type = TYPE.SYMLINK;

    return LinuxStrategyRegistry.get(type);
  }
}
