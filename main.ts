import { writeFileSync, mkdirSync } from 'node:fs';

const line = "Earth: five stars for the oceans, one star because the locals queue for coffee while their planet quietly files for divorce.";

// Emit the entry line exactly, with a trailing newline.
// Field notes from a visitor who reviewed the planet like a hotel.
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line + '\n');
