import { useQuery } from '@tanstack/react-query';
import { Layout } from '@/components/Layout';
import { useTranslation } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/use-auth';
import { useRoleTheme, getAdminGradientClasses, getAdminPrimaryGradient } from '@/hooks/use-role-theme';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';
import { 
  TrendingUp, TrendingDown, Users, HandHeart, FileText, 
  Clock, Award, Download, Calendar, BarChart3, PieChart as PieChartIcon
} from 'lucide-react';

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

interface AnalyticsData {
  month: string;
  volunteers: number;
  applications: number;
}

interface HourTrends {
  month: string;
  hours: number;
  activeVolunteers: number;
}

interface OpportunityMetrics {
  title: string;
  applications: number;
  acceptedApplications: number;
}

interface CertificateTrends {
  month: string;
  certificates: number;
}

export default function Analytics() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { userRole, isAdminTheme } = useRoleTheme();

  // Redirect if not admin
  if (user?.role !== 'admin') {
    return (
      <Layout title={t('analytics.title')} description={t('auth.accessDenied')}>
        <Card className={cn(isAdminTheme && 'border-primary/15 bg-gradient-to-br from-card to-card/95')}>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">{t('auth.adminAccessRequired')}</p>
          </CardContent>
        </Card>
      </Layout>
    );
  }

  // Fetch all analytics data
  const { data: summary, isLoading: summaryLoading } = useQuery<DashboardSummary>({
    queryKey: ['/api/analytics/dashboard-summary'],
  });

  const { data: volunteerGrowth, isLoading: volunteerGrowthLoading } = useQuery<AnalyticsData[]>({
    queryKey: ['/api/analytics/volunteer-growth'],
  });

  const { data: hourTrends, isLoading: hourTrendsLoading } = useQuery<HourTrends[]>({
    queryKey: ['/api/analytics/hour-trends'],
  });

  const { data: opportunityMetrics, isLoading: opportunityMetricsLoading } = useQuery<OpportunityMetrics[]>({
    queryKey: ['/api/analytics/opportunity-metrics'],
  });

  const { data: certificateTrends, isLoading: certificateTrendsLoading } = useQuery<CertificateTrends[]>({
    queryKey: ['/api/analytics/certificate-trends'],
  });

  // Export functions
  const handleExport = (type: string) => {
    const link = document.createElement('a');
    link.href = `/api/analytics/export/${type}`;
    link.download = `${type}-analytics.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Chart colors
  const colors = {
    primary: '#3b82f6',
    secondary: '#10b981',
    accent: '#f59e0b',
    danger: '#ef4444',
    purple: '#8b5cf6'
  };

  // Summary stats cards
  const summaryCards = [
    {
      title: t('analytics.totalVolunteers'),
      value: summary?.totalVolunteers || 0,
      icon: Users,
      color: 'bg-blue-100 text-blue-600',
      trend: summary?.monthlyGrowth || 0,
      loading: summaryLoading,
    },
    {
      title: t('analytics.activeVolunteers'),
      value: summary?.activeVolunteers || 0,
      icon: HandHeart,
      color: 'bg-green-100 text-green-600',
      subtitle: t('analytics.last30Days'),
      loading: summaryLoading,
    },
    {
      title: t('analytics.totalApplications'),
      value: summary?.totalApplications || 0,
      icon: FileText,
      color: 'bg-amber-100 text-amber-600',
      trend: summary?.applicationAcceptanceRate || 0,
      trendLabel: t('analytics.acceptanceRate'),
      loading: summaryLoading,
    },
    {
      title: t('analytics.totalHours'),
      value: summary?.totalHours || 0,
      icon: Clock,
      color: 'bg-purple-100 text-purple-600',
      subtitle: t('analytics.allTime'),
      loading: summaryLoading,
    },
    {
      title: t('analytics.certificatesIssued'),
      value: summary?.totalCertificates || 0,
      icon: Award,
      color: 'bg-indigo-100 text-indigo-600',
      loading: summaryLoading,
    },
    {
      title: t('analytics.opportunities'),
      value: summary?.totalOpportunities || 0,
      icon: Calendar,
      color: 'bg-pink-100 text-pink-600',
      loading: summaryLoading,
    },
  ];

  // Format month display
  const formatMonth = (monthStr: string) => {
    const date = new Date(monthStr + '-01');
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  return (
    <Layout title={t('analytics.title')} description={t('analytics.subtitle')}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold" data-testid="analytics-title">{t('analytics.title')}</h1>
            <p className="text-muted-foreground">{t('analytics.insights')}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => handleExport('volunteer-growth')} data-testid="export-volunteer-growth">
              <Download className="w-4 h-4 mr-2" />
              {t('analytics.exportData')}
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {summaryCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Card key={index} className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.color}`}>
                    <Icon className="text-xl" />
                  </div>
                  {card.trend !== undefined && (
                    <div className="flex items-center gap-1">
                      {card.trend >= 0 ? (
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-500" />
                      )}
                      <span className={`text-sm font-medium ${card.trend >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {Math.abs(card.trend)}%
                      </span>
                    </div>
                  )}
                </div>
                {card.loading ? (
                  <Skeleton className="h-8 w-16 mb-1" />
                ) : (
                  <h3 className="text-2xl font-bold mb-1" data-testid={`summary-${index}-value`}>
                    {card.value.toLocaleString()}
                  </h3>
                )}
                <p className="text-sm text-muted-foreground" data-testid={`summary-${index}-label`}>
                  {card.title}
                </p>
                {card.subtitle && (
                  <p className="text-xs text-muted-foreground mt-1">{card.subtitle}</p>
                )}
                {card.trendLabel && card.trend !== undefined && (
                  <p className="text-xs text-muted-foreground mt-1">{card.trendLabel}: {card.trend}%</p>
                )}
              </Card>
            );
          })}
        </div>

        {/* Charts and Analytics */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview" data-testid="tab-overview">{t('analytics.overview')}</TabsTrigger>
            <TabsTrigger value="volunteers" data-testid="tab-volunteers">{t('analytics.volunteers')}</TabsTrigger>
            <TabsTrigger value="hours" data-testid="tab-hours">{t('analytics.hours')}</TabsTrigger>
            <TabsTrigger value="opportunities" data-testid="tab-opportunities">{t('analytics.opportunities')}</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Volunteer Growth Chart */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    {t('analytics.volunteerGrowth')}
                  </CardTitle>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => handleExport('volunteer-growth')}
                    data-testid="export-volunteer-growth-chart"
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </CardHeader>
                <CardContent>
                  {volunteerGrowthLoading ? (
                    <Skeleton className="h-64 w-full" />
                  ) : (
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={volunteerGrowth?.map(item => ({
                        ...item,
                        month: formatMonth(item.month)
                      }))}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line 
                          type="monotone" 
                          dataKey="volunteers" 
                          stroke={colors.primary} 
                          strokeWidth={2}
                          name="New Volunteers"
                        />
                        <Line 
                          type="monotone" 
                          dataKey="applications" 
                          stroke={colors.secondary} 
                          strokeWidth={2}
                          name="Applications"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                </CardContent>
              </Card>

              {/* Hour Trends Chart */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Volunteer Hours Trends
                  </CardTitle>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => handleExport('hour-trends')}
                    data-testid="export-hour-trends-chart"
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </CardHeader>
                <CardContent>
                  {hourTrendsLoading ? (
                    <Skeleton className="h-64 w-full" />
                  ) : (
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={hourTrends?.map(item => ({
                        ...item,
                        month: formatMonth(item.month)
                      }))}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar 
                          dataKey="hours" 
                          fill={colors.accent} 
                          name="Total Hours"
                        />
                        <Bar 
                          dataKey="activeVolunteers" 
                          fill={colors.purple} 
                          name="Active Volunteers"
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="volunteers" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{t('analytics.volunteerGrowth')}</CardTitle>
              </CardHeader>
              <CardContent>
                {volunteerGrowthLoading ? (
                  <Skeleton className="h-96 w-full" />
                ) : (
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={volunteerGrowth?.map(item => ({
                      ...item,
                      month: formatMonth(item.month)
                    }))}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="volunteers" 
                        stroke={colors.primary} 
                        strokeWidth={3}
                        name="New Volunteers"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="applications" 
                        stroke={colors.secondary} 
                        strokeWidth={3}
                        name="Applications Received"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="hours" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>{t('analytics.hourTrends')}</CardTitle>
                </CardHeader>
                <CardContent>
                  {hourTrendsLoading ? (
                    <Skeleton className="h-80 w-full" />
                  ) : (
                    <ResponsiveContainer width="100%" height={320}>
                      <BarChart data={hourTrends?.map(item => ({
                        ...item,
                        month: formatMonth(item.month)
                      }))}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="hours" fill={colors.accent} name="Hours Logged" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>{t('analytics.certificateTrends')}</CardTitle>
                </CardHeader>
                <CardContent>
                  {certificateTrendsLoading ? (
                    <Skeleton className="h-80 w-full" />
                  ) : (
                    <ResponsiveContainer width="100%" height={320}>
                      <LineChart data={certificateTrends?.map(item => ({
                        ...item,
                        month: formatMonth(item.month)
                      }))}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Line 
                          type="monotone" 
                          dataKey="certificates" 
                          stroke={colors.purple} 
                          strokeWidth={2}
                          name="Certificates"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="opportunities" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <PieChartIcon className="w-5 h-5" />
                  {t('analytics.opportunityMetrics')}
                </CardTitle>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => handleExport('opportunity-metrics')}
                  data-testid="export-opportunity-metrics"
                >
                  <Download className="w-4 h-4" />
                </Button>
              </CardHeader>
              <CardContent>
                {opportunityMetricsLoading ? (
                  <div className="space-y-4">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-2">
                          <Skeleton className="h-5 w-48" />
                          <Skeleton className="h-4 w-32" />
                        </div>
                        <div className="flex gap-2">
                          <Skeleton className="h-6 w-16" />
                          <Skeleton className="h-6 w-16" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {opportunityMetrics?.map((opportunity, index) => {
                      const acceptanceRate = opportunity.applications > 0 
                        ? Math.round((opportunity.acceptedApplications / opportunity.applications) * 100)
                        : 0;
                      
                      return (
                        <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                          <div>
                            <h4 className="font-medium" data-testid={`opportunity-${index}-title`}>
                              {opportunity.title}
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              {opportunity.applications} applications • {acceptanceRate}% acceptance rate
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" data-testid={`opportunity-${index}-applications`}>
                              {opportunity.applications} total
                            </Badge>
                            <Badge variant="default" data-testid={`opportunity-${index}-accepted`}>
                              {opportunity.acceptedApplications} accepted
                            </Badge>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Export Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="w-5 h-5" />
              Export Analytics Data
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                variant="outline" 
                onClick={() => handleExport('volunteer-growth')}
                data-testid="export-btn-volunteer-growth"
              >
                <Download className="w-4 h-4 mr-2" />
                Volunteer Growth
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleExport('hour-trends')}
                data-testid="export-btn-hour-trends"
              >
                <Download className="w-4 h-4 mr-2" />
                Hour Trends
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleExport('opportunity-metrics')}
                data-testid="export-btn-opportunity-metrics"
              >
                <Download className="w-4 h-4 mr-2" />
                Opportunity Metrics
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleExport('certificate-trends')}
                data-testid="export-btn-certificate-trends"
              >
                <Download className="w-4 h-4 mr-2" />
                Certificate Trends
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}