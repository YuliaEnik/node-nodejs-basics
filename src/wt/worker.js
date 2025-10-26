import { parentPort, workerData } from 'worker_threads';

const nthFibonacci = (n) => n < 2 ? n : nthFibonacci(n - 1) + nthFibonacci(n - 2);

const sendResult = () => {
    if (!parentPort) {
        console.error('This script must be run as a worker thread');
        return;
    }
    
    if (typeof workerData !== 'number') {
        parentPort.postMessage({ 
            status: 'error', 
            data: null,
            error: 'Invalid data type. Expected number.'
        });
        return;
    }
    
    if (workerData < 0) {
        parentPort.postMessage({ 
            status: 'error', 
            data: null,
            error: 'Number must be non-negative.'
        });
        return;
    }
    
    try {
        const result = nthFibonacci(workerData);
        parentPort.postMessage({ status: 'resolved', data: result });
    } catch (error) {
        parentPort.postMessage({ 
            status: 'error', 
            data: null,
            error: error.message 
        });
    }
};

sendResult();
