import { apiClient } from './client';
import type { HourLog, InsertHourLog } from '@shared/schema';

// SECURITY FIX: Removed admin-only functions from client API
export const hourLogsApi = {
  // Students can view their own hour logs (server enforces scoping)
  getAll: (): Promise<HourLog[]> =>
    apiClient.get('/hourlogs').then(res => res.data),
  
  // ADMIN ONLY function removed from client API:
  // - create() - Only admins can create hour logs
};
