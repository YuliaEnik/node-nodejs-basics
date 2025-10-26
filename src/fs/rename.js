import { rename as fsRename, access } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const rename = async () => {
    const path = join(__dirname, 'files/wrongFilename.txt');
    const renamedPath = join(__dirname, 'files/properFilename.md');
    
    try {
       
        await access(path);
        await access(renamedPath);
    
        throw new Error('FS operation failed');
    } catch (error) {

        if (error.code === 'ENOENT' && error.path === path) {
            throw new Error('FS operation failed');
        }
      
        if (error.code === 'ENOENT' && error.path === renamedPath) {
     
            await fsRename(path, renamedPath);
            console.log('File renamed successfully.');
        } else if (error.message === 'FS operation failed') {
            throw error;
        } else {
            throw new Error('FS operation failed');
        }
    }
};

await rename();
