import { useState, useMemo } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Layout } from '@/components/Layout';
import { useTranslation } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/use-auth';
import { useRoleTheme, getThemeClasses, getStudentGradientClasses } from '@/hooks/use-role-theme';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { opportunitiesApi } from '@/api/opportunities';
import { applicationsApi } from '@/api/applications';
import { Plus, Calendar, Clock, Edit, Trash2, MapPin, Users, Award, Building2, CheckCircle, GraduationCap, Leaf, Gavel, Banknote, Paintbrush, Briefcase } from 'lucide-react';
import { Link } from 'wouter';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { queryClient } from '@/lib/queryClient';
import { 
  EnhancedSearch, 
  SearchFilters, 
  FilterOption, 
  SortOption 
} from '@/components/ui/enhanced-search';

export default function OpportunitiesList() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { toast } = useToast();
  const { userRole, isStudentTheme } = useRoleTheme();
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    searchQuery: '',
    filters: {},
    sortBy: undefined,
    sortDirection: 'asc'
  });

  const { data: opportunities, isLoading } = useQuery({
    queryKey: ['/api/opportunities'],
    queryFn: opportunitiesApi.getAll,
  });

  const applyMutation = useMutation({
    mutationFn: async (opportunityId: number) => {
      // Get current user's volunteer profile
      const volunteerResponse = await fetch('/api/volunteers');
      const volunteers = await volunteerResponse.json();
      const userVolunteer = volunteers.find((v: any) => v.userId === user?.id);
      
      if (!userVolunteer) {
        throw new Error('Volunteer profile not found. Please complete your profile first.');
      }

      return applicationsApi.create({
        volunteerId: userVolunteer.id,
        opportunityId,
        status: 'pending',
      });
    },
    onSuccess: () => {
      toast({
        title: t('common.success'),
        description: 'Application submitted successfully!',
      });
      queryClient.invalidateQueries({ queryKey: ['/api/applications'] });
    },
    onError: (error: any) => {
      toast({
        title: t('common.error'),
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  // Enhanced filtering logic
  const filteredOpportunities = useMemo(() => {
    let filtered = opportunities || [];

    // Search query filtering
    if (searchFilters.searchQuery) {
      const query = searchFilters.searchQuery.toLowerCase();
      filtered = filtered.filter(opportunity =>
        opportunity.title.toLowerCase().includes(query) ||
        (opportunity.description && opportunity.description.toLowerCase().includes(query)) ||
        (opportunity.organization && opportunity.organization.toLowerCase().includes(query))
      );
    }

    // Apply filters
    Object.entries(searchFilters.filters).forEach(([key, value]) => {
      if (value && value.length > 0) {
        filtered = filtered.filter(opportunity => {
          switch (key) {
            case 'status':
              const isActive = new Date(opportunity.startDate) > new Date();
              const hasEnded = opportunity.endDate && new Date() > new Date(opportunity.endDate);
              if (value.includes('upcoming') && isActive) return true;
              if (value.includes('active') && !isActive && !hasEnded) return true;
              if (value.includes('ended') && hasEnded) return true;
              return false;
            case 'hasOrganization':
              if (value.includes('yes') && opportunity.organization) return true;
              if (value.includes('no') && !opportunity.organization) return true;
              return false;
            case 'timeframe':
              const startDate = new Date(opportunity.startDate);
              const now = new Date();
              const oneWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
              const oneMonth = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
              
              if (value.includes('thisWeek') && startDate <= oneWeek) return true;
              if (value.includes('thisMonth') && startDate <= oneMonth) return true;
              return false;
            default:
              return true;
          }
        });
      }
    });

    // Date range filtering
    if (searchFilters.dateRange?.from || searchFilters.dateRange?.to) {
      filtered = filtered.filter(opportunity => {
        const oppDate = new Date(opportunity.startDate);
        const fromDate = searchFilters.dateRange?.from;
        const toDate = searchFilters.dateRange?.to;
        
        if (fromDate && oppDate < fromDate) return false;
        if (toDate && oppDate > toDate) return false;
        return true;
      });
    }

    // Apply sorting (clone array to avoid mutating cache)
    if (searchFilters.sortBy) {
      filtered = [...filtered].sort((a, b) => {
        const aValue = (a as any)[searchFilters.sortBy!];
        const bValue = (b as any)[searchFilters.sortBy!];
        
        let comparison = 0;
        if (searchFilters.sortBy === 'startDate' || searchFilters.sortBy === 'endDate') {
          // Handle date sorting properly
          const aDate = new Date(aValue);
          const bDate = new Date(bValue);
          comparison = aDate.getTime() - bDate.getTime();
        } else if (typeof aValue === 'string' && typeof bValue === 'string') {
          comparison = aValue.localeCompare(bValue);
        } else {
          comparison = String(aValue).localeCompare(String(bValue));
        }
        
        return searchFilters.sortDirection === 'asc' ? comparison : -comparison;
      });
    }

    return filtered;
  }, [opportunities, searchFilters]);

  // Filter and Sort options
  const filterOptions: FilterOption[] = [
    {
      key: 'status',
      label: t('filters.status'),
      options: [
        { value: 'upcoming', label: t('filters.upcoming') },
        { value: 'active', label: t('filters.active') },
        { value: 'ended', label: t('filters.ended') }
      ]
    },
    {
      key: 'hasOrganization',
      label: t('filters.organization'),
      options: [
        { value: 'yes', label: t('filters.hasOrganization') },
        { value: 'no', label: t('filters.noOrganization') }
      ]
    },
    {
      key: 'timeframe',
      label: t('filters.startingSoon'),
      options: [
        { value: 'thisWeek', label: t('filters.thisWeek') },
        { value: 'thisMonth', label: t('filters.thisMonth') }
      ]
    }
  ];

  const sortOptions: SortOption[] = [
    { key: 'title', label: t('sort.title'), direction: 'asc' },
    { key: 'organization', label: t('sort.organization'), direction: 'asc' },
    { key: 'startDate', label: t('sort.startDate'), direction: 'asc' },
    { key: 'endDate', label: t('sort.endDate'), direction: 'asc' }
  ];

  // Category helpers (icons + display name)
  const getCategoryIcon = (category?: string) => {
    const cls = 'h-4 w-4';
    switch ((category || '').toLowerCase()) {
      case 'training': return <GraduationCap className={cls} />;
      case 'environmental': return <Leaf className={cls} />;
      case 'legal': return <Gavel className={cls} />;
      case 'financial': return <Banknote className={cls} />;
      case 'art': return <Paintbrush className={cls} />;
      case 'technical': return <Briefcase className={cls} />;
      case 'healthcare': return <Award className={cls} />;
      case 'humanitarian': return <Award className={cls} />;
      case 'educational': return <GraduationCap className={cls} />;
      default: return <Award className={cls} />;
    }
  };

  const getCategoryName = (category?: string) => {
    if (!category) return 'عام';
    switch (category.toLowerCase()) {
      case 'training': return 'تدريبي';
      case 'environmental': return 'بيئي';
      case 'legal': return 'قانوني';
      case 'financial': return 'مالي';
      case 'art': return 'فني';
      case 'technical': return 'تقني';
      case 'healthcare': return 'صحي';
      case 'humanitarian': return 'إنساني';
      case 'educational': return 'تعليمي';
      default: return category[0].toUpperCase() + category.slice(1);
    }
  };

  const handleApply = (opportunityId: number) => {
    applyMutation.mutate(opportunityId);
  };

  return (
    <Layout title={t('opportunities.title')} description={t('opportunities.subtitle')}>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div />
          {/* SECURITY: Admin-only opportunity creation */}
          {user?.role === 'admin' && (
            <Link href="/opportunities/create">
              <Button 
                className="flex items-center gap-2" 
                data-testid="button-create-opportunity"
                title="Create Opportunity (Admin only)"
              >
                <Plus className="h-4 w-4" />
                {t('opportunities.create')}
              </Button>
            </Link>
          )}
        </div>

        {/* Enhanced Search and Filters */}
        <EnhancedSearch
          placeholder={t('table.search')}
          filterOptions={filterOptions}
          sortOptions={sortOptions}
          enableDateFilter={true}
          dateFilterLabel={t('filters.startDateRange')}
          onFiltersChange={setSearchFilters}
          defaultFilters={searchFilters}
        />

        {/* Opportunities Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <div className="flex justify-between mb-4">
                    <div className="flex-1">
                      <Skeleton className="h-5 w-32 mb-2" />
                      <Skeleton className="h-4 w-24" />
                    </div>
                    <div className="flex gap-2">
                      <Skeleton className="h-6 w-6" />
                      <Skeleton className="h-6 w-6" />
                    </div>
                  </div>
                  <Skeleton className="h-16 mb-4" />
                  <div className="flex gap-4 mb-4">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-16" />
                  </div>
                  <div className="flex justify-between">
                    <Skeleton className="h-6 w-16 rounded-lg" />
                    <Skeleton className="h-8 w-20" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredOpportunities.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground" data-testid="text-no-opportunities">
                {t('table.noData')}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredOpportunities.map((opportunity) => {
              const now = new Date();
              const start = new Date(opportunity.startDate);
              const end = opportunity.endDate ? new Date(opportunity.endDate) : undefined;
              const status: 'upcoming' | 'active' | 'ended' = now < start ? 'upcoming' : end && now > end ? 'ended' : 'active';
              
              return (
                <Card key={opportunity.id} className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-teal-500">
                  <CardContent className="p-6">
                    {/* Category Badge */}
                    {(opportunity as any).category && (
                      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300" data-testid={`badge-category-${opportunity.id}`}>
                        {getCategoryIcon((opportunity as any).category)}
                        <span className="text-xs font-medium">{getCategoryName((opportunity as any).category)}</span>
                      </div>
                    )}

                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white" data-testid={`opportunity-${opportunity.id}-title`}>
                          {opportunity.title}
                        </h3>
                        {opportunity.organization && (
                          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                            <Building2 className="h-4 w-4" />
                            <p className="text-sm font-medium" data-testid={`opportunity-${opportunity.id}-organization`}>
                              {opportunity.organization}
                            </p>
                          </div>
                        )}
                      </div>
                      {/* SECURITY: Admin-only opportunity management */}
                      {user?.role === 'admin' && (
                        <div className="flex gap-2">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            data-testid={`button-edit-opportunity-${opportunity.id}`}
                            title="Edit Opportunity (Admin only)"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            data-testid={`button-delete-opportunity-${opportunity.id}`}
                            title="Delete Opportunity (Admin only)"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                    </div>

                    {opportunity.description && (
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-3 leading-relaxed" data-testid={`opportunity-${opportunity.id}-description`}>
                        {opportunity.description}
                      </p>
                    )}

                    {/* Enhanced Info Chips */}
                    <div className="flex flex-wrap gap-3 mb-4 text-sm">
                      <div className="inline-flex items-center gap-2 rounded-md bg-emerald-50 px-2 py-1 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(opportunity.startDate).toLocaleDateString('ar-SA')} {opportunity.endDate && <>- {new Date(opportunity.endDate).toLocaleDateString('ar-SA')}</>}</span>
                      </div>
                      {(opportunity as any).location && (
                        <div className="inline-flex items-center gap-2 rounded-md bg-slate-50 px-2 py-1 text-slate-700 dark:bg-slate-900/30 dark:text-slate-300">
                          <MapPin className="h-4 w-4" />
                          <span>{(opportunity as any).location}</span>
                        </div>
                      )}
                      {((opportunity as any).hours || (opportunity as any).hoursRequired || (opportunity as any).requiredHours) && (
                        <div className="inline-flex items-center gap-2 rounded-md bg-slate-50 px-2 py-1 text-slate-700 dark:bg-slate-900/30 dark:text-slate-300">
                          <Clock className="h-4 w-4" />
                          <span>{(opportunity as any).hours || (opportunity as any).hoursRequired || (opportunity as any).requiredHours} ساعة</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle className={`h-4 w-4 ${status === 'active' ? 'text-green-600' : status === 'upcoming' ? 'text-blue-600' : 'text-gray-400'}`} />
                        <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                          status === 'active' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' :
                          status === 'upcoming' ? 'bg-sky-50 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300' :
                          'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
                        }`} data-testid={`opportunity-${opportunity.id}-status`}>
                          {status === 'active' ? 'متاح للتقديم' : status === 'upcoming' ? 'قريباً' : 'انتهت المدة'}
                        </span>
                      </div>
                      
                      <div className="flex gap-2">
                        <Link href={`/opportunities/${opportunity.id}`}>
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="border-teal-200 text-teal-700 hover:bg-teal-50 dark:border-teal-800 dark:text-teal-300 dark:hover:bg-teal-900/20"
                            data-testid={`button-view-opportunity-${opportunity.id}`}
                          >
                            {t('common.viewDetails')}
                          </Button>
                        </Link>
                        
                        {user?.role === 'volunteer' && status !== 'ended' && (
                          <Button
                            size="sm"
                            className="bg-teal-600 hover:bg-teal-700 text-white"
                            onClick={() => handleApply(opportunity.id)}
                            disabled={applyMutation.isPending}
                            data-testid={`button-apply-opportunity-${opportunity.id}`}
                          >
                            {t('actions.apply')}
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
}