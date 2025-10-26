import { unlink } from 'fs/promises';
import { existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const remove = async () => {
    const filePath = join(__dirname, 'files', 'fileToRemove.txt');
    
    if (!existsSync(filePath)) {
        throw new Error('FS operation failed');
    }
    
    await unlink(filePath);
    console.log('File deleted successfully!');
};

await remove();
