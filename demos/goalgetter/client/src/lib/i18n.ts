import { createContext } from "react";

export interface Language {
  code: string;
  name: string;
  dir: "ltr" | "rtl";
}

export const languages: Language[] = [
  { code: "en", name: "English", dir: "ltr" },
  { code: "ar", name: "العربية", dir: "rtl" },
];

export const translations = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.dashboard": "Dashboard",
    "nav.opportunities": "Opportunities",
    "nav.volunteers": "Volunteers",
    "nav.applications": "Applications",
    "nav.hours": "Hour Logs",
    "nav.certificates": "Certificates",
    "nav.analytics": "Analytics",
    "header.tagline": "National Volunteer Platform",
    "header.welcome": "Welcome",

    // Actions
    "actions.save": "Save",
    "actions.cancel": "Cancel",
    "actions.delete": "Delete",
    "actions.edit": "Edit",
    "actions.create": "Create",
    "actions.apply": "Apply",
    "actions.view": "View",
    "actions.back": "Back",
    "actions.reset": "Reset",
    "actions.clearDates": "Clear dates",

    // Form fields
    "form.title": "Title",
    "form.description": "Description",
    "form.organization": "Organization",
    "form.startDate": "Start Date",
    "form.endDate": "End Date",
    "form.name": "Name",
    "form.email": "Email",
    "form.university": "University",
    "form.major": "Major",
    "form.year": "Year",
    "form.phone": "Phone",
    "form.hours": "Hours",
    "form.date": "Date",
    "form.role": "Role",
    // ✅ added
    "form.userId": "User ID",
    "form.loading": "Adding...",

    // Messages (✅ added)
    "messages.successTitle": "Success",
    "messages.successDesc": "Volunteer has been created successfully.",
    "messages.errorTitle": "Error",
    "messages.errorDesc": "Failed to complete the operation. Please try again.",

    // Table
    "table.noData": "No data available",
    "table.search": "Search...",
    "table.status": "Status",

    // Status
    "status.pending": "Pending",
    "status.accepted": "Accepted",
    "status.rejected": "Rejected",
    "status.active": "Active",
    "status.ended": "Ended",

    // Roles
    "roles.volunteer": "Volunteer",
    "roles.admin": "Admin",

    // Auth
    "auth.login": "Login",
    "auth.logout": "Logout",
    "auth.register": "Register",
    "auth.username": "Username",
    "auth.password": "Password",
    "auth.welcome": "Welcome back! Please sign in to your account.",
    "auth.createAccount": "Create your account to get started.",
    "auth.switchToLogin": "Already have an account? Sign in",
    "auth.switchToRegister": "Don't have an account? Register",
    "auth.backToAccountType": "Back to Account Type",
    "auth.loginAsStudent": "Login as Student",
    "auth.loginAsAdmin": "Login as Admin",
    "auth.createNewAccount": "Create Account",
    "auth.alreadyHaveAccount": "Already have an account?",
    "auth.signIn": "Sign in",
    "auth.dontHaveAccount": "Don't have an account?",
    "auth.adminAccessRequired": "Admin access required",
    "auth.accessDenied": "Access denied",

    // Dashboard
    "dashboard.title": "Dashboard",
    "dashboard.subtitle": "Overview of your volunteer management system",
    "dashboard.totalVolunteers": "Total Volunteers",
    "dashboard.activeOpportunities": "Active Opportunities",
    "dashboard.applications": "Applications",
    "dashboard.volunteerHours": "Volunteer Hours",
    "dashboard.recentApplications": "Recent Applications",
    "dashboard.recentHourLogs": "Recent Hour Logs",
    "dashboard.viewAnalytics": "View Analytics",
    "dashboard.totalHours": "Total Hours",
    "dashboard.certificates": "Certificates",
    "dashboard.pendingApplications": "Pending Applications",
    "dashboard.awaitingReview": "Awaiting review",
    "dashboard.registeredUsers": "Registered users",
    "dashboard.currentlyAvailable": "Currently available",
    "dashboard.totalCommunityHours": "Total Community Hours",
    "dashboard.allTime": "All time",
    "dashboard.approvalRate": "Approval Rate",
    "dashboard.applicationSuccess": "Application success",
    "dashboard.avgResponseTime": "Avg Response Time",
    "dashboard.applicationProcessing": "Application processing",
    "dashboard.vsLastMonth": "vs last month",
    "dashboard.thisSemester": "This semester",
    "dashboard.achievementUnlocked": "Achievement unlocked",
    "dashboard.totalApplications": "Total applications",
    "dashboard.currentlyParticipating": "Currently participating",
    "dashboard.completionRate": "Completion Rate",
    "dashboard.successRate": "Success rate",
    "dashboard.communityRanking": "Community Ranking",
    "dashboard.amongVolunteers": "Among volunteers",
    "dashboard.volunteerId": "Volunteer ID",
    "dashboard.hoursLogged": "hours logged",
    "dashboard.noRecentApplications": "No recent applications",
    "dashboard.noRecentHourLogs": "No recent hour logs",
    "dashboard.viewAllApplications": "View All Applications",
    "dashboard.viewAllHourLogs": "View All Hour Logs",

    // Opportunities
    "opportunities.title": "Volunteer Opportunities",
    "opportunities.subtitle":
      "Manage and browse available volunteer opportunities",
    "opportunities.create": "Create Opportunity",
    "opportunities.createNew": "Create New Opportunity",
    "opportunities.createSubtitle":
      "Add a new volunteer opportunity for community members",

    // Applications
    "applications.title": "Applications",
    "applications.subtitle": "Manage volunteer applications and their status",
    "applications.accept": "Accept",
    "applications.reject": "Reject",
    "applications.processed": "Processed",
    "applications.applied": "Applied",
    "applications.applicationDate": "Application Date",
    "applications.applicationId": "Application ID",
    "applications.opportunityId": "Opportunity ID",
    "applications.applicationDateRange": "Application Date Range",

    // Hours
    "hours.title": "Volunteer Hours",
    "hours.subtitle": "Track and manage volunteer service hours",
    "hours.log": "Log Hours",
    "hours.totalThisMonth": "Total Hours This Month",
    "hours.activeVolunteers": "Active Volunteers",
    "hours.averagePerVolunteer": "Average per Volunteer",
    "hours.recentLogs": "Recent Hour Logs",
    "hours.approve": "Approve",
    "hours.logDate": "Log Date",
    "hours.logId": "Log ID",
    "hours.saveHours": "Save Hours",

    // Certificates
    "certificates.title": "Certificates",
    "certificates.subtitle": "Manage and issue volunteer certificates",
    "certificates.issue": "Issue Certificate",
    "certificates.selectVolunteer": "Select Volunteer",
    "certificates.volunteer": "Volunteer",
    "certificates.certificateTitle": "Certificate Title",
    "certificates.download": "Download",

    // Analytics
    "analytics.title": "Analytics & Reporting",
    "analytics.subtitle":
      "Comprehensive analytics dashboard for volunteer management",
    "analytics.insights":
      "Insights and trends for your volunteer management system",
    "analytics.totalApplications": "Total Applications",
    "analytics.acceptanceRate": "Acceptance Rate",
    "analytics.activeVolunteers": "Active Volunteers",
    "analytics.last30Days": "Last 30 days",
    "analytics.totalVolunteers": "Total Volunteers",
    "analytics.opportunities": "Opportunities",
    "analytics.certificatesIssued": "Certificates Issued",
    "analytics.totalHours": "Total Hours",
    "analytics.allTime": "All time",
    "analytics.overview": "Overview",
    "analytics.volunteers": "Volunteers",
    "analytics.hours": "Hours",
    "analytics.exportData": "Export Data",
    "analytics.volunteerGrowth": "Volunteer Growth",
    "analytics.hourTrends": "Hour Trends",
    "analytics.opportunityMetrics": "Opportunity Metrics",
    "analytics.certificateTrends": "Certificate Trends",

    // Homepage
    "homepage.title": "Welcome to VolunteerLink",
    "homepage.subtitle": "Your comprehensive volunteer management platform",
    "homepage.students": "Students",
    "homepage.administrators": "Administrators",
    "homepage.studentsDescription":
      "Access volunteer opportunities and track your impact",
    "homepage.administratorsDescription":
      "Manage volunteers and coordinate community initiatives",

    // Student Section
    "student.availableOpportunities": "Available Volunteer Opportunities",
    "student.availableOpportunitiesDesc":
      "Discover meaningful volunteer opportunities that match your interests and schedule",
    "student.trackHours": "Track Volunteer Hours",
    "student.trackHoursDesc":
      "Log and monitor your volunteer service hours with detailed tracking",
    "student.certificates": "My Certificates",
    "student.certificatesDesc":
      "View and download your volunteer achievement certificates",
    "student.uploadFiles": "Upload Documents",
    "student.uploadFilesDesc":
      "Submit required documents and supporting materials",

    // Administrator Section
    "admin.manageVolunteers": "Manage Volunteers",
    "admin.manageVolunteersDesc":
      "Oversee volunteer profiles, activities, and performance metrics",
    "admin.reviewApplications": "Review Applications",
    "admin.reviewApplicationsDesc":
      "Process and approve volunteer opportunity applications",
    "admin.documentHours": "Document & Approve Hours",
    "admin.documentHoursDesc":
      "Verify and approve volunteer service hour submissions",
    "admin.createOpportunities": "Create New Opportunities",
    "admin.createOpportunitiesDesc":
      "Design and publish new volunteer opportunities for the community",

    // Common
    "common.loading": "Loading...",
    "common.error": "Error",
    "common.success": "Success",
    "common.viewAll": "View all",
    "common.viewDetails": "View Details",
    "common.adminOnlyNotice":
      "Administrator features are only available to admin users.",
    "common.copyright": "© 2025 VolunteerLink. All rights reserved.",

    // Footer
    "footer.description":
      "Connecting volunteers with meaningful opportunities to make a difference in their communities.",
    "footer.quickLinks": "Quick Links",
    "footer.contact": "Contact",
    "footer.resources": "Resources",
    "footer.helpCenter": "Help Center",
    "footer.privacyPolicy": "Privacy Policy",
    "footer.termsOfService": "Terms of Service",
    "footer.accessibility": "Accessibility",
    "footer.universityName": "Arab Open University",

    // Filters and Sorting
    "filters.status": "Status",
    "filters.upcoming": "Upcoming",
    "filters.active": "Active",
    "filters.ended": "Ended",
    "filters.organization": "Organization",
    "filters.hasOrganization": "Has Organization",
    "filters.noOrganization": "No Organization",
    "filters.startingSoon": "Starting Soon",
    "filters.thisWeek": "This Week",
    "filters.thisMonth": "This Month",
    "filters.volunteer": "Volunteer",
    "filters.issued": "Issued",
    "filters.logged": "Logged",
    "filters.today": "Today",
    "filters.certificateType": "Certificate Type",
    "filters.achievement": "Achievement/Award",
    "filters.completion": "Completion/Program",
    "filters.participation": "Participation/Volunteer",
    "filters.hoursRange": "Hours Range",
    "filters.short": "Short (≤2h)",
    "filters.medium": "Medium (2-6h)",
    "filters.long": "Long (>6h)",
    "filters.profileCompletion": "Profile Completion",
    "filters.completeProfile": "Complete Profile",
    "filters.incompleteProfile": "Incomplete Profile",
    "filters.all": "All",
    "filters.filters": "Filters",
    "filters.startDateRange": "Start Date Range",
    "filters.selectDateRange": "Select date range",

    // Sorting
    "sort.title": "Title",
    "sort.organization": "Organization",
    "sort.startDate": "Start Date",
    "sort.endDate": "End Date",
    "sort.issueDate": "Issue Date",
    "sort.volunteerId": "Volunteer ID",
    "sort.certificateId": "Certificate ID",
    "sort.date": "Date",
    "sort.hours": "Hours",
    "sort.logId": "Log ID",
    "sort.userId": "User ID",
    "sort.major": "Major",
    "sort.phone": "Phone",
    "sort.academicYear": "Academic Year",
    "sort.sortBy": "Sort by...",

    // Generic Terms
    "generic.application": "Application",
    "generic.log": "Log",
    "generic.opportunity": "Opportunity",
    "generic.id": "#",
    "generic.na": "N/A",
    "generic.rank": "Rank",

    // Units
    "units.daysShort": "d",
    "units.thousand": "k",

    // Volunteers Page
    "volunteers.title": "Volunteers",
    "volunteers.subtitle": "Manage volunteer profiles and information",
    "volunteers.addVolunteer": "Add Volunteer",
    "volunteers.viewProfile": "View Profile",
    "volunteers.editProfile": "Edit Profile",

    // Notifications
    "notifications.applicationStatusUpdated":
      "Application status updated successfully!",
  },

  ar: {
    // Navigation
    "nav.home": "الرئيسية",
    "nav.dashboard": "لوحة التحكم",
    "nav.opportunities": "الفرص التطوعية",
    "nav.volunteers": "المتطوعون",
    "nav.applications": "الطلبات",
    "nav.hours": "ساعات التطوع",
    "nav.certificates": "الشهادات",
    "nav.analytics": "التحليلات",
    "header.tagline": "المنصة الوطنية للعمل التطوعي",
    "header.welcome": "مرحباً",

    // Actions
    "actions.save": "حفظ",
    "actions.cancel": "إلغاء",
    "actions.delete": "حذف",
    "actions.edit": "تعديل",
    "actions.create": "إنشاء",
    "actions.apply": "تقديم طلب",
    "actions.view": "عرض",
    "actions.back": "رجوع",
    "actions.reset": "إعادة تعيين",
    "actions.clearDates": "مسح التواريخ",

    // Form fields
    "form.title": "العنوان",
    "form.description": "الوصف",
    "form.organization": "المنظمة",
    "form.startDate": "تاريخ البداية",
    "form.endDate": "تاريخ النهاية",
    "form.name": "الاسم",
    "form.email": "البريد الإلكتروني",
    "form.university": "الجامعة",
    "form.major": "التخصص",
    "form.year": "السنة",
    "form.phone": "رقم الهاتف",
    "form.hours": "الساعات",
    "form.date": "التاريخ",
    "form.role": "الدور",
    // ✅ added
    "form.userId": "رقم المستخدم",
    "form.loading": "جاري الإضافة...",

    // Messages (✅ added)
    "messages.successTitle": "تم بنجاح",
    "messages.successDesc": "تم إنشاء المتطوع بنجاح.",
    "messages.errorTitle": "حدث خطأ",
    "messages.errorDesc": "تعذر إتمام العملية، يرجى المحاولة مرة أخرى.",

    // Table
    "table.noData": "لا توجد بيانات متاحة",
    "table.search": "البحث...",
    "table.status": "الحالة",

    // Status
    "status.pending": "قيد الانتظار",
    "status.accepted": "مقبول",
    "status.rejected": "مرفوض",
    "status.active": "نشط",
    "status.ended": "منتهي",

    // Roles
    "roles.volunteer": "متطوع",
    "roles.admin": "مدير",

    // Auth
    "auth.login": "تسجيل الدخول",
    "auth.logout": "تسجيل الخروج",
    "auth.register": "إنشاء حساب",
    "auth.username": "اسم المستخدم",
    "auth.password": "كلمة المرور",
    "auth.welcome": "مرحباً بك! يرجى تسجيل الدخول إلى حسابك.",
    "auth.createAccount": "إنشاء حسابك للبدء.",
    "auth.switchToLogin": "لديك حساب بالفعل؟ سجل الدخول",
    "auth.switchToRegister": "ليس لديك حساب؟ سجل الآن",
    "auth.backToAccountType": "العودة لاختيار نوع الحساب",
    "auth.loginAsStudent": "تسجيل الدخول كطالب",
    "auth.loginAsAdmin": "تسجيل الدخول للإدارة",
    "auth.createNewAccount": "إنشاء حساب",
    "auth.alreadyHaveAccount": "لديك حساب بالفعل؟",
    "auth.signIn": "سجل الدخول",
    "auth.dontHaveAccount": "ليس لديك حساب؟",
    "auth.adminAccessRequired": "يتطلب صلاحية مدير",
    "auth.accessDenied": "تم رفض الوصول",

    // Dashboard
    "dashboard.title": "لوحة التحكم",
    "dashboard.subtitle": "نظرة عامة على نظام إدارة التطوع",
    "dashboard.totalVolunteers": "إجمالي المتطوعين",
    "dashboard.activeOpportunities": "الفرص النشطة",
    "dashboard.applications": "الطلبات",
    "dashboard.volunteerHours": "ساعات التطوع",
    "dashboard.recentApplications": "الطلبات الأخيرة",
    "dashboard.recentHourLogs": "سجلات الساعات الأخيرة",
    "dashboard.viewAnalytics": "عرض التحليلات",
    "dashboard.totalHours": "إجمالي الساعات",
    "dashboard.certificates": "الشهادات",
    "dashboard.pendingApplications": "الطلبات المعلقة",
    "dashboard.awaitingReview": "في انتظار المراجعة",
    "dashboard.registeredUsers": "المستخدمون المسجلون",
    "dashboard.currentlyAvailable": "متاحة حالياً",
    "dashboard.totalCommunityHours": "إجمالي ساعات المجتمع",
    "dashboard.allTime": "كل الأوقات",
    "dashboard.approvalRate": "معدل الموافقة",
    "dashboard.applicationSuccess": "نجاح الطلبات",
    "dashboard.avgResponseTime": "متوسط وقت الاستجابة",
    "dashboard.applicationProcessing": "معالجة الطلبات",
    "dashboard.vsLastMonth": "مقارنة بالشهر الماضي",
    "dashboard.thisSemester": "هذا الفصل",
    "dashboard.achievementUnlocked": "تم فتح الإنجاز",
    "dashboard.totalApplications": "إجمالي الطلبات",
    "dashboard.currentlyParticipating": "يشارك حالياً",
    "dashboard.completionRate": "معدل الإنجاز",
    "dashboard.successRate": "معدل النجاح",
    "dashboard.communityRanking": "ترتيب المجتمع",
    "dashboard.amongVolunteers": "بين المتطوعين",
    "dashboard.volunteerId": "رقم المتطوع",
    "dashboard.hoursLogged": "ساعة مسجلة",
    "dashboard.noRecentApplications": "لا توجد طلبات حديثة",
    "dashboard.noRecentHourLogs": "لا توجد سجلات ساعات حديثة",
    "dashboard.viewAllApplications": "عرض جميع الطلبات",
    "dashboard.viewAllHourLogs": "عرض جميع سجلات الساعات",

    // Opportunities
    "opportunities.title": "الفرص التطوعية",
    "opportunities.subtitle": "إدارة وتصفح الفرص التطوعية المتاحة",
    "opportunities.create": "إنشاء فرصة",
    "opportunities.createNew": "إنشاء فرصة جديدة",
    "opportunities.createSubtitle": "إضافة فرصة تطوعية جديدة لأعضاء المجتمع",

    // Applications
    "applications.title": "الطلبات",
    "applications.subtitle": "إدارة طلبات التطوع وحالتها",
    "applications.accept": "قبول",
    "applications.reject": "رفض",
    "applications.processed": "تم المعالجة",
    "applications.applied": "مُقدم",
    "applications.applicationDate": "تاريخ الطلب",
    "applications.applicationId": "رقم الطلب",
    "applications.opportunityId": "رقم الفرصة",
    "applications.applicationDateRange": "نطاق تاريخ الطلب",

    // Hours
    "hours.title": "ساعات التطوع",
    "hours.subtitle": "تتبع وإدارة ساعات الخدمة التطوعية",
    "hours.log": "تسجيل ساعات",
    "hours.totalThisMonth": "إجمالي الساعات هذا الشهر",
    "hours.activeVolunteers": "المتطوعون النشطون",
    "hours.averagePerVolunteer": "المتوسط لكل متطوع",
    "hours.recentLogs": "سجلات الساعات الأخيرة",
    "hours.approve": "موافقة",
    "hours.logDate": "تاريخ السجل",
    "hours.logId": "رقم السجل",
    "hours.saveHours": "حفظ الساعات",

    // Certificates
    "certificates.title": "الشهادات",
    "certificates.subtitle": "إدارة وإصدار شهادات التطوع",
    "certificates.issue": "إصدار شهادة",
    "certificates.selectVolunteer": "اختر متطوع",
    "certificates.volunteer": "المتطوع",
    "certificates.certificateTitle": "عنوان الشهادة",
    "certificates.download": "تحميل",

    // Analytics
    "analytics.title": "التحليلات والتقارير",
    "analytics.subtitle": "لوحة تحليلات شاملة لإدارة التطوع",
    "analytics.insights": "رؤى واتجاهات لنظام إدارة التطوع الخاص بك",
    "analytics.totalApplications": "إجمالي الطلبات",
    "analytics.acceptanceRate": "معدل القبول",
    "analytics.activeVolunteers": "المتطوعون النشطون",
    "analytics.last30Days": "آخر 30 يوم",
    "analytics.totalVolunteers": "إجمالي المتطوعين",
    "analytics.opportunities": "الفرص",
    "analytics.certificatesIssued": "الشهادات الصادرة",
    "analytics.totalHours": "إجمالي الساعات",
    "analytics.allTime": "كل الأوقات",
    "analytics.overview": "نظرة عامة",
    "analytics.volunteers": "المتطوعون",
    "analytics.hours": "الساعات",
    "analytics.exportData": "تصدير البيانات",
    "analytics.volunteerGrowth": "نمو المتطوعين",
    "analytics.hourTrends": "اتجاهات الساعات",
    "analytics.opportunityMetrics": "مقاييس الفرص",
    "analytics.certificateTrends": "اتجاهات الشهادات",

    // Homepage
    "homepage.title": "مرحباً بك في VolunteerLink",
    "homepage.subtitle": "منصتك الشاملة لإدارة التطوع",
    "homepage.students": "الطلاب",
    "homepage.administrators": "المسؤولون",
    "homepage.studentsDescription": "اكتشف الفرص التطوعية وتتبع أثرك",
    "homepage.administratorsDescription":
      "إدارة المتطوعين وتنسيق المبادرات المجتمعية",

    // Student Section
    "student.availableOpportunities": "الفرص التطوعية المتاحة",
    "student.availableOpportunitiesDesc":
      "اكتشف فرص تطوعية مهمة تناسب اهتماماتك وجدولك الزمني",
    "student.trackHours": "متابعة الساعات التطوعية",
    "student.trackHoursDesc":
      "سجل وراقب ساعات خدمتك التطوعية مع التتبع التفصيلي",
    "student.certificates": "شهاداتي",
    "student.certificatesDesc": "اعرض وحمّل شهادات إنجازك التطوعي",
    "student.uploadFiles": "رفع الملفات",
    "student.uploadFilesDesc": "ارفع المستندات المطلوبة والمواد الداعمة",

    // Administrator Section
    "admin.manageVolunteers": "إدارة المتطوعين",
    "admin.manageVolunteersDesc":
      "أشرف على ملفات المتطوعين وأنشطتهم ومقاييس أدائهم",
    "admin.reviewApplications": "مراجعة الطلبات",
    "admin.reviewApplicationsDesc": "معالجة وموافقة طلبات الفرص التطوعية",
    "admin.documentHours": "توثيق الساعات",
    "admin.documentHoursDesc":
      "تحقق من طلبات ساعات الخدمة التطوعية ووافق عليها",
    "admin.createOpportunities": "إنشاء الفرص الجديدة",
    "admin.createOpportunitiesDesc": "صمم وانشر فرص تطوعية جديدة للمجتمع",

    // Common
    "common.loading": "جاري التحميل...",
    "common.error": "خطأ",
    "common.success": "نجح",
    "common.viewAll": "عرض الكل",
    "common.viewDetails": "عرض التفاصيل",
    "common.adminOnlyNotice": "ميزات المدير متاحة فقط لمستخدمي المدير.",
    "common.copyright": "© 2025 VolunteerLink. جميع الحقوق محفوظة.",

    // Footer
    "footer.description":
      "ربط المتطوعين بالفرص المناسبة لإحداث تأثير إيجابي في مجتمعاتهم.",
    "footer.quickLinks": "روابط سريعة",
    "footer.contact": "الاتصال",
    "footer.resources": "الموارد",
    "footer.helpCenter": "مركز المساعدة",
    "footer.privacyPolicy": "سياسة الخصوصية",
    "footer.termsOfService": "شروط الخدمة",
    "footer.accessibility": "إمكانية الوصول",
    "footer.universityName": "الجامعة العربية المفتوحة",

    // Filters and Sorting
    "filters.status": "الحالة",
    "filters.upcoming": "قادمة",
    "filters.active": "نشطة",
    "filters.ended": "منتهية",
    "filters.organization": "المنظمة",
    "filters.hasOrganization": "لديها منظمة",
    "filters.noOrganization": "لا توجد منظمة",
    "filters.startingSoon": "تبدأ قريباً",
    "filters.thisWeek": "هذا الأسبوع",
    "filters.thisMonth": "هذا الشهر",
    "filters.volunteer": "المتطوع",
    "filters.issued": "مُصدرة",
    "filters.logged": "مُسجلة",
    "filters.today": "اليوم",
    "filters.certificateType": "نوع الشهادة",
    "filters.achievement": "إنجاز/جائزة",
    "filters.completion": "إكمال/برنامج",
    "filters.participation": "مشاركة/تطوع",
    "filters.hoursRange": "نطاق الساعات",
    "filters.short": "قصير (≤2 س)",
    "filters.medium": "متوسط (2-6 س)",
    "filters.long": "طويل (>6 س)",
    "filters.profileCompletion": "اكتمال الملف الشخصي",
    "filters.completeProfile": "ملف شخصي مكتمل",
    "filters.incompleteProfile": "ملف شخصي غير مكتمل",
    "filters.all": "الكل",
    "filters.filters": "فلاتر",
    "filters.startDateRange": "نطاق تاريخ البداية",
    "filters.selectDateRange": "حدد نطاق التاريخ",

    // Sorting
    "sort.title": "العنوان",
    "sort.organization": "المنظمة",
    "sort.startDate": "تاريخ البداية",
    "sort.endDate": "تاريخ النهاية",
    "sort.issueDate": "تاريخ الإصدار",
    "sort.volunteerId": "رقم المتطوع",
    "sort.certificateId": "رقم الشهادة",
    "sort.date": "التاريخ",
    "sort.hours": "الساعات",
    "sort.logId": "رقم السجل",
    "sort.userId": "رقم المستخدم",
    "sort.major": "التخصص",
    "sort.phone": "الهاتف",
    "sort.academicYear": "السنة الأكاديمية",
    "sort.sortBy": "فرز حسب...",

    // Generic Terms
    "generic.application": "طلب",
    "generic.log": "سجل",
    "generic.opportunity": "فرصة",
    "generic.id": "رقم",
    "generic.na": "غير متوفر",
    "generic.rank": "المرتبة",

    // Units
    "units.daysShort": "ي",
    "units.thousand": "ألف",

    // Volunteers Page
    "volunteers.title": "المتطوعون",
    "volunteers.subtitle": "إدارة ملفات المتطوعين ومعلوماتهم",
    "volunteers.addVolunteer": "إضافة متطوع",
    "volunteers.viewProfile": "عرض الملف الشخصي",
    "volunteers.editProfile": "تعديل الملف الشخصي",

    // Notifications
    "notifications.applicationStatusUpdated": "تم تحديث حالة الطلب بنجاح!",
  },
};

export type TranslationKey = keyof typeof translations.en;

export const LanguageContext = createContext<{
  currentLanguage: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}>({
  currentLanguage: languages[0],
  setLanguage: () => {},
  t: () => "",
});
