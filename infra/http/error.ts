import { log } from '@/infra/logger';
import { HTTPError } from './types';

export function catchError<T>(error: T): HTTPError {
    log.error(`Error during request. Error: ${error}`);
    return { error };
}
