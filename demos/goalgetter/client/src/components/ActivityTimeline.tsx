import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useTranslation } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/use-auth';
import { useRoleTheme, getRoleGradientClasses } from '@/hooks/use-role-theme';
import { cn } from '@/lib/utils';
import { 
  Activity,
  Clock, 
  CheckCircle2,
  XCircle,
  Award,
  Target,
  FileText,
  Calendar,
  Users,
  TrendingUp,
  Star,
  Heart,
  Zap,
  Trophy,
  BookOpen,
  ArrowRight,
  Plus
} from 'lucide-react';
import { applicationsApi } from '@/api/applications';
import { hourLogsApi } from '@/api/hourlogs';
import { certificatesApi } from '@/api/certificates';
import { opportunitiesApi } from '@/api/opportunities';
import { format, formatDistanceToNow, differenceInDays, parseISO } from 'date-fns';

interface TimelineActivity {
  id: string;
  type: 'application_submitted' | 'application_accepted' | 'application_rejected' | 
        'hours_logged' | 'hours_approved' | 'certificate_earned' | 'goal_set' | 
        'goal_completed' | 'achievement_unlocked' | 'opportunity_started' | 'opportunity_completed';
  title: string;
  description: string;
  timestamp: string;
  relatedData?: any;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgColor: string;
  importance: 'high' | 'medium' | 'low';
}

const activityConfig = {
  application_submitted: {
    icon: FileText,
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50 dark:bg-blue-950/20',
    importance: 'medium' as const
  },
  application_accepted: {
    icon: CheckCircle2,
    color: 'from-green-500 to-green-600',
    bgColor: 'bg-green-50 dark:bg-green-950/20',
    importance: 'high' as const
  },
  application_rejected: {
    icon: XCircle,
    color: 'from-red-500 to-red-600',
    bgColor: 'bg-red-50 dark:bg-red-950/20',
    importance: 'medium' as const
  },
  hours_logged: {
    icon: Clock,
    color: 'from-orange-500 to-yellow-500',
    bgColor: 'bg-orange-50 dark:bg-orange-950/20',
    importance: 'medium' as const
  },
  hours_approved: {
    icon: CheckCircle2,
    color: 'from-emerald-500 to-emerald-600',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/20',
    importance: 'high' as const
  },
  certificate_earned: {
    icon: Award,
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50 dark:bg-purple-950/20',
    importance: 'high' as const
  },
  goal_set: {
    icon: Target,
    color: 'from-indigo-500 to-indigo-600',
    bgColor: 'bg-indigo-50 dark:bg-indigo-950/20',
    importance: 'low' as const
  },
  goal_completed: {
    icon: Trophy,
    color: 'from-yellow-500 to-amber-500',
    bgColor: 'bg-yellow-50 dark:bg-yellow-950/20',
    importance: 'high' as const
  },
  achievement_unlocked: {
    icon: Star,
    color: 'from-pink-500 to-rose-500',
    bgColor: 'bg-pink-50 dark:bg-pink-950/20',
    importance: 'high' as const
  },
  opportunity_started: {
    icon: Calendar,
    color: 'from-cyan-500 to-blue-500',
    bgColor: 'bg-cyan-50 dark:bg-cyan-950/20',
    importance: 'medium' as const
  },
  opportunity_completed: {
    icon: CheckCircle2,
    color: 'from-teal-500 to-green-500',
    bgColor: 'bg-teal-50 dark:bg-teal-950/20',
    importance: 'high' as const
  }
};

