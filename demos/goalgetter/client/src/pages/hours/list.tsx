import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Layout } from '@/components/Layout';
import { useTranslation } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/use-auth';
import { useRoleTheme, getThemeClasses } from '@/hooks/use-role-theme';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { hourLogsApi } from '@/api/hourlogs';
import { Clock, Users, BarChart3, User, Calendar, Edit, Trash2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { 
  EnhancedSearch, 
  SearchFilters, 
  FilterOption, 
  SortOption 
} from '@/components/ui/enhanced-search';

// Hour creation functionality removed after security audit
// Only viewing is allowed for students, admins use server-side tools

export default function HoursList() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { toast } = useToast();
  const { userRole, isStudentTheme } = useRoleTheme();
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    searchQuery: '',
    filters: {},
    sortBy: undefined,
    sortDirection: 'desc' // Default to newest first
  });

  const { data: hourLogs, isLoading: hourLogsLoading } = useQuery({
    queryKey: ['/api/hourlogs'],
    queryFn: hourLogsApi.getAll,
  });




  // Calculate statistics
  const totalHoursThisMonth = hourLogs?.reduce((acc, log) => {
    const logDate = new Date(log.date);
    const now = new Date();
    if (logDate.getMonth() === now.getMonth() && logDate.getFullYear() === now.getFullYear()) {
      return acc + log.hours;
    }
    return acc;
  }, 0) || 0;

  const activeVolunteers = new Set(hourLogs?.map(log => log.volunteerId)).size || 0;
  const averagePerVolunteer = activeVolunteers > 0 ? (totalHoursThisMonth / activeVolunteers).toFixed(1) : '0';

  // Enhanced filtering logic
  const filteredHourLogs = useMemo(() => {
    let filtered = hourLogs || [];

    // Search query filtering
    if (searchFilters.searchQuery) {
      const query = searchFilters.searchQuery.toLowerCase();
      filtered = filtered.filter(log =>
        log.id.toString().includes(query) ||
        log.volunteerId.toString().includes(query) ||
        log.hours.toString().includes(query) ||
        new Date(log.date).toLocaleDateString().toLowerCase().includes(query)
      );
    }

    // Apply filters
    Object.entries(searchFilters.filters).forEach(([key, value]) => {
      if (value && value !== 'all') {
        switch (key) {
          case 'volunteer':
            filtered = filtered.filter(log => log.volunteerId.toString() === value);
            break;
          case 'timeframe':
            const now = new Date();
            
            if (value === 'today') {
              const today = new Date();
              today.setHours(0, 0, 0, 0);
              const tomorrow = new Date(today);
              tomorrow.setDate(tomorrow.getDate() + 1);
              
              filtered = filtered.filter(log => {
                const logDate = new Date(log.date);
                return logDate >= today && logDate < tomorrow;
              });
            } else if (value === 'thisWeek') {
              const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
              filtered = filtered.filter(log => new Date(log.date) >= oneWeekAgo);
            } else if (value === 'thisMonth') {
              const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
              filtered = filtered.filter(log => new Date(log.date) >= oneMonthAgo);
            }
            break;
          case 'hourRange':
            if (value === 'short') {
              filtered = filtered.filter(log => log.hours <= 2);
            } else if (value === 'medium') {
              filtered = filtered.filter(log => log.hours > 2 && log.hours <= 6);
            } else if (value === 'long') {
              filtered = filtered.filter(log => log.hours > 6);
            }
            break;
        }
      }
    });

    // Apply date range filter
    if (searchFilters.dateRange?.from) {
      filtered = filtered.filter(log => {
        const logDate = new Date(log.date);
        return logDate >= searchFilters.dateRange!.from!;
      });
    }
    
    if (searchFilters.dateRange?.to) {
      filtered = filtered.filter(log => {
        const logDate = new Date(log.date);
        const toDate = new Date(searchFilters.dateRange!.to!);
        toDate.setHours(23, 59, 59, 999); // Include full day
        return logDate <= toDate;
      });
    }

    // Apply sorting
    if (searchFilters.sortBy) {
      filtered.sort((a, b) => {
        let aVal: any, bVal: any;
        
        switch (searchFilters.sortBy) {
          case 'date':
            aVal = new Date(a.date);
            bVal = new Date(b.date);
            break;
          case 'hours':
            aVal = a.hours;
            bVal = b.hours;
            break;
          case 'volunteerId':
            aVal = a.volunteerId;
            bVal = b.volunteerId;
            break;
          case 'id':
            aVal = a.id;
            bVal = b.id;
            break;
          default:
            return 0;
        }

        if (searchFilters.sortDirection === 'asc') {
          return aVal > bVal ? 1 : -1;
        } else {
          return aVal < bVal ? 1 : -1;
        }
      });
    } else {
      // Default sort by date (newest first)
      filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }

    return filtered;
  }, [hourLogs, searchFilters]);

  // Filter and sort options for EnhancedSearch
  // Volunteer filter removed after security audit - students shouldn't see volunteer information
  const filterOptions: FilterOption[] = [
    {
      key: 'timeframe',
      label: 'Logged',
      options: [
        { value: 'today', label: 'Today' },
        { value: 'thisWeek', label: 'This Week' },
        { value: 'thisMonth', label: 'This Month' }
      ]
    },
    {
      key: 'hourRange',
      label: 'Hours Range',
      options: [
        { value: 'short', label: 'Short (≤2h)' },
        { value: 'medium', label: 'Medium (2-6h)' },
        { value: 'long', label: 'Long (>6h)' }
      ]
    }
  ];

  const sortOptions: SortOption[] = [
    { key: 'date', label: 'Date', direction: 'desc' },
    { key: 'hours', label: 'Hours', direction: 'desc' },
    { key: 'volunteerId', label: 'Volunteer ID', direction: 'asc' },
    { key: 'id', label: 'Log ID', direction: 'desc' }
  ];

  return (
    <Layout title={t('hours.title')} description={t('hours.subtitle')}>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div />
          {/* Hour creation removed after security audit - API endpoint no longer available */}
        </div>

        {/* Enhanced Search and Filters */}
        <EnhancedSearch
          placeholder="Search hour logs by ID, volunteer ID, hours, or date..."
          filterOptions={filterOptions}
          sortOptions={sortOptions}
          enableDateFilter={true}
          dateFilterLabel="Logged Date Range"
          onFiltersChange={setSearchFilters}
          defaultFilters={searchFilters}
        />

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <Clock className="text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground" data-testid="text-total-hours-label">
                    {t('hours.totalThisMonth')}
                  </p>
                  <p className="text-2xl font-bold" data-testid="text-total-hours-value">
                    {totalHoursThisMonth}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Users className="text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground" data-testid="text-active-volunteers-label">
                    {t('hours.activeVolunteers')}
                  </p>
                  <p className="text-2xl font-bold" data-testid="text-active-volunteers-value">
                    {activeVolunteers}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                  <BarChart3 className="text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground" data-testid="text-average-label">
                    {t('hours.averagePerVolunteer')}
                  </p>
                  <p className="text-2xl font-bold" data-testid="text-average-value">
                    {averagePerVolunteer}h
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Hour Logs Table */}
        <Card>
          <CardHeader>
            <CardTitle>{t('hours.recentLogs')}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {hourLogsLoading ? (
              <div className="p-6 space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-center justify-between p-4 border-b border-border last:border-b-0">
                    <div className="flex items-center gap-3">
                      <Skeleton className="w-10 h-10 rounded-full" />
                      <div>
                        <Skeleton className="h-5 w-32 mb-2" />
                        <Skeleton className="h-4 w-48" />
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Skeleton className="h-4 w-20" />
                      <Skeleton className="h-6 w-12" />
                      <Skeleton className="h-8 w-16" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredHourLogs.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-muted-foreground" data-testid="text-no-filtered-hour-logs">
                  {(hourLogs?.length || 0) === 0 ? t('table.noData') : 'No results match your filters'}
                </p>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {filteredHourLogs.map((log) => (
                  <div key={log.id} className="p-6 hover:bg-muted/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <Clock className="text-green-600 text-sm" />
                        </div>
                        <div>
                          <h3 className="font-medium" data-testid={`hour-log-${log.id}-title`}>
                            Hour Log #{log.id}
                          </h3>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                            <div className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              <span data-testid={`hour-log-${log.id}-volunteer`}>
                                Volunteer #{log.volunteerId}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              <span data-testid={`hour-log-${log.id}-date`}>
                                {new Date(log.date).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="px-2 py-1 bg-green-100 text-green-700 font-medium rounded-lg" data-testid={`hour-log-${log.id}-hours`}>
                          {log.hours}h
                        </span>

                        {/* SECURITY: Admin-only controls - Edit/Delete hour logs */}
                        {user?.role === 'admin' && (
                          <div className="flex gap-2">
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              data-testid={`button-edit-hour-log-${log.id}`}
                              title="Edit hour log (Admin only)"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              data-testid={`button-delete-hour-log-${log.id}`}
                              title="Delete hour log (Admin only)"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
