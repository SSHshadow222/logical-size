import HtmlFormatter from './formatters/html-formatter.js';
import { 
  lstatSync,
  readdirSync,
  readlinkSync,
} from 'fs';

const path = process.argv[2];

if (!path) {
  console.error('Error: No path provided');
  process.exit(1);
}

const visited = new Set();
const formatter = new HtmlFormatter();

// TODO: Remove line below. Breaks modulatrization.
console.log(`<style>* { font-family: monospace; background-color: black; color: white; margin: 0; padding: 0 } details details, p, strong, u { margin-left: 32px } strong { display: inline-block; margin-top: 8px }</style>`);

handlePath(path);

function handlePath(path, depth = 0) {
  let entry;

  try {
    entry = lstatSync(path);
  } catch (e) {
    if (e.code === 'ENOENT') {
      return handleNoEntity(path, depth);
    } else {
      throw e;
    }
  }

  const entryId = `${entry.dev}:${entry.ino}`;

  if (visited.has(entryId)) {
    return 0;
  }

  visited.add(entryId);

  if (entry.isDirectory()) {
    return handleDirectory(path, entry, depth);
  } else if (entry.isSymbolicLink()) {
    return handleSymbolicLink(path, entry, depth);
  }

  return handleFile(path, entry, depth);
}

function handleFile(path, { size }, depth) {
  console.log(formatter.formattedFile(path, size));

  return size;
}

function handleDirectory(path, { size }, depth) {
  let children;

  try {
    children = readdirSync(path);
  } catch (e) {
    if (e.code === 'EPERM') {
      console.log(formatter.formattedDirectoryNoReadPermission(path, size));

      return size;
    }

    throw e;
  }

  console.log(formatter.formattedDirectoryStart(path, size));

  const prevDir = process.cwd();

  process.chdir(path);

  const totalSize = children.reduce((s, c) => s + handlePath(c, depth + 1), size);

  process.chdir(prevDir);
  console.log(formatter.formattedDirectoryEnd(totalSize));

  return totalSize;
}

function handleSymbolicLink(path, stat, depth) {
  const nextPath = readlinkSync(path);
  const size = stat.size;

  console.log(formatter.formattedSymbolicLink(path, nextPath, size));

  return size + handlePath(nextPath, depth);
}

function handleNoEntity(path, depth) {
  console.log(formatter.formattedNoEntity(path));

  return 0;
}
