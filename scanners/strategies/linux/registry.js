import TYPE from '../entry-type.js';

import {
  CharacterDeviceStrategy,
  BlockDeviceStrategy,
  RegularFileStrategy,
  DirectoryStrategy,
  SymlinkStrategy,
  SocketStrategy,
  PipeStrategy
} from './index.js';

export class LinuxStrategyRegistry {
  static #registry = {
    [TYPE.PIPE]: PipeStrategy,
    [TYPE.SOCKET]: SocketStrategy,
    [TYPE.SYMLINK]: SymlinkStrategy,
    [TYPE.BLOCK]: BlockDeviceStrategy,
    [TYPE.DIRECTORY]: DirectoryStrategy,
    [TYPE.REGULAR]: RegularFileStrategy,
    [TYPE.CHARACTER]: CharacterDeviceStrategy
  };

  static get(type) {
    return this.#registry[type];
  }
}
