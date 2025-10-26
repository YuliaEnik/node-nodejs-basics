import { createWriteStream } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const write = async () => {
    const filePath = join(__dirname, 'files', 'fileToWrite.txt');
    const writeStream = createWriteStream(filePath);
    
    process.stdin.pipe(writeStream);
  
    writeStream.on('finish', () => {
        console.log('File writing completed');
        process.exit(0);
    });
    
    writeStream.on('error', (error) => {
        console.error('Write error:', error.message);
        process.exit(1);
    });
    
    console.log('Enter text (press Ctrl+D to finish on Mac/Linux or Ctrl+Z on Windows):');
};

await write();
