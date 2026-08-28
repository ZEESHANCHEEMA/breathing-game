import { exec } from 'child_process';
import { promisify } from 'util';
import { log } from './logger';

const execAsync = promisify(exec);

export async function killPort(port: number): Promise<void> {
    try {
        const { stdout } = await execAsync(`lsof -ti:${port}`);
        const pids = stdout.trim().split('\n').filter(Boolean);

        if (pids.length > 0) {
            for (const pid of pids) {
                log.info(`Killing process ${pid} on port ${port}`);
                try {
                    await execAsync(`kill -9 ${pid}`);
                } catch (killError) {
                    log.debug(`Process ${pid} already terminated`);
                }
            }
            // Wait longer for the port to be released
            await new Promise((resolve) => setTimeout(resolve, 2000));
            log.info(`Port ${port} is now free`);
        }
    } catch (error) {
        // No process found on port, which is fine
        log.debug(`No process found on port ${port}`);
    }
}
