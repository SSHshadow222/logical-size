class Formatter {
  formattedFile(path, size) {}
  formattedDirectoryStart(path, size) {}
  formattedDirectoryNoReadPermission(path, size) {}
  formattedDirectoryEnd(path, totalSize) {}
  formattedSymbolicLink(path, nextPath, size) {}
  formattedNoEntity(path) {}

  formattedBytes(bytes) {
    const units = ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB", "RB"];

    if (typeof bytes !== "number") {
      bytes = 0;
    }

    let unitIndex = 0;

    while (Math.floor(bytes / 1000) != 0) {
      ++unitIndex;
      bytes /= 1024;
    }

    return `${bytes.toFixed(2)} ${units[unitIndex]}`;
  }
}

export default Formatter;
