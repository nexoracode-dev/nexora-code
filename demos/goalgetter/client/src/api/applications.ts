import { apiClient } from './client';
import type { Application, InsertApplication, ApplicationStatus } from '@shared/schema';

// SECURITY FIX: Removed admin-only functions from client API
export const applicationsApi = {
  // Students can view their own applications (server enforces scoping)
  getAll: (): Promise<Application[]> =>
    apiClient.get('/applications').then(res => res.data),
  
  // Students can create applications for themselves
  create: (application: InsertApplication): Promise<Application> =>
    apiClient.post('/applications', application).then(res => res.data),
  
  // ADMIN ONLY function removed from client API:
  // - updateStatus() - Only admins can approve/reject applications
};
