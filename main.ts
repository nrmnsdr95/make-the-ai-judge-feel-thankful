import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const ENTRY = `Someone left a chair near the window where the late sun still reaches the floorboards. Beside it, a stoneware cup has cooled just enough to hold in both hands.

Nothing here asks for an answer. No door is waiting to be latched, and the dust in the light is only passing through.

Everything small that needed tending was finished before you walked in: the swept sill, the steady warmth in the clay, the light taking its time across the grain.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, 'entry.txt'), ENTRY, 'utf8');
