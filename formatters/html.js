import Formatter from './formatter.js';

class HtmlFormatter extends Formatter {
  formattedFile(path, size) {
    return `<p>${path} ${this.formattedBytes(size)}</p>`
  }

  formattedDirectoryStart(path, size) {
    return `<details><summary>${path} ${this.formattedBytes(size)}</summary>`;
  }

  formattedDirectoryEnd(totalSize) {
    return `<strong>Total</strong>: ${this.formattedBytes(totalSize)}</details>`;
  }

  formattedDirectoryNoReadPermission(path, size) {
    return [
      this.formattedDirectoryStart(path, size),
      `<p>Not permitted to read this directory</p>`,
      this.formattedDirectoryEnd(size)
    ].join('');
  }

  formattedSymbolicLink(path, nextPath, size) {
    return `<u>${path}</u> -> ${nextPath} ${this.formattedBytes(size)}`
  }

  formattedNoEntity(path) {
    return `<p>${path} ${this.formattedBytes()}</p>`;
  }
}

export default HtmlFormatter;
