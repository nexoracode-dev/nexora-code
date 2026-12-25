import { useState, useMemo } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Layout } from '@/components/Layout';
import { useTranslation } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/use-auth';
import { useRoleTheme, getThemeClasses } from '@/hooks/use-role-theme';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { applicationsApi } from '@/api/applications';
import { User, FileText, Calendar } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { queryClient } from '@/lib/queryClient';
import type { ApplicationStatus } from '@shared/schema';
import { 
  EnhancedSearch, 
  SearchFilters, 
  FilterOption, 
  SortOption 
} from '@/components/ui/enhanced-search';

export default function ApplicationsList() {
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

  const { data: applications, isLoading } = useQuery({
    queryKey: ['/api/applications'],
    queryFn: applicationsApi.getAll,
  });

  // SECURITY FIX: Removed updateStatusMutation - students cannot update application status
  // Only admins can approve/reject applications through server-side endpoints

  // Enhanced filtering logic
  const filteredApplications = useMemo(() => {
    let filtered = applications || [];

    // Search query filtering
    if (searchFilters.searchQuery) {
      const query = searchFilters.searchQuery.toLowerCase();
      filtered = filtered.filter(application =>
        application.id.toString().includes(query) ||
        application.volunteerId.toString().includes(query) ||
        application.opportunityId.toString().includes(query) ||
        application.status.toLowerCase().includes(query)
      );
    }

    // Apply filters
    Object.entries(searchFilters.filters).forEach(([key, value]) => {
      if (value && value !== 'all') {
        switch (key) {
          case 'status':
            filtered = filtered.filter(app => app.status === value);
            break;
          case 'timeframe':
            const now = new Date();
            
            if (value === 'today') {
              const today = new Date();
              today.setHours(0, 0, 0, 0);
              const tomorrow = new Date(today);
              tomorrow.setDate(tomorrow.getDate() + 1);
              
              filtered = filtered.filter(app => {
                const appDate = new Date(app.appliedAt);
                return appDate >= today && appDate < tomorrow;
              });
            } else if (value === 'thisWeek') {
              const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
              filtered = filtered.filter(app => new Date(app.appliedAt) >= oneWeekAgo);
            } else if (value === 'thisMonth') {
              const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
              filtered = filtered.filter(app => new Date(app.appliedAt) >= oneMonthAgo);
            }
            break;
        }
      }
    });

    // Apply date range filter
    if (searchFilters.dateRange?.from) {
      filtered = filtered.filter(app => {
        const appDate = new Date(app.appliedAt);
        return appDate >= searchFilters.dateRange!.from!;
      });
    }
    
    if (searchFilters.dateRange?.to) {
      filtered = filtered.filter(app => {
        const appDate = new Date(app.appliedAt);
        const toDate = new Date(searchFilters.dateRange!.to!);
        toDate.setHours(23, 59, 59, 999); // Include full day
        return appDate <= toDate;
      });
    }

    // Apply sorting
    if (searchFilters.sortBy) {
      filtered.sort((a, b) => {
        let aVal: any, bVal: any;
        
        switch (searchFilters.sortBy) {
          case 'id':
            aVal = a.id;
            bVal = b.id;
            break;
          case 'appliedAt':
            aVal = new Date(a.appliedAt);
            bVal = new Date(b.appliedAt);
            break;
          case 'status':
            aVal = a.status;
            bVal = b.status;
            break;
          case 'volunteerId':
            aVal = a.volunteerId;
            bVal = b.volunteerId;
            break;
          case 'opportunityId':
            aVal = a.opportunityId;
            bVal = b.opportunityId;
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
      // Default sort by applied date (newest first)
      filtered.sort((a, b) => new Date(b.appliedAt).getTime() - new Date(a.appliedAt).getTime());
    }

    return filtered;
  }, [applications, searchFilters]);

  // Filter and sort options for EnhancedSearch
  const filterOptions: FilterOption[] = [
    {
      key: 'status',
      label: t('filters.status'),
      options: [
        { value: 'pending', label: t('status.pending') },
        { value: 'accepted', label: t('status.accepted') },
        { value: 'rejected', label: t('status.rejected') }
      ]
    },
    {
      key: 'timeframe',
      label: t('applications.applied'),
      options: [
        { value: 'today', label: t('filters.today') },
        { value: 'thisWeek', label: t('filters.thisWeek') },
        { value: 'thisMonth', label: t('filters.thisMonth') }
      ]
    }
  ];

  const sortOptions: SortOption[] = [
    { key: 'appliedAt', label: t('applications.applicationDate'), direction: 'desc' },
    { key: 'id', label: t('applications.applicationId'), direction: 'desc' },
    { key: 'status', label: t('table.status'), direction: 'asc' },
    { key: 'volunteerId', label: t('dashboard.volunteerId'), direction: 'asc' },
    { key: 'opportunityId', label: t('applications.opportunityId'), direction: 'asc' }
  ];

  // SECURITY FIX: Removed handleStatusUpdate - only admins can update application status

  const getStatusColor = (status: ApplicationStatus) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-100 text-amber-700';
      case 'accepted':
        return 'bg-green-100 text-green-700';
      case 'rejected':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <Layout title={t('applications.title')} description={t('applications.subtitle')}>
      <div className="space-y-6">
        {/* Enhanced Search and Filters */}
        <EnhancedSearch
          placeholder={t('table.search')}
          filterOptions={filterOptions}
          sortOptions={sortOptions}
          enableDateFilter={true}
          dateFilterLabel={t('applications.applicationDateRange')}
          onFiltersChange={setSearchFilters}
          defaultFilters={searchFilters}
        />

        {/* Applications Table */}
        <Card>
          {isLoading ? (
            <CardContent className="p-6">
              <div className="space-y-4">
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
                      <Skeleton className="h-6 w-16 rounded-lg" />
                      <Skeleton className="h-8 w-20" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          ) : filteredApplications.length === 0 ? (
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground" data-testid="text-no-applications">
                {t('table.noData')}
              </p>
            </CardContent>
          ) : (
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {filteredApplications.map((application) => (
                  <div key={application.id} className="p-6 hover:bg-muted/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <User className="text-primary text-sm" />
                        </div>
                        <div>
                          <h3 className="font-medium" data-testid={`application-${application.id}-title`}>
                            {t('generic.application')} {t('generic.id')}{application.id}
                          </h3>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                            <div className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              <span data-testid={`application-${application.id}-volunteer`}>
                                {t('roles.volunteer')} {t('generic.id')}{application.volunteerId}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <FileText className="h-3 w-3" />
                              <span data-testid={`application-${application.id}-opportunity`}>
                                {t('generic.opportunity')} {t('generic.id')}{application.opportunityId}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              <span data-testid={`application-${application.id}-date`}>
                                {new Date(application.appliedAt).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <Badge 
                          className={getStatusColor(application.status)}
                          data-testid={`application-${application.id}-status`}
                        >
                          {t(`status.${application.status}`)}
                        </Badge>

                        {/* SECURITY FIX: Removed admin-only status update controls from client
                             Application status updates must be handled through admin-only server endpoints */}

                        {application.status !== 'pending' && (
                          <span className="text-xs text-muted-foreground px-3">
                            {t('applications.processed')}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          )}
        </Card>
      </div>
    </Layout>
  );
}
