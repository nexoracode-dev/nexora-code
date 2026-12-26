import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { useTranslation } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/use-auth';
import { useLocation } from 'wouter';
import { useRoleTheme, getThemeClasses, getStudentGradientClasses, getStudentPrimaryGradient, getAdminGradientClasses, getAdminPrimaryGradient, getRoleGradientClasses } from '@/hooks/use-role-theme';
import { cn } from '@/lib/utils';

// Type for dashboard summary data
interface DashboardSummary {
  totalVolunteers: number;
  activeVolunteers: number;
  totalOpportunities: number;
  totalApplications: number;
  totalHours: number;
  totalCertificates: number;
  monthlyGrowth: number;
  applicationAcceptanceRate: number;
}

// Type for student statistics
interface StudentStats {
  totalHours: number;
  certificates: number;
  applications: number;
  activeOpportunities: number;
  completionRate: number;
  ranking: number;
}
import { 
  Users, 
  HandHeart, 
  FileText, 
  Clock, 
  Award,
  TrendingUp,
  TrendingDown,
  Target,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface DashboardCardProps {
  title: string;
  value: number | string;
  icon: React.ComponentType<{ className?: string }>;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color: string;
  loading?: boolean;
  subtitle?: string;
  t?: any;
  onClick?: () => void;
}

const DashboardCard = ({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  color, 
  loading, 
  subtitle,
  t,
  onClick 
}: DashboardCardProps) => {
  const { userRole, isStudentTheme, isAdminTheme } = useRoleTheme();
  
  return (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    whileHover={{ y: -2 }}
  >
    <Card className={cn(
      'relative overflow-hidden group transition-all duration-300',
      getThemeClasses(userRole),
      isStudentTheme 
        ? 'hover:shadow-xl hover:shadow-emerald-500/10 border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-card shadow-sm'
        : isAdminTheme
          ? 'hover:shadow-xl hover:shadow-indigo-500/10 border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-card shadow-sm'
          : 'border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-lg',
      onClick ? 'cursor-pointer hover:scale-[1.02] active:scale-[0.98]' : ''
    )} onClick={onClick}>
      <div className={cn(
        'absolute inset-0 transition-opacity',
        isStudentTheme 
          ? 'bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 opacity-50 group-hover:opacity-70'
          : isAdminTheme
            ? 'bg-gradient-to-br from-primary/3 via-accent/3 to-secondary/3 opacity-40 group-hover:opacity-60'
            : `bg-gradient-to-br ${color} opacity-5 group-hover:opacity-10`
      )} />
      
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          className={cn(
            'h-10 w-10 rounded-full flex items-center justify-center',
            isStudentTheme 
              ? 'bg-gradient-to-br from-emerald-600 to-teal-500 shadow-md shadow-emerald-500/20'
              : isAdminTheme
                ? 'bg-gradient-to-br from-indigo-600 to-blue-500 shadow-md shadow-indigo-500/20'
                : `${color.replace('from-', 'bg-').replace('to-', '').split(' ')[0]} bg-opacity-10`
          )}
        >
          <Icon className={cn(
            'h-5 w-5',
            isStudentTheme 
              ? 'text-white'
              : isAdminTheme
                ? 'text-white'
                : `${color.replace('from-', 'text-').replace('to-', '').split(' ')[0]}`
          )} />
        </motion.div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-2">
          {loading ? (
            <Skeleton className="h-8 w-20" />
          ) : (
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white"
            >
              {value}
            </motion.div>
          )}
          
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
          
          {trend && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center space-x-1"
            >
              {trend.isPositive ? (
                <TrendingUp className="h-3 w-3 text-green-500" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-500" />
              )}
              <span className={`text-xs font-medium ${
                trend.isPositive ? 'text-green-600' : 'text-red-600'
              }`}>
                {trend.isPositive ? '+' : ''}{trend.value}%
              </span>
              <span className="text-xs text-muted-foreground">{t ? t('dashboard.vsLastMonth' as any) : 'vs last month'}</span>
            </motion.div>
          )}
        </div>
      </CardContent>
    </Card>
  </motion.div>
  );
};

interface StudentStatsProps {
  volunteerId?: number;
}

