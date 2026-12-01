const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) throw new Error('Set MAKEFUN_OUTPUT_DIR to the output directory.');

const complaint = 'He carried my poop three miles in a little bag and made me drop my stick because it was "dirty."';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), complaint, 'utf8');
