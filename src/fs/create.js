import { writeFile } from 'fs/promises';
import { existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const create = async () => {
      const filesDir = join(__dirname, 'files');
    const filePath = join(filesDir, 'fresh.txt');
    const content = 'I am fresh and young';
    
    if (existsSync(filePath)) {
        throw new Error('FS operation failed');
    }

    await writeFile(filePath, content);
    console.log('File created successfully.');
};

await create();
