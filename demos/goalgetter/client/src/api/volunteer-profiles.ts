import type { VolunteerProfile, InsertVolunteerProfile } from "@shared/schema";

const BASE_URL = "/api";

export const volunteerProfilesApi = {
  async getByVolunteerId(volunteerId: number): Promise<VolunteerProfile> {
    const response = await fetch(`${BASE_URL}/volunteer-profiles/${volunteerId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch volunteer profile');
    }
    return response.json();
  },

  async create(data: InsertVolunteerProfile): Promise<VolunteerProfile> {
    const response = await fetch(`${BASE_URL}/volunteer-profiles`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error('Failed to create volunteer profile');
    }
    return response.json();
  },

  async update(volunteerId: number, data: Partial<InsertVolunteerProfile>): Promise<VolunteerProfile> {
    const response = await fetch(`${BASE_URL}/volunteer-profiles/${volunteerId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error('Failed to update volunteer profile');
    }
    return response.json();
  }
};