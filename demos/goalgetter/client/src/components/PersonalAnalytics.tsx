import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { useTranslation } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/use-auth';
import { useRoleTheme, getRoleGradientClasses } from '@/hooks/use-role-theme';
import { cn } from '@/lib/utils';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  Calendar,
  Clock, 
  Target, 
  Award, 
  Users,
  Activity,
  Zap,
  Star,
  CheckCircle2,
  AlertCircle,
  Timer,
  BookOpen,
  Heart,
  Trophy
} from 'lucide-react';
import { applicationsApi } from '@/api/applications';
import { hourLogsApi } from '@/api/hourlogs';
import { certificatesApi } from '@/api/certificates';
import { opportunitiesApi } from '@/api/opportunities';

interface StatCard {
  title: string;
  value: number | string;
  subtitle?: string;
  trend?: {
    value: number;
    direction: 'up' | 'down' | 'stable';
    period: string;
  };
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgColor: string;
}

interface AnalyticsMetric {
  label: string;
  value: number;
  total: number;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
}

const StatCard = ({ stat, index }: { stat: StatCard; index: number }) => {
  const { isStudentTheme } = useRoleTheme();
  const IconComponent = stat.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -4 }}
    >
      <Card className={cn(
        'transition-all duration-300 hover:shadow-xl',
        isStudentTheme 
          ? 'border-primary/10 bg-gradient-to-br from-card to-card/95 hover:shadow-primary/15'
          : 'border-border hover:shadow-lg'
      )}>
        <CardContent className={cn('p-6', stat.bgColor)}>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </p>
              <div className="space-y-1">
                <p className={cn(
                  'text-3xl font-bold',
                  isStudentTheme && 'bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent'
                )}>
                  {stat.value}
                </p>
                {stat.subtitle && (
                  <p className="text-xs text-muted-foreground">
                    {stat.subtitle}
                  </p>
                )}
              </div>
              
              {stat.trend && (
                <div className={cn(
                  'flex items-center text-xs font-medium',
                  stat.trend.direction === 'up' && 'text-green-600',
                  stat.trend.direction === 'down' && 'text-red-600',
                  stat.trend.direction === 'stable' && 'text-muted-foreground'
                )}>
                  {stat.trend.direction === 'up' && <TrendingUp className="h-3 w-3 mr-1" />}
                  {stat.trend.direction === 'down' && <TrendingDown className="h-3 w-3 mr-1" />}
                  <span>
                    {stat.trend.direction === 'up' && '+'}
                    {stat.trend.value}% {stat.trend.period}
                  </span>
                </div>
              )}
            </div>
            
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className={cn(
                'p-3 rounded-full shadow-lg',
                `bg-gradient-to-r ${stat.color}`
              )}
            >
              <IconComponent className="h-6 w-6 text-white" />
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const MetricBar = ({ metric, index }: { metric: AnalyticsMetric; index: number }) => {
  const { isStudentTheme } = useRoleTheme();
  const IconComponent = metric.icon;
  const percentage = metric.total > 0 ? (metric.value / metric.total) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="space-y-2"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <IconComponent className={cn('h-4 w-4', `text-[${metric.color}]`)} />
          <span className="text-sm font-medium text-foreground">{metric.label}</span>
        </div>
        <div className="text-sm text-muted-foreground">
          {metric.value} / {metric.total}
        </div>
      </div>
      <div className="w-full bg-muted rounded-full h-2">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ delay: index * 0.2, duration: 1 }}
          className="h-2 rounded-full transition-all"
          style={{ 
            background: isStudentTheme 
              ? 'linear-gradient(to right, hsl(var(--primary)), hsl(var(--accent)))'
              : `linear-gradient(to right, ${metric.color}, ${metric.color})`
          }}
        />
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{Math.round(percentage)}% Complete</span>
        {metric.total - metric.value > 0 && (
          <span>{metric.total - metric.value} remaining</span>
        )}
      </div>
    </motion.div>
  );
};

