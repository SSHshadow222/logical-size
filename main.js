import { LogicalSizeScanner } from './scanners/logical-size.js';

const path = process.argv[2];

if (!path) {
  console.error('Error: No path provided');
  process.exit(1);
}

const scanResult = LogicalSizeScanner.scan(path, { recursive: true });

console.log(JSON.stringify({ entries: scanResult, errors: LogicalSizeScanner.errors }));
