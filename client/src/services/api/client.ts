import { HttpClient } from '@/infra/http';

export const URL = window.origin;
export const client = new HttpClient(URL);
