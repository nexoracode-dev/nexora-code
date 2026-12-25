import { apiClient } from './client';
import type { User, InsertUser } from '@shared/schema';

export const usersApi = {
  create: (user: InsertUser): Promise<User> =>
    apiClient.post('/users', user).then(res => res.data),
  
  getById: (id: number): Promise<User> =>
    apiClient.get(`/users/${id}`).then(res => res.data),
};
