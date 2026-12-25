import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { useTranslation } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/use-auth';
import { useRoleTheme, getRoleGradientClasses } from '@/hooks/use-role-theme';
import { cn } from '@/lib/utils';
import { achievementsApi, studentAchievementsApi } from '@/api/achievements';
import { applicationsApi } from '@/api/applications';
import { hourLogsApi } from '@/api/hourlogs';
import { certificatesApi } from '@/api/certificates';
import { volunteersApi } from '@/api/volunteers';
import { 
  Award, 
  Trophy, 
  Star, 
  Target, 
  Clock, 
  Users, 
  FileText, 
  Heart,
  Medal,
  Crown,
  Zap,
  Shield
} from 'lucide-react';

// Achievement data with different types and tiers
const achievementTypes = {
  hours_milestone: { 
    icon: Clock, 
    color: 'from-blue-500 to-blue-600', 
    bgColor: 'bg-blue-50 dark:bg-blue-950/20' 
  },
  application_streak: { 
    icon: Zap, 
    color: 'from-yellow-500 to-orange-500', 
    bgColor: 'bg-yellow-50 dark:bg-yellow-950/20' 
  },
  certificate_earned: { 
    icon: Award, 
    color: 'from-purple-500 to-purple-600', 
    bgColor: 'bg-purple-50 dark:bg-purple-950/20' 
  },
  opportunity_completed: { 
    icon: Trophy, 
    color: 'from-green-500 to-green-600', 
    bgColor: 'bg-green-50 dark:bg-green-950/20' 
  },
  community_impact: { 
    icon: Heart, 
    color: 'from-red-500 to-pink-500', 
    bgColor: 'bg-red-50 dark:bg-red-950/20' 
  },
  skill_development: { 
    icon: Star, 
    color: 'from-indigo-500 to-indigo-600', 
    bgColor: 'bg-indigo-50 dark:bg-indigo-950/20' 
  },
  leadership: { 
    icon: Crown, 
    color: 'from-amber-500 to-yellow-500', 
    bgColor: 'bg-amber-50 dark:bg-amber-950/20' 
  },
  consistency: { 
    icon: Shield, 
    color: 'from-teal-500 to-teal-600', 
    bgColor: 'bg-teal-50 dark:bg-teal-950/20' 
  }
};

// Helper function to calculate achievement progress based on real user data
function calculateAchievementProgress(achievement: any, userData: {
  totalHours: number;
  totalApplications: number;
  acceptedApplications: number;
  totalCertificates: number;
}) {
  const { totalHours, totalApplications, acceptedApplications, totalCertificates } = userData;
  
  // Parse criteria to extract target values and calculate progress
  let currentValue = 0;
  let targetValue = 0;
  let progress = 0;
  
  try {
    const criteria = achievement.criteria || '';
    
    // Extract target numbers from criteria string
    const match = criteria.match(/(\d+)/);
    if (match) {
      targetValue = parseInt(match[1]);
    }
    
    // Calculate current value based on achievement type
    switch (achievement.type) {
      case 'hours_milestone':
        currentValue = totalHours;
        break;
      case 'application_streak':
        currentValue = totalApplications;
        break;
      case 'certificate_earned':
        currentValue = totalCertificates;
        break;
      case 'opportunity_completed':
        currentValue = acceptedApplications;
        break;
      case 'community_impact':
        // Estimate impact based on hours (2 people impacted per hour)
        currentValue = Math.min(totalHours * 2, targetValue);
        break;
      case 'skill_development':
      case 'leadership':
      case 'consistency':
        // For other types, use applications as base metric
        currentValue = totalApplications;
        break;
      default:
        currentValue = 0;
    }
    
    if (targetValue > 0) {
      progress = Math.min((currentValue / targetValue) * 100, 100);
    }
  } catch (error) {
    console.warn('Error calculating achievement progress:', error);
  }
  
  return {
    currentValue,
    targetValue,
    progress: Math.round(progress),
    earned: progress >= 100
  };
}

const tierColors = {
  bronze: 'from-amber-600 to-amber-700',
  silver: 'from-gray-400 to-gray-500',
  gold: 'from-yellow-500 to-yellow-600',
  platinum: 'from-purple-400 to-purple-500'
};

