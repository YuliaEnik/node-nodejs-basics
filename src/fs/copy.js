
import { readdir, mkdir, copyFile, access } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const copy = async () => {
    const sourceDir = join(__dirname, 'files');
    const copyDir = join(__dirname, 'files_copy');
    
    try {
        await access(sourceDir);
        await access(copyDir);
     
        throw new Error('FS operation failed');
    } catch (error) {
        
        if (error.code === 'ENOENT' && error.path === sourceDir) {
            throw new Error('FS operation failed');
        }
      
        if (error.code === 'ENOENT' && error.path === copyDir) {
          
        } else if (error.message === 'FS operation failed') {
            throw error;
        } else {
            throw new Error('FS operation failed');
        }
    }
    
    await mkdir(copyDir);
    const files = await readdir(sourceDir);
    
    const copyFiles = files.map(file => 
        copyFile(join(sourceDir, file), join(copyDir, file))
    );
    
    await Promise.all(copyFiles);
    console.log('Dir copied successfully.');
};

await copy();
