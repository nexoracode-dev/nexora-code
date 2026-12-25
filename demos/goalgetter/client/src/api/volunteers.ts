import { apiClient } from "./client";
import type { Volunteer, InsertVolunteer } from "@shared/schema";

export const volunteersApi = {
  // ✅ الطلاب: يقدروا يجيبوا ملفهم الشخصي فقط
  getById: (id: number): Promise<Volunteer> =>
    apiClient.get(`/volunteers/${id}`).then((res) => res.data),

  // ✅ الطلاب: يقدروا يعدلوا ملفهم الشخصي (السيرفر يتأكد من الملكية)
  update: (
    id: number,
    volunteer: Partial<InsertVolunteer>
  ): Promise<Volunteer> =>
    apiClient.put(`/volunteers/${id}`, volunteer).then((res) => res.data),

  // 🚨 ADMIN ONLY: جلب كل المتطوعين
  getAll: (): Promise<Volunteer[]> =>
    apiClient.get("/volunteers").then((res) => res.data),

  // 🚨 ADMIN ONLY: إنشاء متطوع جديد
  create: (volunteer: InsertVolunteer): Promise<Volunteer> =>
    apiClient.post("/volunteers", volunteer).then((res) => res.data),

  // 🚨 ADMIN ONLY: حذف متطوع
  delete: (id: number): Promise<void> =>
    apiClient.delete(`/volunteers/${id}`).then((res) => res.data),
};