export function PersonalAnalytics() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { userRole, isStudentTheme } = useRoleTheme();

  // Fetch data using existing APIs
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

  const { data: opportunities = [], isLoading: opportunitiesLoading } = useQuery({
    queryKey: ['/api/opportunities']
  });

  const isLoading = applicationsLoading || hourLogsLoading || certificatesLoading || opportunitiesLoading;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <Skeleton className="h-96" />
      </div>
    );
  }

  // Calculate analytics data
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  // Filter data for current month
  const thisMonthApplications = applications.filter((app: any) => {
    const appDate = new Date(app.appliedAt);
    return appDate.getMonth() === currentMonth && appDate.getFullYear() === currentYear;
  });

  const thisMonthHourLogs = hourLogs.filter((log: any) => {
    const logDate = new Date(log.date);
    return logDate.getMonth() === currentMonth && logDate.getFullYear() === currentYear;
  });

  const thisMonthCertificates = certificates.filter((cert: any) => {
    const certDate = new Date(cert.issuedAt);
    return certDate.getMonth() === currentMonth && certDate.getFullYear() === currentYear;
  });

  // Calculate statistics
  const totalHours = hourLogs
    .filter((log: any) => log.status === 'approved')
    .reduce((sum: number, log: any) => sum + (log.hours || 0), 0);
  
  const thisMonthHours = thisMonthHourLogs
    .filter((log: any) => log.status === 'approved')
    .reduce((sum: number, log: any) => sum + (log.hours || 0), 0);
  
  const totalApplications = applications.length;
  const acceptedApplications = applications.filter((app: any) => app.status === 'accepted').length;
  const successRate = totalApplications > 0 ? Math.round((acceptedApplications / totalApplications) * 100) : 0;
  
  const pendingHours = hourLogs
    .filter((log: any) => log.status === 'pending')
    .reduce((sum: number, log: any) => sum + (log.hours || 0), 0);

  const responseTime = 2.3; // Mock average response time in days
  const streakDays = 15; // Mock streak days

  // Create stat cards
  const statCards: StatCard[] = [
    {
      title: 'Hours This Month',
      value: thisMonthHours,
      subtitle: `${totalHours} total hours`,
      trend: { value: 15, direction: 'up', period: 'vs last month' },
      icon: Clock,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-950/20'
    },
    {
      title: 'Success Rate',
      value: `${successRate}%`,
      subtitle: `${acceptedApplications} of ${totalApplications} accepted`,
      trend: { value: 8, direction: 'up', period: 'vs last month' },
      icon: TrendingUp,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50 dark:bg-green-950/20'
    },
    {
      title: 'Active Streak',
      value: `${streakDays} days`,
      subtitle: 'Longest: 25 days',
      trend: { value: 3, direction: 'up', period: 'this week' },
      icon: Zap,
      color: 'from-orange-500 to-yellow-500',
      bgColor: 'bg-orange-50 dark:bg-orange-950/20'
    },
    {
      title: 'Certificates',
      value: certificates.length,
      subtitle: `${thisMonthCertificates.length} this month`,
      trend: { value: thisMonthCertificates.length > 0 ? 25 : 0, direction: thisMonthCertificates.length > 0 ? 'up' : 'stable', period: 'vs last month' },
      icon: Award,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-950/20'
    }
  ];

  // Create metrics for progress tracking
  const analyticsMetrics: AnalyticsMetric[] = [
    {
      label: 'Monthly Goal Progress',
      value: thisMonthHours,
      total: 40,
      color: '#3B82F6',
      icon: Target
    },
    {
      label: 'Profile Completion',
      value: 85,
      total: 100,
      color: '#10B981',
      icon: CheckCircle2
    },
    {
      label: 'Application Success',
      value: acceptedApplications,
      total: Math.max(totalApplications, 5),
      color: '#8B5CF6',
      icon: Trophy
    },
    {
      label: 'Community Impact',
      value: Math.min(totalHours * 2, 200), // Mock impact score
      total: 200,
      color: '#F59E0B',
      icon: Heart
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          'p-6 rounded-lg border',
          getRoleGradientClasses(userRole),
          isStudentTheme && 'bg-gradient-to-br from-primary/5 to-accent/5 border-primary/10'
        )}
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <BarChart3 className="h-7 w-7 text-primary" />
              Personal Analytics
            </h3>
            <p className="text-muted-foreground mt-1">
              Deep insights into your volunteer journey and progress
            </p>
          </div>
          
          <div className="text-right">
            <div className={cn(
              'text-3xl font-bold',
              isStudentTheme && 'bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent'
            )}>
              Level {Math.floor(totalHours / 10) + 1}
            </div>
            <p className="text-sm text-muted-foreground">Volunteer Level</p>
          </div>
        </div>
      </motion.div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <StatCard key={stat.title} stat={stat} index={index} />
        ))}
      </div>

      {/* Analytics Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className={cn(
          'grid grid-cols-4 w-full',
          isStudentTheme && 'bg-primary/10 border border-primary/20'
        )}>
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="goals" className="flex items-center gap-2">
            <Target className="h-4 w-4" />
            Goals
          </TabsTrigger>
          <TabsTrigger value="trends" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Trends
          </TabsTrigger>
          <TabsTrigger value="insights" className="flex items-center gap-2">
            <Star className="h-4 w-4" />
            Insights
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Progress Metrics */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Progress Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {analyticsMetrics.map((metric, index) => (
                  <MetricBar key={metric.label} metric={metric} index={index} />
                ))}
              </CardContent>
            </Card>

            {/* Quick Insights */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-primary" />
                  Quick Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-green-700 dark:text-green-400">
                        Great Progress!
                      </p>
                      <p className="text-sm text-green-600 dark:text-green-500">
                        You're {Math.round((thisMonthHours / 40) * 100)}% toward your monthly goal. Keep it up!
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800"
                >
                  <div className="flex items-start gap-3">
                    <Timer className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-blue-700 dark:text-blue-400">
                        Response Time
                      </p>
                      <p className="text-sm text-blue-600 dark:text-blue-500">
                        Applications typically get responses within {responseTime} days
                      </p>
                    </div>
                  </div>
                </motion.div>

                {pendingHours > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="p-4 rounded-lg bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className="h-5 w-5 text-orange-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-orange-700 dark:text-orange-400">
                          Pending Hours
                        </p>
                        <p className="text-sm text-orange-600 dark:text-orange-500">
                          You have {pendingHours} hours awaiting approval
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="goals" className="space-y-4">
          <Card className="p-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Goal Performance Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="space-y-2">
                  <div className={cn(
                    'text-3xl font-bold',
                    isStudentTheme && 'text-green-600'
                  )}>
                    2
                  </div>
                  <p className="text-sm text-muted-foreground">Goals Achieved</p>
                  <p className="text-xs text-green-600">This month</p>
                </div>
                <div className="space-y-2">
                  <div className={cn(
                    'text-3xl font-bold',
                    isStudentTheme && 'text-blue-600'
                  )}>
                    3
                  </div>
                  <p className="text-sm text-muted-foreground">In Progress</p>
                  <p className="text-xs text-blue-600">On track</p>
                </div>
                <div className="space-y-2">
                  <div className={cn(
                    'text-3xl font-bold',
                    isStudentTheme && 'text-orange-600'
                  )}>
                    75%
                  </div>
                  <p className="text-sm text-muted-foreground">Average Progress</p>
                  <p className="text-xs text-orange-600">Across all goals</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card className="p-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Activity Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="text-center">
                  <p className="text-muted-foreground mb-4">
                    Your volunteer activity has been increasing over the past 3 months
                  </p>
                  <div className="flex justify-center space-x-8">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">+25%</div>
                      <p className="text-sm text-muted-foreground">Hours</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">+15%</div>
                      <p className="text-sm text-muted-foreground">Applications</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">+40%</div>
                      <p className="text-sm text-muted-foreground">Success Rate</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          <Card className="p-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-primary" />
                Personalized Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/20 dark:to-blue-950/10">
                  <h4 className="font-semibold text-blue-700 dark:text-blue-400 mb-2">Peak Activity</h4>
                  <p className="text-sm text-blue-600 dark:text-blue-500">
                    You're most active on weekends, with 65% of your volunteer hours logged on Saturday and Sunday.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/20 dark:to-green-950/10">
                  <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2">Success Pattern</h4>
                  <p className="text-sm text-green-600 dark:text-green-500">
                    Educational opportunities have your highest acceptance rate at 85%.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/20 dark:to-purple-950/10">
                  <h4 className="font-semibold text-purple-700 dark:text-purple-400 mb-2">Growth Area</h4>
                  <p className="text-sm text-purple-600 dark:text-purple-500">
                    Consider exploring healthcare opportunities to diversify your experience.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/20 dark:to-orange-950/10">
                  <h4 className="font-semibold text-orange-700 dark:text-orange-400 mb-2">Consistency</h4>
                  <p className="text-sm text-orange-600 dark:text-orange-500">
                    Your {streakDays}-day activity streak is impressive! Keep maintaining regular engagement.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}