import type { ActivityTimeline, InsertActivityTimeline } from "@shared/schema";

const BASE_URL = "/api";

export const activityTimelineApi = {
  async getAll(): Promise<ActivityTimeline[]> {
    const response = await fetch(`${BASE_URL}/activity-timeline`);
    if (!response.ok) {
      throw new Error('Failed to fetch activity timeline');
    }
    return response.json();
  },

  async getByVolunteerId(volunteerId: number): Promise<ActivityTimeline[]> {
    const response = await fetch(`${BASE_URL}/activity-timeline?volunteerId=${volunteerId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch activity timeline');
    }
    return response.json();
  },

  async create(data: InsertActivityTimeline): Promise<ActivityTimeline> {
    const response = await fetch(`${BASE_URL}/activity-timeline`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error('Failed to create activity');
    }
    return response.json();
  }
};