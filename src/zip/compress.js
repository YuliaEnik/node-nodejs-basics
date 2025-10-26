import { createGzip } from 'zlib';
import { createReadStream, createWriteStream } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compress = async () => {
  try {
        const compressFile = join(__dirname, 'files', 'fileToCompress.txt');
        const archiveFile = join(__dirname, 'files', 'archive.gz');
        
        const readStream = createReadStream(compressFile);
        const writeStream = createWriteStream(archiveFile);
        const gzip = createGzip();
        
        readStream
            .pipe(gzip)
            .pipe(writeStream)
            .on('finish', () => {
                console.log('File compressed successfully!');
            })
            .on('error', (error) => {
                throw error;
            });
            
    } catch (error) {
        console.error('Compression failed:', error.message);
    }
};

await compress();
