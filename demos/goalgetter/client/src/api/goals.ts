import type { StudentGoal, InsertStudentGoal } from "@shared/schema";

const BASE_URL = "/api";

export const goalsApi = {
  async getAll(): Promise<StudentGoal[]> {
    const response = await fetch(`${BASE_URL}/student-goals`);
    if (!response.ok) {
      throw new Error('Failed to fetch goals');
    }
    return response.json();
  },

  async getByVolunteerId(volunteerId: number): Promise<StudentGoal[]> {
    const response = await fetch(`${BASE_URL}/student-goals?volunteerId=${volunteerId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch goals');
    }
    return response.json();
  },

  async getById(id: number): Promise<StudentGoal> {
    const response = await fetch(`${BASE_URL}/student-goals/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch goal');
    }
    return response.json();
  },

  async create(data: InsertStudentGoal): Promise<StudentGoal> {
    const response = await fetch(`${BASE_URL}/student-goals`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error('Failed to create goal');
    }
    return response.json();
  },

  async update(id: number, data: Partial<InsertStudentGoal>): Promise<StudentGoal> {
    const response = await fetch(`${BASE_URL}/student-goals/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error('Failed to update goal');
    }
    return response.json();
  },

  async delete(id: number): Promise<void> {
    const response = await fetch(`${BASE_URL}/student-goals/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete goal');
    }
  }
};