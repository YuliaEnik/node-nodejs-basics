import { createReadStream } from 'fs';
import { existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const read = async () => {
    const filePath = join(__dirname, 'files', 'fileToRead.txt');
    
    if (!existsSync(filePath)) {
        throw new Error('FS operation failed');
    }
    
    const readStream = createReadStream(filePath, 'utf-8');
    
    readStream
        .pipe(process.stdout)
        .on('error', (error) => {
            console.error('Error reading file:', error.message);
        });
};

await read();
