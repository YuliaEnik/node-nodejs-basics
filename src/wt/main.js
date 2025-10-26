import { Worker } from 'worker_threads';
import { cpus } from 'os';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const performCalculations = async () => {
    const cpuCores = cpus().length;
    const startNumber = 10;
    
    const workers = Array.from({ length: cpuCores }, (_, index) => {
        const workerData = startNumber + index;
        
        return new Promise((resolve) => {
            const worker = new Worker(join(__dirname, 'worker.js'), {
                workerData: workerData
            });
            
            worker.on('message', (result) => {
                resolve({ status: 'resolved', data: result });
            });
            
            worker.on('error', () => {
                resolve({ status: 'error', data: null });
            });
        });
    });
    
    const results = await Promise.all(workers);
    console.log(results);
};

await performCalculations();
