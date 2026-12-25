import type { Achievement, StudentAchievement, InsertStudentAchievement } from "@shared/schema";

const BASE_URL = "/api";

// Achievement API functions
export const achievementsApi = {
  async getAll(): Promise<Achievement[]> {
    const response = await fetch(`${BASE_URL}/achievements`);
    if (!response.ok) {
      throw new Error('Failed to fetch achievements');
    }
    return response.json();
  },

  async getById(id: number): Promise<Achievement> {
    const response = await fetch(`${BASE_URL}/achievements/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch achievement');
    }
    return response.json();
  }
};

// Student Achievement API functions
export const studentAchievementsApi = {
  async getAll(): Promise<StudentAchievement[]> {
    const response = await fetch(`${BASE_URL}/student-achievements`);
    if (!response.ok) {
      throw new Error('Failed to fetch student achievements');
    }
    return response.json();
  },

  async getByVolunteerId(volunteerId: number): Promise<StudentAchievement[]> {
    const response = await fetch(`${BASE_URL}/student-achievements?volunteerId=${volunteerId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch student achievements');
    }
    return response.json();
  },

  async create(data: InsertStudentAchievement): Promise<StudentAchievement> {
    const response = await fetch(`${BASE_URL}/student-achievements`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error('Failed to create student achievement');
    }
    return response.json();
  }
};