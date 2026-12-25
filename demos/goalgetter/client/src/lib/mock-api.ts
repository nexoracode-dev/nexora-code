import axios from "axios";

const STORAGE_KEY = "goalgetter_demo_state";

const DEMO_VOLUNTEER = { id: 1, username: "demo_volunteer", password: "demo123", role: "volunteer", name: "أحمد المتطوع", email: "volunteer@demo.com", university: "جامعة الملك سعود", created_at: "2025-01-01T00:00:00Z" };
const DEMO_ORG = { id: 2, username: "demo_org", password: "demo123", role: "organization", name: "جمعية البر الخيرية", email: "org@demo.com", university: null, created_at: "2025-01-01T00:00:00Z" };
const DEMO_ADMIN = { id: 3, username: "demo_admin", password: "demo123", role: "admin", name: "مدير النظام", email: "admin@demo.com", university: null, created_at: "2025-01-01T00:00:00Z" };

const SEED_OPPORTUNITIES = [
  { id: 1, title: "برنامج تطوع في مستشفى الملك فهد", description: "مساعدة المرضى", organization: "وزارة الصحة", organization_id: 1, category: "healthcare", location: "الرياض", start_date: "2025-03-01", end_date: "2025-06-30", required_hours: 20, max_volunteers: 15, skills_required: ["التواصل"], benefits: ["شهادة"], contact_email: "vol@moh.gov.sa", contact_phone: "0112345678", is_active: 1, created_at: "2025-01-15T00:00:00Z", participation_type: "individual", gender_requirement: "both", education_level: "any", attendance_mode: "in_person", is_hajj_umrah_service: 0, is_urgent: 0, supports_disability: 1, requires_interview: 0, employee_benefits: null, organization_support: null, required_specialty: "any", min_age: 18, max_age: 60 },
];

const SEED_APPLICATIONS = [
  { id: 1, volunteer_id: 1, opportunity_id: 1, status: "accepted", applied_at: "2025-01-20T10:00:00Z" },
];

function getState() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) return JSON.parse(stored);
  const initial = { user: null, applications: [...SEED_APPLICATIONS], opportunities: [...SEED_OPPORTUNITIES] };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
  return initial;
}

function setState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

