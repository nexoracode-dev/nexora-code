import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { useTranslation } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/use-auth';
import { useRoleTheme, getRoleGradientClasses, getRolePrimaryGradient } from '@/hooks/use-role-theme';
import { cn } from '@/lib/utils';
import { 
  Calendar,
  Clock, 
  MapPin, 
  Users, 
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Filter,
  Search,
  Bell,
  Star,
  Target,
  BookOpen,
  Heart,
  Shield,
  Zap,
  Award
} from 'lucide-react';
import { opportunitiesApi } from '@/api/opportunities';
import { applicationsApi } from '@/api/applications';
import { format, isToday, isTomorrow, isThisWeek, addDays, differenceInDays } from 'date-fns';

interface OpportunityCard {
  id: number;
  title: string;
  organization: string;
  description: string;
  startDate: string;
  endDate?: string;
  category: string;
  location: string;
  requiredHours: number;
  maxVolunteers: number;
  applicationDeadline?: string;
  isApplied: boolean;
  applicationStatus?: 'pending' | 'accepted' | 'rejected';
  isUrgent?: boolean;
  priority: 'high' | 'medium' | 'low';
  daysUntilStart: number;
  daysUntilDeadline?: number;
}

interface DeadlineAlert {
  id: string;
  title: string;
  type: 'application' | 'start' | 'end';
  date: string;
  opportunityId: number;
  urgency: 'critical' | 'warning' | 'info';
  daysRemaining: number;
}

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  training: BookOpen,
  environmental: Heart,
  legal: Shield,
  educational: BookOpen,
  healthcare: Heart,
  social: Users,
  cultural: Star,
  sports: Target,
  humanitarian: Heart,
  safety: Shield,
  technical: Zap,
  default: Calendar
};

const categoryColors: Record<string, string> = {
  training: 'from-blue-500 to-blue-600',
  environmental: 'from-green-500 to-green-600',
  legal: 'from-purple-500 to-purple-600',
  educational: 'from-indigo-500 to-indigo-600',
  healthcare: 'from-red-500 to-red-600',
  social: 'from-pink-500 to-pink-600',
  cultural: 'from-yellow-500 to-yellow-600',
  sports: 'from-orange-500 to-orange-600',
  humanitarian: 'from-teal-500 to-teal-600',
  safety: 'from-gray-500 to-gray-600',
  technical: 'from-cyan-500 to-cyan-600',
  default: 'from-blue-500 to-blue-600'
};

