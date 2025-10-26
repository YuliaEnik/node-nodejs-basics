import { readdir } from 'fs/promises';
import { existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const list = async () => {
    const filesDir = join(__dirname, 'files');
    
    if (!existsSync(filesDir)) {
        throw new Error('FS operation failed');
    }
    
    const files = await readdir(filesDir);
    
    console.log(files);
};

await list();
