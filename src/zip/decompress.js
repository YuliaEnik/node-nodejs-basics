import { createGunzip } from 'zlib';
import { createReadStream, createWriteStream } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const decompress = async () => {
    const compressFile = join(__dirname, 'files', 'archive.gz');
    const decompressFile = join(__dirname, 'files', 'fileToCompress.txt');
    
    const readStream = createReadStream(compressFile);
    const writeStream = createWriteStream(decompressFile);
    const gunzip = createGunzip();
    
    readStream
        .pipe(gunzip)
        .pipe(writeStream)
        .on('finish', () => {
            console.log('File decompressed successfully!');
        })
        .on('error', (error) => {
            console.error('Decompression error:', error);
        });
};

await decompress();
