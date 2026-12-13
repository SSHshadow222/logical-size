import Formatter from './formatter.js';

class TextFormatter extends Formatter {
  formattedFile(path, size) {
    throw new Error("Method not implemented");
  }

  formattedDirectoryStart(path, size) {
    throw new Error("Method not implemented");
  }

  formattedDirectoryEnd(totalSize) {
    throw new Error("Method not implemented");
  }

  formattedDirectoryNoReadPermission(path, size) {
    throw new Error("Method not implemented");
  }

  formattedSymbolicLink(path, nextPath, size) {
    throw new Error("Method not implemented");
  }

  formattedNoEntity(path) {
    throw new Error("Method not implemented");
  }
}

export default TextFormatter;