const TimelineItem = ({ activity, index }: { activity: TimelineActivity; index: number }) => {
  const { isStudentTheme } = useRoleTheme();
  const config = activityConfig[activity.type];
  const IconComponent = config.icon;

  const isImportant = config.importance === 'high';
  const isRecent = differenceInDays(new Date(), parseISO(activity.timestamp)) <= 7;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="relative"
    >
      {/* Timeline Line */}
      <div className={cn(
        'absolute left-6 top-12 bottom-0 w-0.5 bg-border',
        index === 0 && 'top-16' // Start timeline line below first icon
      )} />

      <div className="flex items-start space-x-4 pb-6">
        {/* Timeline Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: index * 0.1 + 0.2, type: "spring", stiffness: 260, damping: 20 }}
          className={cn(
            'relative z-10 p-3 rounded-full shadow-lg',
            `bg-gradient-to-r ${config.color}`,
            isImportant && 'ring-2 ring-offset-2',
            isImportant && isStudentTheme && 'ring-primary ring-offset-background'
          )}
        >
          <IconComponent className="h-5 w-5 text-white" />
          {isRecent && (
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full"
            />
          )}
        </motion.div>

        {/* Activity Content */}
        <div className="flex-1">
          <motion.div
            whileHover={{ y: -2 }}
            className={cn(
              'p-4 rounded-lg border transition-all duration-200',
              config.bgColor,
              isImportant && 'border-2',
              isImportant && isStudentTheme && 'border-primary/30 shadow-lg shadow-primary/10',
              !isImportant && 'border-border hover:shadow-md'
            )}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="space-y-1">
                <h4 className={cn(
                  'font-semibold text-foreground',
                  isImportant && 'text-lg'
                )}>
                  {activity.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {activity.description}
                </p>
              </div>
              
              <div className="flex flex-col items-end space-y-1">
                <Badge 
                  variant={isImportant ? "default" : "secondary"}
                  className={cn(
                    'text-xs',
                    isImportant && isStudentTheme && 'bg-gradient-to-r from-primary to-accent text-primary-foreground'
                  )}
                >
                  {config.importance}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {formatDistanceToNow(parseISO(activity.timestamp), { addSuffix: true })}
                </span>
              </div>
            </div>

            {/* Additional Details */}
            {activity.relatedData && (
              <div className="mt-3 p-2 rounded bg-muted/30">
                <div className="text-xs text-muted-foreground space-y-1">
                  {activity.relatedData.opportunity && (
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-3 w-3" />
                      <span>{activity.relatedData.opportunity}</span>
                    </div>
                  )}
                  {activity.relatedData.hours && (
                    <div className="flex items-center space-x-2">
                      <Clock className="h-3 w-3" />
                      <span>{activity.relatedData.hours} hours</span>
                    </div>
                  )}
                  {activity.relatedData.points && (
                    <div className="flex items-center space-x-2">
                      <Star className="h-3 w-3" />
                      <span>+{activity.relatedData.points} points</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Celebration Animation for Important Activities */}
            {isImportant && activity.type === 'achievement_unlocked' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.5 }}
                className="mt-3 p-2 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20 rounded-lg border border-yellow-200 dark:border-yellow-800"
              >
                <div className="flex items-center justify-center space-x-2 text-yellow-700 dark:text-yellow-400">
                  <Trophy className="h-4 w-4" />
                  <span className="text-sm font-medium">🎉 Achievement Unlocked!</span>
                  <Trophy className="h-4 w-4" />
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

const ActivitySummary = ({ activities }: { activities: TimelineActivity[] }) => {
  const { isStudentTheme } = useRoleTheme();
  
  const thisWeek = activities.filter(activity => 
    differenceInDays(new Date(), parseISO(activity.timestamp)) <= 7
  ).length;
  
  const thisMonth = activities.filter(activity => 
    differenceInDays(new Date(), parseISO(activity.timestamp)) <= 30
  ).length;

  const achievements = activities.filter(activity => 
    activity.type === 'achievement_unlocked' || activity.type === 'certificate_earned'
  ).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-1 sm:grid-cols-3 gap-4"
    >
      <div className={cn(
        'p-4 rounded-lg border text-center',
        isStudentTheme 
          ? 'bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/20 dark:to-blue-950/10 border-blue-200 dark:border-blue-800'
          : 'bg-card border-border'
      )}>
        <div className={cn(
          'text-2xl font-bold mb-1',
          isStudentTheme && 'text-blue-600 dark:text-blue-400'
        )}>
          {thisWeek}
        </div>
        <p className="text-sm text-muted-foreground">This Week</p>
      </div>
      
      <div className={cn(
        'p-4 rounded-lg border text-center',
        isStudentTheme 
          ? 'bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/20 dark:to-green-950/10 border-green-200 dark:border-green-800'
          : 'bg-card border-border'
      )}>
        <div className={cn(
          'text-2xl font-bold mb-1',
          isStudentTheme && 'text-green-600 dark:text-green-400'
        )}>
          {thisMonth}
        </div>
        <p className="text-sm text-muted-foreground">This Month</p>
      </div>
      
      <div className={cn(
        'p-4 rounded-lg border text-center',
        isStudentTheme 
          ? 'bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/20 dark:to-purple-950/10 border-purple-200 dark:border-purple-800'
          : 'bg-card border-border'
      )}>
        <div className={cn(
          'text-2xl font-bold mb-1',
          isStudentTheme && 'text-purple-600 dark:text-purple-400'
        )}>
          {achievements}
        </div>
        <p className="text-sm text-muted-foreground">Achievements</p>
      </div>
    </motion.div>
  );
};

export function ActivityTimeline() {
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
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-20" />
          ))}
        </div>
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex space-x-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <Skeleton className="h-20 flex-1" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Create timeline activities from real data
  const timelineActivities: TimelineActivity[] = [];

  // Add application activities
  applications.forEach((app: any) => {
    const opportunity = opportunities.find((opp: any) => opp.id === app.opportunityId);
    
    timelineActivities.push({
      id: `app-${app.id}`,
      type: 'application_submitted',
      title: 'Application Submitted',
      description: `Applied to "${opportunity?.title || 'Volunteer Opportunity'}"`,
      timestamp: app.appliedAt,
      relatedData: {
        opportunity: opportunity?.title,
        organization: opportunity?.organization
      },
      icon: activityConfig.application_submitted.icon,
      color: activityConfig.application_submitted.color,
      bgColor: activityConfig.application_submitted.bgColor,
      importance: activityConfig.application_submitted.importance
    });

    if (app.status === 'accepted') {
      timelineActivities.push({
        id: `app-accepted-${app.id}`,
        type: 'application_accepted',
        title: 'Application Accepted! 🎉',
        description: `Your application to "${opportunity?.title || 'Volunteer Opportunity'}" was accepted`,
        timestamp: new Date(app.appliedAt).toISOString(), // Mock acceptance date
        relatedData: {
          opportunity: opportunity?.title,
          organization: opportunity?.organization
        },
        icon: activityConfig.application_accepted.icon,
        color: activityConfig.application_accepted.color,
        bgColor: activityConfig.application_accepted.bgColor,
        importance: activityConfig.application_accepted.importance
      });
    }
  });

  // Add hour log activities
  hourLogs.forEach((log: any) => {
    const opportunity = opportunities.find((opp: any) => opp.id === log.opportunityId);
    
    timelineActivities.push({
      id: `hour-${log.id}`,
      type: 'hours_logged',
      title: 'Volunteer Hours Logged',
      description: log.description || `Logged ${log.hours} hours of volunteer service`,
      timestamp: log.createdAt || log.date,
      relatedData: {
        hours: log.hours,
        opportunity: opportunity?.title
      },
      icon: activityConfig.hours_logged.icon,
      color: activityConfig.hours_logged.color,
      bgColor: activityConfig.hours_logged.bgColor,
      importance: activityConfig.hours_logged.importance
    });

    if (log.status === 'approved') {
      timelineActivities.push({
        id: `hour-approved-${log.id}`,
        type: 'hours_approved',
        title: 'Hours Approved! ✅',
        description: `Your ${log.hours} volunteer hours have been approved`,
        timestamp: new Date(log.createdAt || log.date).toISOString(), // Mock approval date
        relatedData: {
          hours: log.hours,
          opportunity: opportunity?.title
        },
        icon: activityConfig.hours_approved.icon,
        color: activityConfig.hours_approved.color,
        bgColor: activityConfig.hours_approved.bgColor,
        importance: activityConfig.hours_approved.importance
      });
    }
  });

  // Add certificate activities
  certificates.forEach((cert: any) => {
    const opportunity = opportunities.find((opp: any) => opp.id === cert.opportunityId);
    
    timelineActivities.push({
      id: `cert-${cert.id}`,
      type: 'certificate_earned',
      title: 'Certificate Earned! 🏆',
      description: `Received certificate: "${cert.title}"`,
      timestamp: cert.issuedAt,
      relatedData: {
        opportunity: opportunity?.title,
        points: 100 // Mock points for certificate
      },
      icon: activityConfig.certificate_earned.icon,
      color: activityConfig.certificate_earned.color,
      bgColor: activityConfig.certificate_earned.bgColor,
      importance: activityConfig.certificate_earned.importance
    });
  });

  // Add mock achievement activities
  const totalHours = hourLogs
    .filter((log: any) => log.status === 'approved')
    .reduce((sum: number, log: any) => sum + (log.hours || 0), 0);

  if (totalHours >= 25) {
    timelineActivities.push({
      id: 'achievement-hours-25',
      type: 'achievement_unlocked',
      title: 'Achievement Unlocked: Time Contributor',
      description: 'Completed 25+ volunteer hours',
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
      relatedData: {
        hours: totalHours,
        points: 100
      },
      icon: activityConfig.achievement_unlocked.icon,
      color: activityConfig.achievement_unlocked.color,
      bgColor: activityConfig.achievement_unlocked.bgColor,
      importance: activityConfig.achievement_unlocked.importance
    });
  }

  if (applications.length >= 1) {
    timelineActivities.push({
      id: 'achievement-first-app',
      type: 'achievement_unlocked',
      title: 'Achievement Unlocked: First Steps',
      description: 'Submitted your first volunteer application',
      timestamp: applications[0]?.appliedAt || new Date().toISOString(),
      relatedData: {
        points: 50
      },
      icon: activityConfig.achievement_unlocked.icon,
      color: activityConfig.achievement_unlocked.color,
      bgColor: activityConfig.achievement_unlocked.bgColor,
      importance: activityConfig.achievement_unlocked.importance
    });
  }

  // Sort activities by timestamp (most recent first)
  const sortedActivities = timelineActivities.sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  ).slice(0, 15); // Show last 15 activities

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
              <Activity className="h-7 w-7 text-primary" />
              Recent Activity
            </h3>
            <p className="text-muted-foreground mt-1">
              Your volunteer journey timeline and recent achievements
            </p>
          </div>
          
          <div className="text-right">
            <div className={cn(
              'text-3xl font-bold',
              isStudentTheme && 'bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent'
            )}>
              {sortedActivities.length}
            </div>
            <p className="text-sm text-muted-foreground">Activities</p>
          </div>
        </div>
      </motion.div>

      {/* Activity Summary */}
      <ActivitySummary activities={sortedActivities} />

      {/* Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            Activity Timeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          {sortedActivities.length > 0 ? (
            <div className="space-y-0">
              {sortedActivities.map((activity, index) => (
                <TimelineItem key={activity.id} activity={activity} index={index} />
              ))}
              
              {/* Timeline End */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: sortedActivities.length * 0.1 + 0.5 }}
                className="flex items-center space-x-4 pt-4"
              >
                <div className="p-2 rounded-full bg-muted">
                  <Plus className="h-4 w-4 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground italic">
                  Start your volunteer journey to see more activities here!
                </p>
              </motion.div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-8"
            >
              <Activity className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
              <h4 className="text-lg font-semibold text-muted-foreground mb-2">
                No Activities Yet
              </h4>
              <p className="text-sm text-muted-foreground mb-4">
                Start volunteering to build your activity timeline
              </p>
              <Button variant="outline">
                <ArrowRight className="h-4 w-4 mr-2" />
                Browse Opportunities
              </Button>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}