import { useState, useMemo } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Layout } from '@/components/Layout';
import { useTranslation } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/use-auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { certificatesApi } from '@/api/certificates';
import { volunteersApi } from '@/api/volunteers';
import { Plus, Award, User, Calendar, Download, Trash2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { queryClient } from '@/lib/queryClient';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { 
  EnhancedSearch, 
  SearchFilters, 
  FilterOption, 
  SortOption 
} from '@/components/ui/enhanced-search';

const createCertificateSchema = z.object({
  volunteerId: z.number().min(1, 'Volunteer is required'),
  title: z.string().min(1, 'Title is required'),
});

export default function CertificatesList() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    searchQuery: '',
    filters: {},
    sortBy: undefined,
    sortDirection: 'desc' // Default to newest first
  });

  const { data: certificates, isLoading: certificatesLoading } = useQuery({
    queryKey: ['/api/certificates'],
    queryFn: certificatesApi.getAll,
  });

  const { data: volunteers, isLoading: volunteersLoading } = useQuery({
    queryKey: ['/api/volunteers'],
    queryFn: volunteersApi.getAll,
  });

  const form = useForm({
    resolver: zodResolver(createCertificateSchema),
    defaultValues: {
      volunteerId: 0,
      title: '',
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: z.infer<typeof createCertificateSchema>) =>
      certificatesApi.create(data),
    onSuccess: () => {
      toast({
        title: t('common.success'),
        description: 'Certificate issued successfully!',
      });
      queryClient.invalidateQueries({ queryKey: ['/api/certificates'] });
      setIsDialogOpen(false);
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: t('common.error'),
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: z.infer<typeof createCertificateSchema>) => {
    createMutation.mutate(data);
  };

  // Enhanced filtering logic
  const filteredCertificates = useMemo(() => {
    let filtered = certificates || [];

    // Search query filtering
    if (searchFilters.searchQuery) {
      const query = searchFilters.searchQuery.toLowerCase();
      filtered = filtered.filter(cert =>
        cert.id.toString().includes(query) ||
        cert.title.toLowerCase().includes(query) ||
        cert.volunteerId.toString().includes(query) ||
        new Date(cert.issuedAt).toLocaleDateString().toLowerCase().includes(query)
      );
    }

    // Apply filters
    Object.entries(searchFilters.filters).forEach(([key, value]) => {
      if (value && value !== 'all') {
        switch (key) {
          case 'volunteer':
            filtered = filtered.filter(cert => cert.volunteerId.toString() === value);
            break;
          case 'timeframe':
            const now = new Date();
            
            if (value === 'today') {
              const today = new Date();
              today.setHours(0, 0, 0, 0);
              const tomorrow = new Date(today);
              tomorrow.setDate(tomorrow.getDate() + 1);
              
              filtered = filtered.filter(cert => {
                const certDate = new Date(cert.issuedAt);
                return certDate >= today && certDate < tomorrow;
              });
            } else if (value === 'thisWeek') {
              const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
              filtered = filtered.filter(cert => new Date(cert.issuedAt) >= oneWeekAgo);
            } else if (value === 'thisMonth') {
              const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
              filtered = filtered.filter(cert => new Date(cert.issuedAt) >= oneMonthAgo);
            }
            break;
          case 'titleType':
            if (value === 'achievement') {
              filtered = filtered.filter(cert => 
                cert.title.toLowerCase().includes('achievement') ||
                cert.title.toLowerCase().includes('award') ||
                cert.title.toLowerCase().includes('excellence')
              );
            } else if (value === 'completion') {
              filtered = filtered.filter(cert => 
                cert.title.toLowerCase().includes('completion') ||
                cert.title.toLowerCase().includes('certificate') ||
                cert.title.toLowerCase().includes('program')
              );
            } else if (value === 'participation') {
              filtered = filtered.filter(cert => 
                cert.title.toLowerCase().includes('participation') ||
                cert.title.toLowerCase().includes('volunteer')
              );
            }
            break;
        }
      }
    });

    // Apply date range filter
    if (searchFilters.dateRange?.from) {
      filtered = filtered.filter(cert => {
        const certDate = new Date(cert.issuedAt);
        return certDate >= searchFilters.dateRange!.from!;
      });
    }
    
    if (searchFilters.dateRange?.to) {
      filtered = filtered.filter(cert => {
        const certDate = new Date(cert.issuedAt);
        const toDate = new Date(searchFilters.dateRange!.to!);
        toDate.setHours(23, 59, 59, 999); // Include full day
        return certDate <= toDate;
      });
    }

    // Apply sorting
    if (searchFilters.sortBy) {
      filtered.sort((a, b) => {
        let aVal: any, bVal: any;
        
        switch (searchFilters.sortBy) {
          case 'issuedAt':
            aVal = new Date(a.issuedAt);
            bVal = new Date(b.issuedAt);
            break;
          case 'title':
            aVal = a.title.toLowerCase();
            bVal = b.title.toLowerCase();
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
      // Default sort by issued date (newest first)
      filtered.sort((a, b) => new Date(b.issuedAt).getTime() - new Date(a.issuedAt).getTime());
    }

    return filtered;
  }, [certificates, searchFilters]);

  // Filter and sort options for EnhancedSearch
  const filterOptions: FilterOption[] = [
    {
      key: 'volunteer',
      label: 'Volunteer',
      options: (volunteers || []).map(volunteer => ({
        value: volunteer.id.toString(),
        label: `Volunteer #${volunteer.id} (User #${volunteer.userId})`
      }))
    },
    {
      key: 'timeframe',
      label: 'Issued',
      options: [
        { value: 'today', label: 'Today' },
        { value: 'thisWeek', label: 'This Week' },
        { value: 'thisMonth', label: 'This Month' }
      ]
    },
    {
      key: 'titleType',
      label: 'Certificate Type',
      options: [
        { value: 'achievement', label: 'Achievement/Award' },
        { value: 'completion', label: 'Completion/Program' },
        { value: 'participation', label: 'Participation/Volunteer' }
      ]
    }
  ];

  const sortOptions: SortOption[] = [
    { key: 'issuedAt', label: 'Issue Date', direction: 'desc' },
    { key: 'title', label: 'Title', direction: 'asc' },
    { key: 'volunteerId', label: 'Volunteer ID', direction: 'asc' },
    { key: 'id', label: 'Certificate ID', direction: 'desc' }
  ];

  const getCertificateIcon = (index: number) => {
    const colors = [
      'bg-amber-100 text-amber-600',
      'bg-blue-100 text-blue-600',
      'bg-green-100 text-green-600',
      'bg-purple-100 text-purple-600',
      'bg-pink-100 text-pink-600',
    ];
    return colors[index % colors.length];
  };

  return (
    <Layout title={t('certificates.title')} description={t('certificates.subtitle')}>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div />
          {/* SECURITY: Admin-only certificate creation */}
          {user?.role === 'admin' && (
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button 
                  className="flex items-center gap-2" 
                  data-testid="button-issue-certificate"
                  title="Issue Certificate (Admin only)"
                >
                  <Plus className="h-4 w-4" />
                  {t('certificates.issue')}
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{t('certificates.issue')}</DialogTitle>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="volunteerId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Volunteer</FormLabel>
                          <FormControl>
                            <select
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value))}
                              className="w-full rounded-lg border border-input px-3 py-2 focus:ring-2 focus:ring-ring focus:border-transparent outline-none"
                              data-testid="select-volunteer"
                            >
                              <option value={0}>Select Volunteer</option>
                              {volunteers?.map((volunteer) => (
                                <option key={volunteer.id} value={volunteer.id}>
                                  Volunteer #{volunteer.id} (User #{volunteer.userId})
                                </option>
                              ))}
                            </select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('form.title')}</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="Enter certificate title"
                              data-testid="input-certificate-title"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="flex justify-end gap-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setIsDialogOpen(false)}
                        data-testid="button-cancel"
                      >
                        {t('actions.cancel')}
                      </Button>
                      <Button
                        type="submit"
                        disabled={createMutation.isPending}
                        data-testid="button-issue"
                      >
                        {t('certificates.issue')}
                      </Button>
                    </div>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          )}
        </div>

        {/* Enhanced Search and Filters */}
        <EnhancedSearch
          placeholder="Search certificates by ID, title, volunteer ID, or issue date..."
          filterOptions={filterOptions}
          sortOptions={sortOptions}
          enableDateFilter={true}
          dateFilterLabel="Issue Date Range"
          onFiltersChange={setSearchFilters}
          defaultFilters={searchFilters}
        />

        {/* Certificates Grid */}
        {certificatesLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <div className="flex justify-between mb-4">
                    <Skeleton className="h-12 w-12 rounded-xl" />
                    <div className="flex gap-2">
                      <Skeleton className="h-6 w-6" />
                      <Skeleton className="h-6 w-6" />
                    </div>
                  </div>
                  <Skeleton className="h-5 w-32 mb-2" />
                  <Skeleton className="h-16 mb-4" />
                  <div className="space-y-3">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                  <Skeleton className="h-10 w-full mt-4" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredCertificates.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground" data-testid="text-no-filtered-certificates">
                {(certificates?.length || 0) === 0 ? t('table.noData') : 'No results match your filters'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCertificates.map((certificate, index) => (
              <Card key={certificate.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getCertificateIcon(index)}`}>
                      <Award className="text-xl" />
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" data-testid={`button-download-certificate-${certificate.id}`}>
                        <Download className="h-4 w-4" />
                      </Button>
                      {/* SECURITY: Admin-only certificate deletion */}
                      {user?.role === 'admin' && (
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          data-testid={`button-delete-certificate-${certificate.id}`}
                          title="Delete Certificate (Admin only)"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>

                  <h3 className="font-semibold mb-2" data-testid={`certificate-${certificate.id}-title`}>
                    {certificate.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Recognition for outstanding volunteer service and contribution to the community
                  </p>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                        <User className="text-primary text-xs" />
                      </div>
                      <span className="text-sm font-medium" data-testid={`certificate-${certificate.id}-volunteer`}>
                        Volunteer #{certificate.volunteerId}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                        <Calendar className="text-primary text-xs" />
                      </div>
                      <span className="text-sm text-muted-foreground" data-testid={`certificate-${certificate.id}-date`}>
                        {new Date(certificate.issuedAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                        <Award className="text-primary text-xs" />
                      </div>
                      <span className="text-sm text-muted-foreground">
                        Official Recognition
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-border">
                    <Button 
                      className="w-full bg-primary/10 text-primary hover:bg-primary/20"
                      data-testid={`button-view-certificate-${certificate.id}`}
                    >
                      View Certificate
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
