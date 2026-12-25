import { apiClient } from './client';
import type { Certificate, InsertCertificate } from '@shared/schema';

// SECURITY FIX: Removed admin-only functions from client API
export const certificatesApi = {
  // Students can view their own certificates (server enforces scoping)
  getAll: (): Promise<Certificate[]> =>
    apiClient.get('/certificates').then(res => res.data),
  
  // ADMIN ONLY function removed from client API:
  // - create() - Only admins can issue certificates
};
