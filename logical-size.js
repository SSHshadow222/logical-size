import { lstatSync, readdirSync, accessSync } from 'fs';

const path = process.argv[2];

if (!path) {
  console.error('Error: No path provided');

  process.exit(1);
}

if (path.includes('/')) {
  console.error('Error: Symbol "/" not allowed in path');

  process.exit(1);
}

try {
  accessSync(path);
} catch (e) { 
  switch (error.code) {
    case "ENOENT":
      console.error(`Error: Path "${path}" does not exist`);

      process.exit(1);
    default:
      throw e;
  }
}

handlePath(path);

function handlePath(path, depth = 0) {
  let entry;

  try {
    entry = lstatSync(path);
  } catch (e) {
    console.log(`${'  '.repeat(depth)}?`, path, e.code, formattedBytes(""));

    return 0;
  }

  if (entry.isDirectory()) {
    return handleDirectory(path, entry, depth);
  }

  return handleFile(path, entry, depth);
}

function handleFile(path, stat, depth) {
  console.log(`${'  '.repeat(depth)}F`, path, formattedBytes(stat.size));

  return stat.size;
}

function handleDirectory(name, stat, depth) {
  let children;

  try {
    children = readdirSync(name);
  } catch (e) {
    switch (e.code) {
      case 'EPERM':
        console.log(`${'  '.repeat(depth)}D`, name, 'EPERM');

        return 0;
      default:
        throw e;
    }
  }

  console.log(`${'  '.repeat(depth)}D`, name);

  const prevDir = process.cwd();

  process.chdir(name);

  const size = stat.size + children.reduce((s, c) => s + handlePath(c, depth + 1), 0);

  process.chdir(prevDir);

  console.log(`${'  '.repeat(depth)}D`, name, 'END', formattedBytes(size));

  return size;
}

function formattedBytes(bytes) {
  const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB', 'RB'];

  if (typeof bytes !== 'number') {
    bytes = 0;
  }

  let unitIndex = 0;

  while (Math.floor(bytes / 1000) != 0) {
    unitIndex++;
    bytes /= 1024;
  }

  return `${bytes.toFixed(2)} ${units[unitIndex]}`;
}
