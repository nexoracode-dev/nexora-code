import { apiClient } from './client';
import type { Opportunity, InsertOpportunityApi } from '@shared/schema';

// SECURITY FIX: Removed admin-only functions from client API
export const opportunitiesApi = {
  // Public read access - students can view all opportunities
  getAll: (): Promise<Opportunity[]> =>
    apiClient.get('/opportunities').then(res => res.data),
  
  getById: (id: number): Promise<Opportunity> =>
    apiClient.get(`/opportunities/${id}`).then(res => res.data),
  
  // ADMIN ONLY functions removed from client API:
  // - create() - Only admins can create opportunities
  // - update() - Only admins can update opportunities  
  // - delete() - Only admins can delete opportunities
};