const originalFetch = window.fetch;
window.fetch = async function(url, options) {
  const urlStr = typeof url === "string" ? url : url.toString();
  const method = (options && options.method ? options.method : "GET").toUpperCase();
  const body = options && options.body ? JSON.parse(options.body) : {};

  if (urlStr.includes("/api/opportunities") && !urlStr.match(/\/opportunities\/\d+/)) {
    if (method === "GET") {
      const state = getState();
      return new Response(JSON.stringify(state.opportunities), { status: 200, headers: { "Content-Type": "application/json" } });
    }
  }

  const oppMatch = urlStr.match(/\/api\/opportunities\/(\d+)/);
  if (oppMatch) {
    const id = parseInt(oppMatch[1]);
    const state = getState();
    const opp = state.opportunities.find(function(o) { return o.id === id; });
    if (opp) return new Response(JSON.stringify(opp), { status: 200, headers: { "Content-Type": "application/json" } });
    return new Response(JSON.stringify({ error: "Not found" }), { status: 404 });
  }

  if (urlStr.includes("/api/applications")) {
    if (method === "GET") {
      const state = getState();
      return new Response(JSON.stringify(state.applications), { status: 200, headers: { "Content-Type": "application/json" } });
    }
    if (method === "POST") {
      const state = getState();
      const exists = state.applications.find(function(a) { return a.volunteer_id === body.volunteer_id && a.opportunity_id === body.opportunity_id; });
      if (exists) return new Response(JSON.stringify({ error: "Already applied" }), { status: 400 });
      const newApp = { id: state.applications.length + 1, volunteer_id: body.volunteer_id, opportunity_id: body.opportunity_id, status: "pending", applied_at: new Date().toISOString() };
      state.applications.push(newApp);
      setState(state);
      return new Response(JSON.stringify(newApp), { status: 201, headers: { "Content-Type": "application/json" } });
    }
  }

  if (urlStr.includes("/api/user")) {
    const stored = localStorage.getItem("demo_user");
    if (stored) return new Response(stored, { status: 200, headers: { "Content-Type": "application/json" } });
    return new Response(JSON.stringify(null), { status: 200, headers: { "Content-Type": "application/json" } });
  }

  if (urlStr.includes("/api/login") && method === "POST") {
    let user = null;
    if (body.username === "demo_volunteer" && body.password === "demo123") user = DEMO_VOLUNTEER;
    else if (body.username === "demo_org" && body.password === "demo123") user = DEMO_ORG;
    else if (body.username === "demo_admin" && body.password === "demo123") user = DEMO_ADMIN;
    if (user) {
      localStorage.setItem("demo_user", JSON.stringify(user));
      return new Response(JSON.stringify(user), { status: 200, headers: { "Content-Type": "application/json" } });
    }
    return new Response(JSON.stringify({ error: "Invalid credentials" }), { status: 401 });
  }

  if (urlStr.includes("/api/logout")) {
    localStorage.removeItem("demo_user");
    return new Response(JSON.stringify({ success: true }), { status: 200, headers: { "Content-Type": "application/json" } });
  }

  if (urlStr.includes("/api/volunteers") && method === "GET") {
    return new Response(JSON.stringify([{ id: 1, user_id: 1, major: "علوم حاسب", year: 3, phone: "0501234567" }]), { status: 200, headers: { "Content-Type": "application/json" } });
  }

  if (urlStr.includes("/api/hourlogs") && method === "GET") {
    return new Response(JSON.stringify([{ id: 1, volunteer_id: 1, opportunity_id: 1, hours: 5, date: "2025-01-20", status: "approved", description: "تطوع في المستشفى", created_at: "2025-01-20T10:00:00Z" }]), { status: 200, headers: { "Content-Type": "application/json" } });
  }

  if (urlStr.includes("/api/certificates") && method === "GET") {
    return new Response(JSON.stringify([{ id: 1, volunteer_id: 1, opportunity_id: 1, title: "شهادة تطوع متميزة", issued_at: "2025-02-01T00:00:00Z" }]), { status: 200, headers: { "Content-Type": "application/json" } });
  }

  if (urlStr.includes("/api/achievements") && method === "GET") {
    return new Response(JSON.stringify([{ id: 1, name: "متطوع نشط", description: "أكمل 10 ساعات تطوع", type: "hours_milestone", criteria: "10 hours", icon: "star", color: "gold", points: 100, is_active: 1, created_at: "2025-01-01T00:00:00Z" }]), { status: 200, headers: { "Content-Type": "application/json" } });
  }

  if (urlStr.includes("/api/student-achievements") && method === "GET") {
    return new Response(JSON.stringify([{ id: 1, volunteer_id: 1, achievement_id: 1, earned_at: "2025-01-20T00:00:00Z", progress: 100 }]), { status: 200, headers: { "Content-Type": "application/json" } });
  }

  if (urlStr.includes("/api/student-goals") && method === "GET") {
    return new Response(JSON.stringify([{ id: 1, volunteer_id: 1, title: "إكمال 50 ساعة تطوع", description: "هدف سنوي", target_value: 50, current_value: 15, unit: "ساعات", target_date: "2025-12-31", status: "active", created_at: "2025-01-01T00:00:00Z", updated_at: "2025-01-01T00:00:00Z" }]), { status: 200, headers: { "Content-Type": "application/json" } });
  }

  if (urlStr.includes("/api/activity-timeline") && method === "GET") {
    return new Response(JSON.stringify([{ id: 1, volunteer_id: 1, type: "application_submitted", title: "تقديم على فرصة", description: "تم التقديم على فرصة تطوع", metadata: null, related_id: 1, related_table: "applications", created_at: "2025-01-20T10:00:00Z" }]), { status: 200, headers: { "Content-Type": "application/json" } });
  }

  if (urlStr.includes("/api/organizations") && method === "GET") {
    return new Response(JSON.stringify([{ id: 1, name_ar: "وزارة الصحة", name_en: "Ministry of Health", logo: null, sector: "healthcare", website: null, contact_email: "info@moh.gov.sa", contact_phone: "0112345678", is_active: 1, created_at: "2025-01-01T00:00:00Z" }]), { status: 200, headers: { "Content-Type": "application/json" } });
  }

  return originalFetch(url, options);
};

axios.defaults.adapter = async function(config) {
  const url = config.url || "";
  const method = (config.method || "get").toLowerCase();
  const fullUrl = url.startsWith("http") ? url : (config.baseURL || "") + url;
  const fetchOptions = { method: method.toUpperCase(), headers: config.headers || {}, body: config.data ? JSON.stringify(config.data) : undefined };
  const response = await window.fetch(fullUrl, fetchOptions);
  const data = await response.json();
  return { data, status: response.status, statusText: response.statusText, headers: response.headers, config };
};

export function getDemoUser() { const stored = localStorage.getItem("demo_user"); if (stored) return JSON.parse(stored); return null; }
export function setDemoUser(user) { localStorage.setItem("demo_user", JSON.stringify(user)); }
export function clearDemoUser() { localStorage.removeItem("demo_user"); }
export function resetDemoData() { localStorage.removeItem(STORAGE_KEY); localStorage.removeItem("demo_user"); window.location.reload(); }
