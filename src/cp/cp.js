import { spawn } from 'child_process';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const spawnChildProcess = async (args) => {
    const childProcess = spawn('node', [
        join(__dirname, 'files', 'script.js'),
        ...args
    ]);
    
    process.stdin.pipe(childProcess.stdin);
    childProcess.stdout.pipe(process.stdout);
    
    childProcess.stderr.on('data', (data) => {
        console.error(data.toString());
    });
};

spawnChildProcess(["Today", "is", "my", "birthday"]);