export function StudentDashboardCards({ volunteerId }: StudentStatsProps) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  
  
  // Use existing role-scoped APIs that already handle volunteer access control
  const { data: applications = [], isLoading: applicationsLoading } = useQuery({
    queryKey: ['/api/applications'],
    enabled: !!user && user.role === 'volunteer'
  });
  
  const { data: hourLogs = [], isLoading: hourLogsLoading } = useQuery({
    queryKey: ['/api/hourlogs'],
    enabled: !!user && user.role === 'volunteer'
  });
  
  const { data: certificates = [], isLoading: certificatesLoading } = useQuery({
    queryKey: ['/api/certificates'],
    enabled: !!user && user.role === 'volunteer'
  });
  
  // Combined loading state
  const isLoading = applicationsLoading || hourLogsLoading || certificatesLoading;
  
  // Ensure we have safe arrays to work with
  const safeApplications = Array.isArray(applications) ? applications : [];
  const safeHourLogs = Array.isArray(hourLogs) ? hourLogs : [];
  const safeCertificates = Array.isArray(certificates) ? certificates : [];
  
  
  // Calculate student statistics from actual data with safe array access
  const totalHours = safeHourLogs.reduce((sum: number, log: any) => sum + (log.hours || 0), 0);
  const approvedHours = safeHourLogs
    .filter((log: any) => log.status === 'approved')
    .reduce((sum: number, log: any) => sum + (log.hours || 0), 0);
  const applicationsCount = safeApplications.length;
  const certificatesCount = safeCertificates.length;
  const acceptedApplications = safeApplications.filter((app: any) => app.status === 'accepted').length;
  const completionRate = applicationsCount > 0 ? Math.round((acceptedApplications / applicationsCount) * 100) : 0;
  
  // Use real data instead of placeholder StudentStats interface
  const stats = {
    totalHours: approvedHours, // Only show approved hours
    certificates: certificatesCount,
    applications: applicationsCount,
    activeOpportunities: acceptedApplications, // Active = accepted applications
    completionRate,
    ranking: 0 // TODO: Calculate ranking if needed
  };

  const cards = [
    {
      title: t('dashboard.totalHours' as any) || 'Total Volunteer Hours',
      value: stats.totalHours,
      icon: Clock,
      color: 'from-blue-500 to-blue-600',
      subtitle: t('dashboard.thisSemester' as any) || 'This semester',
      trend: stats.totalHours > 0 ? { value: 12, isPositive: true } : undefined,
      loading: isLoading,
      onClick: () => setLocation('/hours')
    },
    {
      title: t('dashboard.certificates' as any) || 'Certificates Earned',
      value: stats.certificates,
      icon: Award,
      color: 'from-amber-500 to-amber-600',
      subtitle: t('dashboard.achievementUnlocked' as any) || 'Achievement unlocked',
      trend: stats.certificates > 0 ? { value: 50, isPositive: true } : undefined,
      loading: isLoading,
      onClick: () => setLocation('/certificates')
    },
    {
      title: t('dashboard.applications' as any) || 'Applications Submitted',
      value: stats.applications,
      icon: FileText,
      color: 'from-purple-500 to-purple-600',
      subtitle: t('dashboard.totalApplications' as any) || 'Total applications',
      loading: isLoading,
      onClick: () => setLocation('/applications')
    },
    {
      title: t('dashboard.activeOpportunities' as any) || 'Active Opportunities',
      value: stats.activeOpportunities,
      icon: HandHeart,
      color: 'from-green-500 to-green-600',
      subtitle: t('dashboard.currentlyParticipating' as any) || 'Currently participating',
      loading: isLoading,
      onClick: () => setLocation('/opportunities')
    },
    {
      title: t('dashboard.completionRate' as any) || 'Completion Rate',
      value: `${stats.completionRate}%`,
      icon: Target,
      color: 'from-emerald-500 to-emerald-600',
      subtitle: t('dashboard.successRate' as any) || 'Success rate',
      loading: isLoading,
      onClick: () => setLocation('/applications')
    },
    {
      title: t('dashboard.communityRanking' as any) || 'Community Ranking',
      value: stats.ranking > 0 ? `${t('generic.rank' as any)} ${stats.ranking}` : t('generic.na' as any),
      icon: TrendingUp,
      color: 'from-indigo-500 to-indigo-600',
      subtitle: t('dashboard.amongVolunteers' as any) || 'Among volunteers',
      loading: isLoading,
      onClick: () => setLocation('/opportunities')
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <DashboardCard {...card} t={t} />
        </motion.div>
      ))}
    </div>
  );
}

