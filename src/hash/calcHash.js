import crypto from 'crypto';
import fs from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const calculateHash = async () => {
    const filePath = join(__dirname, 'files', 'fileToCalculateHashFor.txt');
    
    return new Promise((resolve, reject) => {
        const hashStream = crypto.createHash('sha256').setEncoding('hex');
        const fileStream = fs.createReadStream(filePath);

        fileStream
            .pipe(hashStream)
            .on('finish', () => {
                const finalHash = hashStream.read();
                console.log(finalHash);
                resolve(finalHash);
            })
            .on('error', reject);
    });
};

await calculateHash();