const tierIcons = {
  bronze: Medal,
  silver: Award,
  gold: Trophy,
  platinum: Crown
};

interface AchievementCardProps {
  achievement: typeof sampleAchievements[0];
  index: number;
}

const AchievementCard = ({ achievement, index }: AchievementCardProps) => {
  const { userRole, isStudentTheme } = useRoleTheme();
  const achievementConfig = achievementTypes[achievement.type];
  const IconComponent = achievementConfig.icon;
  const TierIcon = tierIcons[achievement.tier as keyof typeof tierIcons];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="group"
    >
      <Card className={cn(
        'relative overflow-hidden transition-all duration-300',
        achievement.earned 
          ? 'bg-gradient-to-br from-card to-card/90 border-primary/20' 
          : 'bg-gradient-to-br from-muted/50 to-muted/30 border-muted-foreground/20',
        'hover:shadow-xl hover:shadow-primary/10',
        isStudentTheme && 'hover:border-primary/30'
      )}>
        {/* Achievement Status Indicator */}
        <div className={cn(
          'absolute top-0 right-0 w-0 h-0 border-l-[30px] border-b-[30px]',
          achievement.earned 
            ? 'border-l-green-500 border-b-transparent'
            : 'border-l-muted-foreground/20 border-b-transparent'
        )}>
          {achievement.earned && (
            <div className="absolute -top-6 -right-1 text-white">
              <Award className="h-3 w-3" />
            </div>
          )}
        </div>

        <CardHeader className={cn(
          'pb-3',
          achievementConfig.bgColor,
          !achievement.earned && 'opacity-60'
        )}>
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={cn(
                  'p-3 rounded-full',
                  `bg-gradient-to-r ${achievementConfig.color}`,
                  !achievement.earned && 'grayscale opacity-50'
                )}
              >
                <IconComponent className="h-6 w-6 text-white" />
              </motion.div>
              
              <div>
                <CardTitle className={cn(
                  'text-lg font-bold',
                  achievement.earned 
                    ? 'text-foreground' 
                    : 'text-muted-foreground'
                )}>
                  {achievement.name}
                </CardTitle>
                <p className={cn(
                  'text-sm',
                  achievement.earned 
                    ? 'text-muted-foreground' 
                    : 'text-muted-foreground/70'
                )}>
                  {achievement.description}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-end space-y-1">
              <Badge 
                variant="secondary" 
                className={cn(
                  'text-xs px-2 py-1',
                  `bg-gradient-to-r ${tierColors[achievement.tier as keyof typeof tierColors]} text-white`
                )}
              >
                <TierIcon className="h-3 w-3 mr-1" />
                {achievement.tier.toUpperCase()}
              </Badge>
              <span className={cn(
                'text-xs font-semibold',
                achievement.earned ? 'text-primary' : 'text-muted-foreground'
              )}>
                {achievement.points} pts
              </span>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-0">
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground">
              {achievement.criteria}
            </p>

            {/* Progress Bar for Unearned Achievements */}
            {!achievement.earned && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium text-foreground">
                    {achievement.currentValue || 0} / {achievement.targetValue || 100}
                  </span>
                </div>
                <Progress 
                  value={achievement.progress} 
                  className={cn(
                    'h-2',
                    isStudentTheme && '[&>div]:bg-gradient-to-r [&>div]:from-primary [&>div]:to-accent'
                  )}
                />
                <p className="text-xs text-muted-foreground text-center">
                  {Math.round(achievement.progress)}% Complete
                </p>
              </div>
            )}

            {/* Earned Date for Completed Achievements */}
            {achievement.earned && achievement.earnedAt && (
              <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground bg-green-50 dark:bg-green-950/20 rounded-lg px-3 py-2">
                <Trophy className="h-3 w-3 text-green-500" />
                <span>Earned on {new Date(achievement.earnedAt).toLocaleDateString()}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export function AchievementSystem() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { userRole, isStudentTheme } = useRoleTheme();

  // In a real app, these would be API calls
  const earnedAchievements = sampleAchievements.filter(a => a.earned);
  const inProgressAchievements = sampleAchievements.filter(a => !a.earned);
  const totalPoints = earnedAchievements.reduce((sum, a) => sum + a.points, 0);

  return (
    <div className="space-y-6">
      {/* Achievement Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          'p-6 rounded-lg border',
          getRoleGradientClasses(userRole),
          isStudentTheme && 'bg-gradient-to-br from-primary/5 to-accent/5 border-primary/10'
        )}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-foreground">Your Achievements</h3>
            <p className="text-sm text-muted-foreground">Track your volunteer journey milestones</p>
          </div>
          <div className="text-right">
            <div className={cn(
              'text-2xl font-bold',
              isStudentTheme && 'bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent'
            )}>
              {totalPoints}
            </div>
            <p className="text-xs text-muted-foreground">Total Points</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="space-y-1">
            <div className="text-lg font-semibold text-green-600">
              {earnedAchievements.length}
            </div>
            <p className="text-xs text-muted-foreground">Achievements Earned</p>
          </div>
          <div className="space-y-1">
            <div className="text-lg font-semibold text-blue-600">
              {inProgressAchievements.length}
            </div>
            <p className="text-xs text-muted-foreground">In Progress</p>
          </div>
          <div className="space-y-1">
            <div className="text-lg font-semibold text-purple-600">
              {Math.round(
                inProgressAchievements.reduce((sum, a) => sum + a.progress, 0) / 
                Math.max(inProgressAchievements.length, 1)
              )}%
            </div>
            <p className="text-xs text-muted-foreground">Average Progress</p>
          </div>
        </div>
      </motion.div>

      {/* Earned Achievements */}
      {earnedAchievements.length > 0 && (
        <div>
          <motion.h3 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2"
          >
            <Trophy className="h-5 w-5 text-yellow-500" />
            Earned Achievements ({earnedAchievements.length})
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {earnedAchievements.map((achievement, index) => (
              <AchievementCard 
                key={achievement.id} 
                achievement={achievement} 
                index={index} 
              />
            ))}
          </div>
        </div>
      )}

      {/* In Progress Achievements */}
      {inProgressAchievements.length > 0 && (
        <div>
          <motion.h3 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2"
          >
            <Target className="h-5 w-5 text-blue-500" />
            In Progress ({inProgressAchievements.length})
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {inProgressAchievements.map((achievement, index) => (
              <AchievementCard 
                key={achievement.id} 
                achievement={achievement} 
                index={earnedAchievements.length + index} 
              />
            ))}
          </div>
        </div>
      )}

      {/* Achievement Levels System */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="p-6 bg-gradient-to-br from-card to-card/80 rounded-lg border border-border/50"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Star className="h-5 w-5 text-yellow-500" />
          Volunteer Level System
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Current Level</span>
            <Badge variant="outline" className="bg-gradient-to-r from-primary to-accent text-primary-foreground">
              Level {Math.floor(totalPoints / 100) + 1}
            </Badge>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Progress to Next Level</span>
              <span className="font-medium">
                {totalPoints % 100} / 100 pts
              </span>
            </div>
            <Progress 
              value={(totalPoints % 100)} 
              className={cn(
                'h-2',
                isStudentTheme && '[&>div]:bg-gradient-to-r [&>div]:from-primary [&>div]:to-accent'
              )}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
            <div className="p-2 rounded bg-amber-50 dark:bg-amber-950/20">
              <Medal className="h-4 w-4 mx-auto mb-1 text-amber-600" />
              <div className="font-medium">Bronze</div>
              <div className="text-muted-foreground">0-99 pts</div>
            </div>
            <div className="p-2 rounded bg-gray-50 dark:bg-gray-950/20">
              <Award className="h-4 w-4 mx-auto mb-1 text-gray-500" />
              <div className="font-medium">Silver</div>
              <div className="text-muted-foreground">100-299 pts</div>
            </div>
            <div className="p-2 rounded bg-yellow-50 dark:bg-yellow-950/20">
              <Trophy className="h-4 w-4 mx-auto mb-1 text-yellow-500" />
              <div className="font-medium">Gold</div>
              <div className="text-muted-foreground">300-599 pts</div>
            </div>
            <div className="p-2 rounded bg-purple-50 dark:bg-purple-950/20">
              <Crown className="h-4 w-4 mx-auto mb-1 text-purple-500" />
              <div className="font-medium">Platinum</div>
              <div className="text-muted-foreground">600+ pts</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}