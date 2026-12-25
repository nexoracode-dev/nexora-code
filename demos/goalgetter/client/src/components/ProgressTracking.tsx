import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useTranslation } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/use-auth';
import { useRoleTheme, getRoleGradientClasses, getRolePrimaryGradient } from '@/hooks/use-role-theme';
import { cn } from '@/lib/utils';
import { 
  Target, 
  Clock, 
  TrendingUp, 
  Award, 
  CheckCircle2, 
  Calendar,
  BarChart3,
  Activity,
  Plus,
  Settings,
  BookOpen,
  Users,
  Heart
} from 'lucide-react';
import { applicationsApi } from '@/api/applications';
import { hourLogsApi } from '@/api/hourlogs';
import { certificatesApi } from '@/api/certificates';
import { opportunitiesApi } from '@/api/opportunities';

interface ProgressGoal {
  id: string;
  title: string;
  description: string;
  currentValue: number;
  targetValue: number;
  unit: string;
  deadline?: string;
  category: 'hours' | 'applications' | 'certificates' | 'opportunities';
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgColor: string;
}

interface ProgressCardProps {
  goal: ProgressGoal;
  index: number;
  onEditGoal?: (goalId: string) => void;
}

const ProgressCard = ({ goal, index, onEditGoal }: ProgressCardProps) => {
  const { userRole, isStudentTheme } = useRoleTheme();
  const IconComponent = goal.icon;
  
  const progressPercentage = Math.min((goal.currentValue / goal.targetValue) * 100, 100);
  const isCompleted = goal.currentValue >= goal.targetValue;
  const daysLeft = goal.deadline ? Math.ceil((new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="group"
    >
      <Card className={cn(
        'relative overflow-hidden transition-all duration-300 hover:shadow-xl',
        isStudentTheme 
          ? 'hover:shadow-primary/15 border-primary/10 bg-gradient-to-br from-card to-card/95'
          : 'hover:shadow-lg border-border/50',
        isCompleted && 'border-green-400/50 bg-gradient-to-br from-green-50/50 to-card dark:from-green-950/20'
      )}>
        {/* Completion Status Indicator */}
        {isCompleted && (
          <div className="absolute top-0 right-0 w-0 h-0 border-l-[40px] border-b-[40px] border-l-green-500 border-b-transparent">
            <div className="absolute -top-7 -right-2 text-white">
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </div>
        )}

        <CardHeader className={cn('pb-3', goal.bgColor)}>
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className={cn(
                  'p-3 rounded-full',
                  `bg-gradient-to-r ${goal.color}`,
                  isCompleted && 'bg-gradient-to-r from-green-500 to-green-600'
                )}
              >
                <IconComponent className="h-6 w-6 text-white" />
              </motion.div>
              
              <div className="space-y-1">
                <CardTitle className={cn(
                  'text-lg font-bold',
                  isCompleted && 'text-green-700 dark:text-green-400'
                )}>
                  {goal.title}
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  {goal.description}
                </p>
                {goal.deadline && (
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>
                      {daysLeft && daysLeft > 0 
                        ? `${daysLeft} days left`
                        : daysLeft === 0 
                          ? 'Due today'
                          : 'Overdue'
                      }
                    </span>
                  </div>
                )}
              </div>
            </div>

            {onEditGoal && (
              <Button
                variant="ghost"
                size="sm"
                className="opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => onEditGoal(goal.id)}
              >
                <Settings className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Progress Overview */}
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-semibold text-foreground">
              {goal.currentValue} / {goal.targetValue} {goal.unit}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <Progress 
              value={progressPercentage} 
              className={cn(
                'h-3 transition-all duration-1000',
                isStudentTheme && '[&>div]:bg-gradient-to-r [&>div]:from-primary [&>div]:to-accent',
                isCompleted && '[&>div]:bg-gradient-to-r [&>div]:from-green-500 [&>div]:to-green-600'
              )}
            />
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">
                {Math.round(progressPercentage)}% Complete
              </span>
              {!isCompleted && goal.targetValue - goal.currentValue > 0 && (
                <span className="text-muted-foreground">
                  {goal.targetValue - goal.currentValue} {goal.unit} remaining
                </span>
              )}
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex justify-center">
            <Badge 
              variant={isCompleted ? "default" : "secondary"} 
              className={cn(
                'text-xs px-3 py-1',
                isCompleted 
                  ? 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700'
                  : progressPercentage >= 75
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
                    : progressPercentage >= 50
                      ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white'
                      : 'bg-gradient-to-r from-blue-500 to-blue-600 text-white'
              )}
            >
              {isCompleted 
                ? '🎉 Completed!' 
                : progressPercentage >= 75 
                  ? '🔥 Almost there!'
                  : progressPercentage >= 50
                    ? '💪 Making progress'
                    : '🚀 Getting started'
              }
            </Badge>
          </div>

          {/* Completion Celebration */}
          {isCompleted && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center p-3 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800"
            >
              <p className="text-sm font-medium text-green-700 dark:text-green-400">
                🎉 Congratulations! Goal achieved!
              </p>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

interface QuickStatsProps {
  title: string;
  value: number;
  change?: number;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  unit?: string;
}

const QuickStat = ({ title, value, change, icon: Icon, color, unit }: QuickStatsProps) => {
  const { isStudentTheme } = useRoleTheme();
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      className={cn(
        'p-4 rounded-lg border transition-all duration-200',
        isStudentTheme 
          ? 'bg-gradient-to-br from-card to-card/90 border-primary/10 hover:border-primary/20'
          : 'bg-card hover:shadow-md'
      )}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className={cn(
            'text-2xl font-bold',
            isStudentTheme && 'bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent'
          )}>
            {value}
            {unit && <span className="text-sm text-muted-foreground ml-1">{unit}</span>}
          </p>
          {change !== undefined && (
            <div className={cn(
              'flex items-center text-xs',
              change >= 0 ? 'text-green-600' : 'text-red-600'
            )}>
              <TrendingUp className={cn(
                'h-3 w-3 mr-1',
                change < 0 && 'rotate-180'
              )} />
              <span>{change >= 0 ? '+' : ''}{change}% this month</span>
            </div>
          )}
        </div>
        <div className={cn(
          'p-3 rounded-full',
          `bg-gradient-to-r ${color}`
        )}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </motion.div>
  );
};

export function ProgressTracking() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { userRole, isStudentTheme } = useRoleTheme();

  // Use existing APIs to get real data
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

  // Calculate current statistics
  const totalHours = hourLogs
    .filter((log: any) => log.status === 'approved')
    .reduce((sum: number, log: any) => sum + (log.hours || 0), 0);
  
  const totalApplications = applications.length;
  const acceptedApplications = applications.filter((app: any) => app.status === 'accepted').length;
  const totalCertificates = certificates.length;
  const activeOpportunities = opportunities.filter((opp: any) => opp.isActive && new Date(opp.endDate) > new Date()).length;

  // Define progress goals (in a real app, these would be fetched from API or set by user)
  const progressGoals: ProgressGoal[] = [
    {
      id: 'monthly-hours',
      title: 'Monthly Hour Goal',
      description: 'Complete 40 volunteer hours this month',
      currentValue: Math.min(totalHours, 40), // Cap at goal for demo
      targetValue: 40,
      unit: 'hours',
      deadline: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).toISOString(),
      category: 'hours',
      icon: Clock,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-950/20'
    },
    {
      id: 'applications-goal',
      title: 'Application Target',
      description: 'Apply to 5 volunteer opportunities',
      currentValue: totalApplications,
      targetValue: 5,
      unit: 'applications',
      deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      category: 'applications',
      icon: Target,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50 dark:bg-green-950/20'
    },
    {
      id: 'certificates-goal',
      title: 'Certificate Collection',
      description: 'Earn 3 volunteer certificates',
      currentValue: totalCertificates,
      targetValue: 3,
      unit: 'certificates',
      category: 'certificates',
      icon: Award,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-950/20'
    },
    {
      id: 'semester-hours',
      title: 'Semester Goal',
      description: 'Complete 120 hours this semester',
      currentValue: totalHours,
      targetValue: 120,
      unit: 'hours',
      deadline: new Date(2024, 11, 31).toISOString(), // End of semester
      category: 'hours',
      icon: BookOpen,
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-950/20'
    }
  ];

  const handleEditGoal = (goalId: string) => {
    // In a real app, this would open a goal editing modal
    console.log('Edit goal:', goalId);
  };

  const handleAddGoal = () => {
    // In a real app, this would open a goal creation modal
    console.log('Add new goal');
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-64 w-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Quick Stats Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <QuickStat
          title="Total Volunteer Hours"
          value={totalHours}
          change={12}
          icon={Clock}
          color="from-blue-500 to-blue-600"
          unit="hrs"
        />
        <QuickStat
          title="Success Rate"
          value={totalApplications > 0 ? Math.round((acceptedApplications / totalApplications) * 100) : 0}
          change={8}
          icon={TrendingUp}
          color="from-green-500 to-green-600"
          unit="%"
        />
        <QuickStat
          title="Certificates Earned"
          value={totalCertificates}
          change={totalCertificates > 0 ? 25 : 0}
          icon={Award}
          color="from-purple-500 to-purple-600"
        />
        <QuickStat
          title="Active Opportunities"
          value={activeOpportunities}
          icon={Heart}
          color="from-red-500 to-pink-500"
        />
      </motion.div>

      {/* Progress Goals Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className={cn(
          'p-6 rounded-lg border',
          getRoleGradientClasses(userRole),
          isStudentTheme && 'bg-gradient-to-br from-primary/5 to-accent/5 border-primary/10'
        )}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
              <BarChart3 className="h-6 w-6 text-primary" />
              Your Progress Goals
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Track your volunteer journey with personalized goals and milestones
            </p>
          </div>
          
          <Button 
            onClick={handleAddGoal}
            className={cn(
              'gap-2',
              isStudentTheme && getRolePrimaryGradient(userRole)
            )}
            size="sm"
          >
            <Plus className="h-4 w-4" />
            Set Goal
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {progressGoals.map((goal, index) => (
            <ProgressCard 
              key={goal.id} 
              goal={goal} 
              index={index}
              onEditGoal={handleEditGoal}
            />
          ))}
        </div>
      </motion.div>

      {/* Overall Progress Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="p-6 bg-gradient-to-br from-card to-card/80 rounded-lg border border-border/50"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Activity className="h-5 w-5 text-primary" />
          Progress Summary
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center space-y-2">
            <div className={cn(
              'text-2xl font-bold',
              isStudentTheme && 'bg-gradient-to-r from-green-500 to-green-600 bg-clip-text text-transparent'
            )}>
              {progressGoals.filter(goal => goal.currentValue >= goal.targetValue).length}
            </div>
            <p className="text-sm text-muted-foreground">Goals Completed</p>
            <div className="w-full bg-muted rounded-full h-1">
              <div 
                className="bg-gradient-to-r from-green-500 to-green-600 h-1 rounded-full transition-all duration-1000"
                style={{ 
                  width: `${(progressGoals.filter(goal => goal.currentValue >= goal.targetValue).length / progressGoals.length) * 100}%` 
                }}
              />
            </div>
          </div>
          
          <div className="text-center space-y-2">
            <div className={cn(
              'text-2xl font-bold',
              isStudentTheme && 'bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent'
            )}>
              {Math.round(
                progressGoals.reduce((sum, goal) => 
                  sum + Math.min((goal.currentValue / goal.targetValue) * 100, 100), 0
                ) / progressGoals.length
              )}%
            </div>
            <p className="text-sm text-muted-foreground">Average Progress</p>
            <div className="w-full bg-muted rounded-full h-1">
              <div 
                className={cn(
                  'h-1 rounded-full transition-all duration-1000',
                  isStudentTheme 
                    ? 'bg-gradient-to-r from-primary to-accent'
                    : 'bg-gradient-to-r from-blue-500 to-blue-600'
                )}
                style={{ 
                  width: `${Math.round(
                    progressGoals.reduce((sum, goal) => 
                      sum + Math.min((goal.currentValue / goal.targetValue) * 100, 100), 0
                    ) / progressGoals.length
                  )}%` 
                }}
              />
            </div>
          </div>
          
          <div className="text-center space-y-2">
            <div className={cn(
              'text-2xl font-bold',
              isStudentTheme && 'bg-gradient-to-r from-purple-500 to-purple-600 bg-clip-text text-transparent'
            )}>
              {progressGoals.filter(goal => goal.deadline && new Date(goal.deadline) < new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)).length}
            </div>
            <p className="text-sm text-muted-foreground">Due This Week</p>
            <div className="w-full bg-muted rounded-full h-1">
              <div 
                className="bg-gradient-to-r from-orange-500 to-red-500 h-1 rounded-full transition-all duration-1000"
                style={{ 
                  width: `${(progressGoals.filter(goal => goal.deadline && new Date(goal.deadline) < new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)).length / progressGoals.length) * 100}%` 
                }}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}