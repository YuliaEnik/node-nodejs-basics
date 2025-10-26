import { readFile } from 'fs/promises';
import { existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const read = async () => {
  const filePath = join(__dirname, 'files', 'fileToRead.txt');
    
    if (!existsSync(filePath)) {
        throw new Error('FS operation failed');
    }
    
    const content = await readFile(filePath, 'utf-8');
    
    console.log(content);
};

await read();
