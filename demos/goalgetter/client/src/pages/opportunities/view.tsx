import { useQuery, useMutation } from '@tanstack/react-query';
import { useRoute, useLocation } from 'wouter';
import { Layout } from '@/components/Layout';
import { useTranslation } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/use-auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { opportunitiesApi } from '@/api/opportunities';
import { applicationsApi } from '@/api/applications';
import { ArrowLeft, Calendar, Clock, MapPin, Users, Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { queryClient } from '@/lib/queryClient';

export default function ViewOpportunity() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [, params] = useRoute('/opportunities/:id');
  const opportunityId = params?.id ? parseInt(params.id) : 0;

  const { data: opportunity, isLoading } = useQuery({
    queryKey: ['/api/opportunities', opportunityId],
    queryFn: () => opportunitiesApi.getById(opportunityId),
    enabled: !!opportunityId,
  });

  const applyMutation = useMutation({
    mutationFn: async () => {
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
      setLocation('/applications');
    },
    onError: (error: any) => {
      toast({
        title: t('common.error'),
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const goBack = () => {
    setLocation('/opportunities');
  };

  const handleApply = () => {
    applyMutation.mutate();
  };

  if (isLoading) {
    return (
      <Layout title={t('common.loading')} description="">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Skeleton className="h-10 w-10" />
            <div className="flex-1">
              <Skeleton className="h-8 w-64 mb-2" />
              <Skeleton className="h-4 w-96" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <Skeleton className="h-6 w-48" />
                </CardHeader>
                <CardContent className="space-y-4">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </CardContent>
              </Card>
            </div>
            
            <div>
              <Card>
                <CardContent className="p-6 space-y-4">
                  <Skeleton className="h-6 w-32" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-10 w-full" />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!opportunity) {
    return (
      <Layout title={t('common.error')} description="Opportunity not found">
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">Opportunity not found</p>
            <Button onClick={goBack} className="mt-4">
              {t('actions.back')}
            </Button>
          </CardContent>
        </Card>
      </Layout>
    );
  }

  const isActive = new Date(opportunity.startDate) > new Date();

  return (
    <Layout title={opportunity.title} description={opportunity.organization || ""}>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={goBack} data-testid="button-back">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl mb-2" data-testid="text-opportunity-title">
                      {opportunity.title}
                    </CardTitle>
                    {opportunity.organization && (
                      <p className="text-lg text-muted-foreground" data-testid="text-opportunity-organization">
                        {opportunity.organization}
                      </p>
                    )}
                  </div>
                  <Badge variant={isActive ? "default" : "secondary"} data-testid="badge-opportunity-status">
                    {isActive ? t('status.active') : t('status.ended')}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-6">
                  {/* Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span data-testid="text-start-date">
                        Start: {new Date(opportunity.startDate).toLocaleDateString()}
                      </span>
                    </div>
                    
                    {opportunity.endDate && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span data-testid="text-end-date">
                          End: {new Date(opportunity.endDate).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  {opportunity.description && (
                    <div>
                      <h3 className="text-lg font-semibold mb-3">{t('form.description')}</h3>
                      <p className="text-muted-foreground leading-relaxed" data-testid="text-opportunity-description">
                        {opportunity.description}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div>
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Quick Info</h3>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>
                          {new Date(opportunity.startDate).toLocaleDateString()}
                        </span>
                      </div>
                      
                      {opportunity.organization && (
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4" />
                          <span>{opportunity.organization}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Apply Button */}
                  {user?.role === 'volunteer' && isActive && (
                    <Button
                      className="w-full"
                      onClick={handleApply}
                      disabled={applyMutation.isPending}
                      data-testid="button-apply"
                    >
                      {applyMutation.isPending && (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      )}
                      {t('actions.apply')}
                    </Button>
                  )}

                  {/* SECURITY: Admin-only opportunity management */}
                  {user?.role === 'admin' && (
                    <div className="space-y-2">
                      <Button 
                        variant="outline" 
                        className="w-full" 
                        data-testid="button-edit"
                        title="Edit Opportunity (Admin only)"
                      >
                        {t('actions.edit')}
                      </Button>
                      <Button 
                        variant="destructive" 
                        className="w-full" 
                        data-testid="button-delete"
                        title="Delete Opportunity (Admin only)"
                      >
                        {t('actions.delete')}
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
