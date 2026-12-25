import { motion } from 'framer-motion';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { EnhancedLayout } from '@/components/EnhancedLayout';
import { EnhancedDashboardCards } from '@/components/EnhancedDashboardCards';
import { AchievementSystem } from '@/components/AchievementSystem';
import { ProgressTracking } from '@/components/ProgressTracking';
import { PersonalAnalytics } from '@/components/PersonalAnalytics';
import { UpcomingOpportunities } from '@/components/UpcomingOpportunities';
import { ActivityTimeline } from '@/components/ActivityTimeline';
import { QuickActions } from '@/components/QuickActions';
import { useTranslation } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/use-auth';
import { useRoleTheme, getStudentGradientClasses, getAdminGradientClasses, getRoleGradientClasses } from '@/hooks/use-role-theme';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { opportunitiesApi } from '@/api/opportunities';
import { applicationsApi } from '@/api/applications';
import { hourLogsApi } from '@/api/hourlogs';
import { 
  TrendingUp, 
  User, 
  Calendar, 
  Eye,
  Clock,
  Users,
  FileText,
  Award,
  BarChart3,
  Trophy,
  Target,
  Activity,
  Zap,
  Home
} from 'lucide-react';
import { Link } from 'wouter';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.5,
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

export default function Dashboard() {
  const { t, currentLanguage } = useTranslation();
  const { user } = useAuth();
  const { userRole, isStudentTheme, isAdminTheme } = useRoleTheme();

  const { data: opportunities, isLoading: opportunitiesLoading } = useQuery({
    queryKey: ['/api/opportunities'],
    queryFn: opportunitiesApi.getAll,
  });

  const { data: applications, isLoading: applicationsLoading } = useQuery({
    queryKey: ['/api/applications'],
    queryFn: applicationsApi.getAll,
  });

  const { data: hourLogs, isLoading: hourLogsLoading } = useQuery({
    queryKey: ['/api/hourlogs'],
    queryFn: hourLogsApi.getAll,
  });

  const recentApplications = applications?.slice(0, 5) || [];
  const recentHourLogs = hourLogs?.slice(0, 5) || [];

  return (
    <EnhancedLayout>
      <div className={cn(
        'container mx-auto px-6 py-8',
        getRoleGradientClasses(userRole)
      )}>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="space-y-8"
        >
          {/* Page Header */}
          <motion.div variants={itemVariants} className="space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <h1 className={cn(
                  'text-3xl font-bold',
                  isStudentTheme 
                    ? 'bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent'
                    : isAdminTheme
                      ? 'bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent'
                      : 'bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent'
                )}>
                  {isStudentTheme ? 'Welcome to Your Student Dashboard!' : isAdminTheme ? 'Administrative Dashboard' : t('dashboard.title' as any)}
                </h1>
                <p className={cn(
                  'text-lg',
                  isStudentTheme 
                    ? 'text-muted-foreground font-medium'
                    : isAdminTheme
                      ? 'text-muted-foreground font-medium'
                      : 'text-muted-foreground'
                )}>
                  {isStudentTheme 
                    ? 'Track your volunteer journey, discover opportunities, and make a difference!'
                    : isAdminTheme
                      ? 'Manage volunteers, track progress, and oversee all organizational activities with powerful insights and analytics.'
                      : t('dashboard.subtitle' as any)
                  }
                </p>
              </div>
              {/* Only show Analytics button for admin users */}
              {user?.role === 'admin' && (
                <Link href="/analytics">
                  <Button variant="outline" className="gap-2">
                    <TrendingUp className="h-4 w-4" />
                    {t('dashboard.viewAnalytics' as any) || 'View Analytics'}
                  </Button>
                </Link>
              )}
            </div>
          </motion.div>

          {/* Student Dashboard - Comprehensive Enhancement */}
          {isStudentTheme ? (
            <motion.div variants={itemVariants} className="space-y-8">
              {/* Quick Statistics Overview */}
              <EnhancedDashboardCards />
              
              {/* Main Dashboard Content - Tabbed Interface */}
              <Tabs defaultValue="overview" className="space-y-6">
                <TabsList className={cn(
                  'grid grid-cols-6 w-full',
                  'bg-primary/10 border border-primary/20'
                )}>
                  <TabsTrigger value="overview" className="flex items-center gap-2 text-sm">
                    <Home className="h-4 w-4" />
                    Overview
                  </TabsTrigger>
                  <TabsTrigger value="progress" className="flex items-center gap-2 text-sm">
                    <Target className="h-4 w-4" />
                    Progress
                  </TabsTrigger>
                  <TabsTrigger value="achievements" className="flex items-center gap-2 text-sm">
                    <Trophy className="h-4 w-4" />
                    Achievements
                  </TabsTrigger>
                  <TabsTrigger value="opportunities" className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4" />
                    Opportunities
                  </TabsTrigger>
                  <TabsTrigger value="analytics" className="flex items-center gap-2 text-sm">
                    <BarChart3 className="h-4 w-4" />
                    Analytics
                  </TabsTrigger>
                  <TabsTrigger value="activity" className="flex items-center gap-2 text-sm">
                    <Activity className="h-4 w-4" />
                    Activity
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                  <QuickActions />
                </TabsContent>

                <TabsContent value="progress" className="space-y-6">
                  <ProgressTracking />
                </TabsContent>

                <TabsContent value="achievements" className="space-y-6">
                  <AchievementSystem />
                </TabsContent>

                <TabsContent value="opportunities" className="space-y-6">
                  <UpcomingOpportunities />
                </TabsContent>

                <TabsContent value="analytics" className="space-y-6">
                  <PersonalAnalytics />
                </TabsContent>

                <TabsContent value="activity" className="space-y-6">
                  <ActivityTimeline />
                </TabsContent>
              </Tabs>
            </motion.div>
          ) : (
            <motion.div variants={itemVariants}>
              <EnhancedDashboardCards />
            </motion.div>
          )}

          {/* Admin Recent Activity - Only show for admin */}
          {user?.role === 'admin' && (
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {/* Recent Applications */}
              <Card className={cn(
                'overflow-hidden',
                isStudentTheme && 'border-primary/20 bg-gradient-to-br from-card to-card/80',
                isAdminTheme && 'border-primary/15 bg-gradient-to-br from-card to-card/95'
              )}>
              <CardHeader className={cn(
                isStudentTheme 
                  ? 'bg-gradient-to-r from-primary/10 via-accent/5 to-secondary/10'
                  : isAdminTheme
                    ? 'bg-gradient-to-r from-primary/8 via-accent/4 to-secondary/8'
                    : 'bg-gradient-to-r from-primary/5 to-primary/10'
              )}>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  {t('dashboard.recentApplications' as any) || 'Recent Applications'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {applicationsLoading ? (
                  <div className="p-6 space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="flex items-center space-x-3">
                        <Skeleton className="h-10 w-10 rounded-full" />
                        <div className="space-y-2 flex-1">
                          <Skeleton className="h-4 w-3/4" />
                          <Skeleton className="h-3 w-1/2" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : recentApplications.length > 0 ? (
                  <div className="divide-y">
                    {recentApplications.map((application, index) => (
                      <motion.div
                        key={application.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 hover:bg-muted/50 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                              <User className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium">{t('generic.application')} {t('generic.id')} {application.id}</p>
                              <p className="text-sm text-muted-foreground">
                                {t('dashboard.volunteerId')}: {application.volunteerId}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge
                              variant={
                                application.status === 'accepted'
                                  ? 'default'
                                  : application.status === 'rejected'
                                  ? 'destructive'
                                  : 'secondary'
                              }
                            >
                              {application.status}
                            </Badge>
                            <p className="text-xs text-muted-foreground mt-1">
                              <Calendar className="h-3 w-3 inline mr-1" />
                              {new Date(application.appliedAt).toLocaleDateString(currentLanguage.code || 'en')}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 text-center text-muted-foreground">
                    <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>{t('dashboard.noRecentApplications')}</p>
                  </div>
                )}
                {recentApplications.length > 0 && (
                  <div className="p-4 border-t bg-muted/20">
                    <Link href="/applications">
                      <Button variant="ghost" size="sm" className="w-full gap-2">
                        <Eye className="h-4 w-4" />
                        {t('dashboard.viewAllApplications')}
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Hour Logs */}
            <Card className={cn(
              'overflow-hidden',
              isAdminTheme && 'border-primary/15 bg-gradient-to-br from-card to-card/95'
            )}>
              <CardHeader className={cn(
                isAdminTheme
                  ? 'bg-gradient-to-r from-primary/8 via-accent/4 to-secondary/8'
                  : 'bg-gradient-to-r from-green-500/5 to-green-500/10'
              )}>
                <CardTitle className="flex items-center gap-2">
                  <Clock className={cn(
                    'h-5 w-5',
                    isAdminTheme ? 'text-primary' : 'text-green-600'
                  )} />
                  {t('dashboard.recentHourLogs' as any) || 'Recent Hour Logs'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {hourLogsLoading ? (
                  <div className="p-6 space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="flex items-center space-x-3">
                        <Skeleton className="h-10 w-10 rounded-full" />
                        <div className="space-y-2 flex-1">
                          <Skeleton className="h-4 w-3/4" />
                          <Skeleton className="h-3 w-1/2" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : recentHourLogs.length > 0 ? (
                  <div className="divide-y">
                    {recentHourLogs.map((log, index) => (
                      <motion.div
                        key={log.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 hover:bg-muted/50 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="h-10 w-10 rounded-full bg-green-500/10 flex items-center justify-center">
                              <Clock className="h-5 w-5 text-green-600" />
                            </div>
                            <div>
                              <p className="font-medium">{log.hours} {t('dashboard.hoursLogged')}</p>
                              <p className="text-sm text-muted-foreground">
                                {t('dashboard.volunteerId')}: {log.volunteerId}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge
                              variant={
                                log.status === 'approved'
                                  ? 'default'
                                  : log.status === 'rejected'
                                  ? 'destructive'
                                  : 'secondary'
                              }
                            >
                              {log.status}
                            </Badge>
                            <p className="text-xs text-muted-foreground mt-1">
                              <Calendar className="h-3 w-3 inline mr-1" />
                              {new Date(log.date).toLocaleDateString(currentLanguage.code || 'en')}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 text-center text-muted-foreground">
                    <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>{t('dashboard.noRecentHourLogs')}</p>
                  </div>
                )}
                {recentHourLogs.length > 0 && (
                  <div className="p-4 border-t bg-muted/20">
                    <Link href="/hours">
                      <Button variant="ghost" size="sm" className="w-full gap-2">
                        <Eye className="h-4 w-4" />
                        {t('dashboard.viewAllHourLogs')}
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
            </motion.div>
          )}
        </motion.div>
      </div>
    </EnhancedLayout>
  );
}