const OpportunityCard = ({ opportunity, index }: { opportunity: OpportunityCard; index: number }) => {
  const { isStudentTheme } = useRoleTheme();
  const IconComponent = categoryIcons[opportunity.category] || categoryIcons.default;
  const categoryColor = categoryColors[opportunity.category] || categoryColors.default;

  const getUrgencyBadge = () => {
    if (opportunity.daysUntilStart <= 1) {
      return { text: 'Starting Soon!', color: 'bg-red-500 text-white' };
    }
    if (opportunity.daysUntilDeadline && opportunity.daysUntilDeadline <= 2) {
      return { text: 'Deadline Soon!', color: 'bg-orange-500 text-white' };
    }
    if (opportunity.isUrgent) {
      return { text: 'Urgent', color: 'bg-yellow-500 text-white' };
    }
    return null;
  };

  const urgencyBadge = getUrgencyBadge();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="group"
    >
      <Card className={cn(
        'relative overflow-hidden transition-all duration-300 hover:shadow-xl',
        isStudentTheme 
          ? 'border-primary/10 bg-gradient-to-br from-card to-card/95 hover:shadow-primary/15'
          : 'border-border hover:shadow-lg',
        opportunity.isApplied && 'border-blue-300 bg-blue-50/50 dark:bg-blue-950/20'
      )}>
        {/* Urgency Banner */}
        {urgencyBadge && (
          <div className={cn(
            'absolute top-0 right-0 px-3 py-1 text-xs font-medium rounded-bl-lg',
            urgencyBadge.color
          )}>
            {urgencyBadge.text}
          </div>
        )}

        {/* Applied Status Indicator */}
        {opportunity.isApplied && (
          <div className="absolute top-2 left-2">
            <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-200">
              {opportunity.applicationStatus === 'accepted' && <CheckCircle2 className="h-3 w-3 mr-1" />}
              {opportunity.applicationStatus === 'pending' && <Clock className="h-3 w-3 mr-1" />}
              {opportunity.applicationStatus === 'rejected' && <AlertCircle className="h-3 w-3 mr-1" />}
              {opportunity.applicationStatus || 'Applied'}
            </Badge>
          </div>
        )}

        <CardHeader className={cn(
          'pb-3',
          `bg-gradient-to-r ${categoryColor} bg-opacity-5`
        )}>
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className={cn(
                  'p-3 rounded-full shadow-lg',
                  `bg-gradient-to-r ${categoryColor}`
                )}
              >
                <IconComponent className="h-6 w-6 text-white" />
              </motion.div>
              
              <div className="space-y-1">
                <CardTitle className="text-lg font-bold text-foreground">
                  {opportunity.title}
                </CardTitle>
                <p className="text-sm font-medium text-muted-foreground">
                  {opportunity.organization}
                </p>
                <Badge variant="outline" className="text-xs">
                  {opportunity.category}
                </Badge>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground line-clamp-2">
            {opportunity.description}
          </p>

          {/* Key Details */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">
                {format(new Date(opportunity.startDate), 'MMM dd')}
                {opportunity.endDate && ` - ${format(new Date(opportunity.endDate), 'MMM dd')}`}
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">
                {opportunity.requiredHours} hours
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground truncate">
                {opportunity.location}
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">
                {opportunity.maxVolunteers} spots
              </span>
            </div>
          </div>

          {/* Deadline Info */}
          {opportunity.applicationDeadline && (
            <div className={cn(
              'p-3 rounded-lg border text-sm',
              opportunity.daysUntilDeadline && opportunity.daysUntilDeadline <= 3
                ? 'bg-red-50 border-red-200 text-red-700 dark:bg-red-950/20 dark:border-red-800 dark:text-red-400'
                : 'bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-950/20 dark:border-blue-800 dark:text-blue-400'
            )}>
              <div className="flex items-center space-x-2">
                <Bell className="h-4 w-4" />
                <span className="font-medium">
                  Application Deadline: {format(new Date(opportunity.applicationDeadline), 'MMM dd, yyyy')}
                </span>
              </div>
              {opportunity.daysUntilDeadline !== undefined && (
                <p className="text-xs mt-1">
                  {opportunity.daysUntilDeadline === 0 
                    ? 'Due today!'
                    : opportunity.daysUntilDeadline === 1
                      ? 'Due tomorrow!'
                      : `${opportunity.daysUntilDeadline} days remaining`
                  }
                </p>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2">
            {!opportunity.isApplied ? (
              <Button 
                className={cn(
                  'flex-1 gap-2',
                  isStudentTheme && getRolePrimaryGradient('student')
                )}
                size="sm"
              >
                <Target className="h-4 w-4" />
                Apply Now
              </Button>
            ) : (
              <Button variant="outline" className="flex-1 gap-2" size="sm">
                <CheckCircle2 className="h-4 w-4" />
                View Application
              </Button>
            )}
            
            <Button variant="ghost" size="sm">
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const DeadlineAlert = ({ alert, index }: { alert: DeadlineAlert; index: number }) => {
  const { isStudentTheme } = useRoleTheme();
  
  const getAlertStyle = () => {
    switch (alert.urgency) {
      case 'critical':
        return 'border-red-300 bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400';
      case 'warning':
        return 'border-orange-300 bg-orange-50 dark:bg-orange-950/20 text-orange-700 dark:text-orange-400';
      default:
        return 'border-blue-300 bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-400';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className={cn(
        'p-3 rounded-lg border text-sm flex items-center justify-between',
        getAlertStyle()
      )}
    >
      <div className="flex items-center space-x-3">
        {alert.urgency === 'critical' && <AlertCircle className="h-4 w-4 text-red-500" />}
        {alert.urgency === 'warning' && <Clock className="h-4 w-4 text-orange-500" />}
        {alert.urgency === 'info' && <Bell className="h-4 w-4 text-blue-500" />}
        
        <div>
          <p className="font-medium">{alert.title}</p>
          <p className="text-xs opacity-80">
            {alert.daysRemaining === 0 
              ? 'Today!'
              : alert.daysRemaining === 1
                ? 'Tomorrow'
                : `${alert.daysRemaining} days`
            }
          </p>
        </div>
      </div>
      
      <Badge variant="outline" className="text-xs">
        {alert.type}
      </Badge>
    </motion.div>
  );
};

export function UpcomingOpportunities() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { userRole, isStudentTheme } = useRoleTheme();

  // Fetch opportunities and applications
  const { data: opportunities = [], isLoading: opportunitiesLoading } = useQuery({
    queryKey: ['/api/opportunities']
  });

  const { data: applications = [], isLoading: applicationsLoading } = useQuery({
    queryKey: ['/api/applications'],
    enabled: !!user && user.role === 'volunteer'
  });

  const isLoading = opportunitiesLoading || applicationsLoading;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-32 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-80" />
          ))}
        </div>
      </div>
    );
  }

  const currentDate = new Date();
  
  // Process opportunities data
  const processedOpportunities: OpportunityCard[] = opportunities
    .filter((opp: any) => {
      const startDate = new Date(opp.startDate);
      return opp.isActive && startDate >= currentDate; // Only future/current opportunities
    })
    .map((opp: any) => {
      const startDate = new Date(opp.startDate);
      const daysUntilStart = differenceInDays(startDate, currentDate);
      
      // Check if user has applied
      const userApplication = applications.find((app: any) => app.opportunityId === opp.id);
      
      // Mock application deadline (7 days before start date)
      const applicationDeadline = addDays(startDate, -7);
      const daysUntilDeadline = differenceInDays(applicationDeadline, currentDate);

      return {
        id: opp.id,
        title: opp.title,
        organization: opp.organization,
        description: opp.description,
        startDate: opp.startDate,
        endDate: opp.endDate,
        category: opp.category,
        location: opp.location,
        requiredHours: opp.requiredHours,
        maxVolunteers: opp.maxVolunteers,
        applicationDeadline: applicationDeadline.toISOString(),
        isApplied: !!userApplication,
        applicationStatus: userApplication?.status,
        isUrgent: opp.isUrgent,
        priority: daysUntilStart <= 3 ? 'high' : daysUntilStart <= 7 ? 'medium' : 'low',
        daysUntilStart,
        daysUntilDeadline: daysUntilDeadline >= 0 ? daysUntilDeadline : undefined
      };
    })
    .sort((a, b) => a.daysUntilStart - b.daysUntilStart); // Sort by proximity

  // Create deadline alerts
  const deadlineAlerts: DeadlineAlert[] = processedOpportunities
    .filter(opp => 
      (opp.daysUntilDeadline !== undefined && opp.daysUntilDeadline <= 7 && !opp.isApplied) ||
      (opp.daysUntilStart <= 3)
    )
    .map((opp, index) => {
      if (opp.daysUntilDeadline !== undefined && opp.daysUntilDeadline <= 7 && !opp.isApplied) {
        return {
          id: `deadline-${opp.id}`,
          title: `Application deadline for "${opp.title}"`,
          type: 'application' as const,
          date: opp.applicationDeadline!,
          opportunityId: opp.id,
          urgency: opp.daysUntilDeadline <= 1 ? 'critical' : 'warning' as const,
          daysRemaining: opp.daysUntilDeadline
        };
      } else {
        return {
          id: `start-${opp.id}`,
          title: `"${opp.title}" starts soon`,
          type: 'start' as const,
          date: opp.startDate,
          opportunityId: opp.id,
          urgency: opp.daysUntilStart <= 1 ? 'critical' : 'warning' as const,
          daysRemaining: opp.daysUntilStart
        };
      }
    })
    .sort((a, b) => a.daysRemaining - b.daysRemaining);

  // Filter opportunities for different tabs
  const urgentOpportunities = processedOpportunities.filter(opp => 
    opp.priority === 'high' || (opp.daysUntilDeadline !== undefined && opp.daysUntilDeadline <= 3)
  );
  
  const thisWeekOpportunities = processedOpportunities.filter(opp => 
    opp.daysUntilStart <= 7
  );

  const appliedOpportunities = processedOpportunities.filter(opp => opp.isApplied);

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
              <Calendar className="h-7 w-7 text-primary" />
              Upcoming Opportunities
            </h3>
            <p className="text-muted-foreground mt-1">
              Discover volunteer opportunities and track important deadlines
            </p>
          </div>
          
          <div className="text-right">
            <div className={cn(
              'text-3xl font-bold',
              isStudentTheme && 'bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent'
            )}>
              {processedOpportunities.length}
            </div>
            <p className="text-sm text-muted-foreground">Available</p>
          </div>
        </div>
      </motion.div>

      {/* Deadline Alerts */}
      {deadlineAlerts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-3"
        >
          <h4 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <Bell className="h-5 w-5 text-orange-500" />
            Important Deadlines ({deadlineAlerts.length})
          </h4>
          
          <div className="space-y-2">
            {deadlineAlerts.map((alert, index) => (
              <DeadlineAlert key={alert.id} alert={alert} index={index} />
            ))}
          </div>
        </motion.div>
      )}

      {/* Opportunities Tabs */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList className={cn(
          'grid grid-cols-4 w-full',
          isStudentTheme && 'bg-primary/10 border border-primary/20'
        )}>
          <TabsTrigger value="all" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            All ({processedOpportunities.length})
          </TabsTrigger>
          <TabsTrigger value="urgent" className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4" />
            Urgent ({urgentOpportunities.length})
          </TabsTrigger>
          <TabsTrigger value="week" className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            This Week ({thisWeekOpportunities.length})
          </TabsTrigger>
          <TabsTrigger value="applied" className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            Applied ({appliedOpportunities.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {processedOpportunities.map((opportunity, index) => (
            <OpportunityCard key={opportunity.id} opportunity={opportunity} index={index} />
          ))}
        </TabsContent>

        <TabsContent value="urgent" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {urgentOpportunities.map((opportunity, index) => (
            <OpportunityCard key={opportunity.id} opportunity={opportunity} index={index} />
          ))}
        </TabsContent>

        <TabsContent value="week" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {thisWeekOpportunities.map((opportunity, index) => (
            <OpportunityCard key={opportunity.id} opportunity={opportunity} index={index} />
          ))}
        </TabsContent>

        <TabsContent value="applied" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {appliedOpportunities.map((opportunity, index) => (
            <OpportunityCard key={opportunity.id} opportunity={opportunity} index={index} />
          ))}
        </TabsContent>
      </Tabs>

      {/* Empty State */}
      {processedOpportunities.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center py-12"
        >
          <Calendar className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-semibold text-muted-foreground mb-2">
            No Upcoming Opportunities
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            Check back later for new volunteer opportunities
          </p>
          <Button variant="outline">
            <Search className="h-4 w-4 mr-2" />
            Browse All Opportunities
          </Button>
        </motion.div>
      )}
    </div>
  );
}