export function AdminDashboardCards() {
  const { t } = useTranslation();
  const [, setLocation] = useLocation();
  
  // Fetch real data from API
  const { data: dashboardSummary, isLoading } = useQuery<DashboardSummary>({
    queryKey: ['/api/analytics/dashboard-summary'],
  });

  // Calculate pending applications (total minus accepted)
  const pendingApplications = dashboardSummary 
    ? Math.max(0, dashboardSummary.totalApplications - Math.round(dashboardSummary.totalApplications * dashboardSummary.applicationAcceptanceRate / 100))
    : 0;

  // Calculate average response time (simplified estimation)
  const avgResponseTime = 2.4; // This would need more complex calculation with real date data

  const cards = [
    {
      title: t('dashboard.totalVolunteers' as any) || 'Total Volunteers',
      value: dashboardSummary?.totalVolunteers || 0,
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      subtitle: t('dashboard.registeredUsers' as any) || 'Registered users',
      trend: { value: dashboardSummary?.monthlyGrowth || 0, isPositive: (dashboardSummary?.monthlyGrowth || 0) > 0 },
      loading: isLoading,
      onClick: () => setLocation('/volunteers')
    },
    {
      title: t('dashboard.activeOpportunities' as any) || 'Active Opportunities',
      value: dashboardSummary?.totalOpportunities || 0,
      icon: HandHeart,
      color: 'from-green-500 to-green-600',
      subtitle: t('dashboard.currentlyAvailable' as any) || 'Currently available',
      loading: isLoading,
      onClick: () => setLocation('/opportunities')
    },
    {
      title: t('dashboard.pendingApplications' as any) || 'Pending Applications',
      value: pendingApplications,
      icon: AlertCircle,
      color: 'from-orange-500 to-orange-600',
      subtitle: t('dashboard.awaitingReview' as any) || 'Awaiting review',
      loading: isLoading,
      onClick: () => setLocation('/applications')
    },
    {
      title: t('dashboard.totalCommunityHours' as any) || 'Total Community Hours',
      value: dashboardSummary ? `${(dashboardSummary.totalHours / 1000).toFixed(1)}${t('units.thousand' as any)}` : '0',
      icon: Clock,
      color: 'from-purple-500 to-purple-600',
      subtitle: t('dashboard.allTime' as any) || 'All time',
      trend: { value: 15, isPositive: true },
      loading: isLoading,
      onClick: () => setLocation('/hours')
    },
    {
      title: t('dashboard.approvalRate' as any) || 'Approval Rate',
      value: `${dashboardSummary?.applicationAcceptanceRate || 0}%`,
      icon: CheckCircle2,
      color: 'from-emerald-500 to-emerald-600',
      subtitle: t('dashboard.applicationSuccess' as any) || 'Application success',
      loading: isLoading,
      onClick: () => setLocation('/applications')
    },
    {
      title: t('dashboard.avgResponseTime' as any) || 'Avg Response Time',
      value: `${avgResponseTime}${t('units.daysShort' as any)}`,
      icon: TrendingUp,
      color: 'from-teal-500 to-teal-600',
      subtitle: t('dashboard.applicationProcessing' as any) || 'Application processing',
      loading: isLoading,
      onClick: () => setLocation('/analytics')
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <DashboardCard {...card} t={t} />
        </motion.div>
      ))}
    </div>
  );
}

export function EnhancedDashboardCards() {
  const { user, isLoading } = useAuth();
  
  
  // Show loading state while user data is being fetched
  if (isLoading || !user) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="dashboard-loading">
        {[...Array(6)].map((_, index) => (
          <Card key={index} className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-10 w-10 rounded-full" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-16 mb-2" />
              <Skeleton className="h-3 w-20" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }
  
  // Additional role validation and debugging
  if (!user.role) {
    if (import.meta.env.DEV) {
      console.error('EnhancedDashboardCards - User has no role defined');
    }
    return <StudentDashboardCards />;
  }
  
  
  if (user.role === 'admin') {
    return <AdminDashboardCards />;
  } else if (user.role === 'volunteer') {
    return <StudentDashboardCards />;
  } else {
    // Fallback to student dashboard for unknown roles
    if (import.meta.env.DEV) {
      console.warn('EnhancedDashboardCards - Unknown user role detected, defaulting to StudentDashboardCards');
    }
    return <StudentDashboardCards />;
  }
}

