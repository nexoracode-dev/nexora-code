import { useQuery } from '@tanstack/react-query';
import { Layout } from '@/components/Layout';
import { useTranslation } from '@/hooks/useLanguage';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { volunteersApi } from '@/api/volunteers';
import { opportunitiesApi } from '@/api/opportunities';
import { applicationsApi } from '@/api/applications';
import { hourLogsApi } from '@/api/hourlogs';
import { Users, HandHeart, FileText, Clock, TrendingUp, User, Calendar } from 'lucide-react';
import { Link } from 'wouter';
import { Skeleton } from '@/components/ui/skeleton';

export default function Dashboard() {
  const { t } = useTranslation();

  const { data: volunteers, isLoading: volunteersLoading } = useQuery({
    queryKey: ['/api/volunteers'],
    queryFn: volunteersApi.getAll,
  });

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

  const statsCards = [
    {
      title: t('dashboard.totalVolunteers'),
      value: volunteers?.length || 0,
      icon: Users,
      color: 'bg-primary/10 text-primary',
      loading: volunteersLoading,
    },
    {
      title: t('dashboard.activeOpportunities'),
      value: opportunities?.length || 0,
      icon: HandHeart,
      color: 'bg-blue-100 text-blue-600',
      loading: opportunitiesLoading,
    },
    {
      title: t('dashboard.applications'),
      value: applications?.length || 0,
      icon: FileText,
      color: 'bg-amber-100 text-amber-600',
      loading: applicationsLoading,
    },
    {
      title: t('dashboard.volunteerHours'),
      value: hourLogs?.reduce((acc, log) => acc + log.hours, 0) || 0,
      icon: Clock,
      color: 'bg-green-100 text-green-600',
      loading: hourLogsLoading,
    },
  ];

  const recentApplications = applications?.slice(0, 5) || [];
  const recentHourLogs = hourLogs?.slice(0, 5) || [];

  return (
    <Layout title={t('dashboard.title')} description={t('dashboard.subtitle')}>
      <div className="space-y-6">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Card key={index} className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.color}`}>
                    <Icon className="text-xl" />
                  </div>
                  <TrendingUp className="text-xs text-green-500" />
                </div>
                {card.loading ? (
                  <Skeleton className="h-8 w-16 mb-1" />
                ) : (
                  <h3 className="text-2xl font-bold mb-1" data-testid={`stat-${index}-value`}>
                    {card.value}
                  </h3>
                )}
                <p className="text-sm text-muted-foreground" data-testid={`stat-${index}-label`}>
                  {card.title}
                </p>
              </Card>
            );
          })}
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Applications */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>{t('dashboard.recentApplications')}</CardTitle>
              <Link href="/applications">
                <Button variant="ghost" size="sm" data-testid="link-view-all-applications">
                  {t('common.viewAll')}
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              {applicationsLoading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Skeleton className="w-8 h-8 rounded-full" />
                      <div className="flex-1">
                        <Skeleton className="h-4 w-32 mb-1" />
                        <Skeleton className="h-3 w-48" />
                      </div>
                      <Skeleton className="h-6 w-16 rounded-lg" />
                    </div>
                  ))}
                </div>
              ) : recentApplications.length === 0 ? (
                <p className="text-muted-foreground text-center py-4" data-testid="text-no-applications">
                  {t('table.noData')}
                </p>
              ) : (
                <div className="space-y-4">
                  {recentApplications.map((application, index) => (
                    <div key={application.id} className="flex items-center justify-between py-3 border-b border-border last:border-b-0">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <User className="text-primary text-sm" />
                        </div>
                        <div>
                          <p className="text-sm font-medium" data-testid={`application-${index}-id`}>
                            Application #{application.id}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(application.appliedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <span 
                        className={`px-2 py-1 text-xs font-medium rounded-lg ${
                          application.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                          application.status === 'accepted' ? 'bg-green-100 text-green-700' :
                          'bg-red-100 text-red-700'
                        }`}
                        data-testid={`application-${index}-status`}
                      >
                        {t(`status.${application.status}`)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Hour Logs */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>{t('dashboard.recentHourLogs')}</CardTitle>
              <Link href="/hours">
                <Button variant="ghost" size="sm" data-testid="link-view-all-hours">
                  {t('common.viewAll')}
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              {hourLogsLoading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Skeleton className="w-8 h-8 rounded-full" />
                      <div className="flex-1">
                        <Skeleton className="h-4 w-32 mb-1" />
                        <Skeleton className="h-3 w-24" />
                      </div>
                      <Skeleton className="h-5 w-12" />
                    </div>
                  ))}
                </div>
              ) : recentHourLogs.length === 0 ? (
                <p className="text-muted-foreground text-center py-4" data-testid="text-no-hour-logs">
                  {t('table.noData')}
                </p>
              ) : (
                <div className="space-y-4">
                  {recentHourLogs.map((log, index) => (
                    <div key={log.id} className="flex items-center justify-between py-3 border-b border-border last:border-b-0">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <Clock className="text-green-600 text-sm" />
                        </div>
                        <div>
                          <p className="text-sm font-medium" data-testid={`hour-log-${index}-id`}>
                            Log #{log.id}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(log.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <span className="text-sm font-semibold" data-testid={`hour-log-${index}-hours`}>
                        {log.hours}h
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
