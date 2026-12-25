import { motion } from 'framer-motion';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useTranslation } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/use-auth';
import { useRoleTheme, getRolePrimaryGradient } from '@/hooks/use-role-theme';
import { cn } from '@/lib/utils';
import { 
  Plus,
  Clock,
  FileText,
  User,
  Target,
  Search,
  MessageCircle,
  Calendar,
  Award,
  BarChart3,
  Settings,
  Download,
  Upload,
  CheckCircle2,
  ExternalLink,
  Heart,
  Zap,
  BookOpen
} from 'lucide-react';

interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgColor: string;
  href?: string;
  onClick?: () => void;
  badge?: {
    text: string;
    color: string;
  };
  isNew?: boolean;
  isPrimary?: boolean;
  category: 'primary' | 'secondary' | 'utility';
}

const QuickActionCard = ({ action, index }: { action: QuickAction; index: number }) => {
  const { isStudentTheme } = useRoleTheme();
  const IconComponent = action.icon;
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    if (action.onClick) {
      action.onClick();
    } else if (action.href) {
      // In a real app, this would navigate to the href
      console.log('Navigate to:', action.href);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ y: -4, scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative"
    >
      <Card 
        className={cn(
          'cursor-pointer transition-all duration-300 overflow-hidden',
          'hover:shadow-xl border-2',
          action.isPrimary && isStudentTheme 
            ? 'border-primary/20 hover:border-primary/40 bg-gradient-to-br from-primary/5 to-accent/5'
            : 'border-border hover:border-border/60 bg-card',
          action.category === 'primary' && 'hover:shadow-primary/15'
        )}
        onClick={handleClick}
      >
        {/* New Badge */}
        {action.isNew && (
          <div className="absolute top-2 right-2 z-10">
            <Badge className="bg-red-500 text-white text-xs px-2 py-1">
              New
            </Badge>
          </div>
        )}

        <CardContent className={cn(
          'p-6 relative',
          action.bgColor
        )}>
          <div className="flex items-start justify-between mb-4">
            <motion.div
              animate={{ rotate: isHovered ? 5 : 0 }}
              transition={{ duration: 0.2 }}
              className={cn(
                'p-3 rounded-full shadow-lg',
                `bg-gradient-to-r ${action.color}`,
                action.isPrimary && isHovered && 'scale-110'
              )}
            >
              <IconComponent className="h-6 w-6 text-white" />
            </motion.div>

            {action.badge && (
              <Badge 
                variant="secondary" 
                className={cn('text-xs', action.badge.color)}
              >
                {action.badge.text}
              </Badge>
            )}
          </div>

          <div className="space-y-2">
            <h4 className={cn(
              'font-semibold text-foreground text-lg',
              action.isPrimary && isStudentTheme && 'text-primary'
            )}>
              {action.title}
            </h4>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {action.description}
            </p>
          </div>

          {/* Hover Effect */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ 
              opacity: isHovered ? 1 : 0, 
              y: isHovered ? 0 : 10 
            }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-4 right-4"
          >
            <div className={cn(
              'p-2 rounded-full',
              action.isPrimary && isStudentTheme 
                ? 'bg-primary text-primary-foreground'
                : 'bg-foreground text-background'
            )}>
              <ExternalLink className="h-4 w-4" />
            </div>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const QuickActionsSection = ({ 
  title, 
  actions, 
  icon: SectionIcon 
}: { 
  title: string; 
  actions: QuickAction[]; 
  icon: React.ComponentType<{ className?: string }>;
}) => {
  const { isStudentTheme } = useRoleTheme();

  return (
    <div className="space-y-4">
      <motion.h3 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-lg font-semibold text-foreground flex items-center gap-2"
      >
        <SectionIcon className={cn(
          'h-5 w-5',
          isStudentTheme ? 'text-primary' : 'text-foreground'
        )} />
        {title}
      </motion.h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {actions.map((action, index) => (
          <QuickActionCard 
            key={action.id} 
            action={action} 
            index={index} 
          />
        ))}
      </div>
    </div>
  );
};

export function QuickActions() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { userRole, isStudentTheme } = useRoleTheme();

  // Define quick actions for students
  const primaryActions: QuickAction[] = [
    {
      id: 'apply-opportunity',
      title: 'Apply to Opportunities',
      description: 'Browse and apply to volunteer opportunities that match your interests',
      icon: Plus,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50 dark:bg-green-950/20',
      href: '/opportunities',
      isPrimary: true,
      category: 'primary'
    },
    {
      id: 'log-hours',
      title: 'Log Volunteer Hours',
      description: 'Record your volunteer service hours for certification',
      icon: Clock,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-950/20',
      onClick: () => {
        // In a real app, this would open the hour logging modal/page
        console.log('Open hour logging modal');
      },
      badge: {
        text: 'Quick Log',
        color: 'bg-blue-100 text-blue-700'
      },
      isPrimary: true,
      category: 'primary'
    },
    {
      id: 'check-applications',
      title: 'Application Status',
      description: 'Track the status of your volunteer applications',
      icon: FileText,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-950/20',
      href: '/applications',
      badge: {
        text: '3 Pending',
        color: 'bg-orange-100 text-orange-700'
      },
      isPrimary: true,
      category: 'primary'
    },
    {
      id: 'view-certificates',
      title: 'My Certificates',
      description: 'View and download your earned volunteer certificates',
      icon: Award,
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-50 dark:bg-yellow-950/20',
      href: '/certificates',
      badge: {
        text: '2 Available',
        color: 'bg-yellow-100 text-yellow-700'
      },
      isPrimary: true,
      category: 'primary'
    }
  ];

  const secondaryActions: QuickAction[] = [
    {
      id: 'set-goals',
      title: 'Set New Goal',
      description: 'Create personal volunteer goals and track progress',
      icon: Target,
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-950/20',
      onClick: () => {
        console.log('Open goal setting modal');
      },
      isNew: true,
      category: 'secondary'
    },
    {
      id: 'browse-calendar',
      title: 'Event Calendar',
      description: 'View upcoming volunteer events and deadlines',
      icon: Calendar,
      color: 'from-teal-500 to-teal-600',
      bgColor: 'bg-teal-50 dark:bg-teal-950/20',
      href: '/calendar',
      category: 'secondary'
    },
    {
      id: 'view-analytics',
      title: 'My Analytics',
      description: 'Detailed insights into your volunteer performance',
      icon: BarChart3,
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-pink-50 dark:bg-pink-950/20',
      onClick: () => {
        console.log('Open analytics dashboard');
      },
      category: 'secondary'
    },
    {
      id: 'update-profile',
      title: 'Update Profile',
      description: 'Keep your volunteer profile information current',
      icon: User,
      color: 'from-cyan-500 to-blue-500',
      bgColor: 'bg-cyan-50 dark:bg-cyan-950/20',
      href: '/profile',
      badge: {
        text: '85% Complete',
        color: 'bg-cyan-100 text-cyan-700'
      },
      category: 'secondary'
    }
  ];

  const utilityActions: QuickAction[] = [
    {
      id: 'download-reports',
      title: 'Download Reports',
      description: 'Export your volunteer activity and hour logs',
      icon: Download,
      color: 'from-gray-500 to-gray-600',
      bgColor: 'bg-gray-50 dark:bg-gray-950/20',
      onClick: () => {
        console.log('Generate and download reports');
      },
      category: 'utility'
    },
    {
      id: 'upload-documents',
      title: 'Upload Documents',
      description: 'Submit required documents or certifications',
      icon: Upload,
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50 dark:bg-orange-950/20',
      onClick: () => {
        console.log('Open document upload');
      },
      category: 'utility'
    },
    {
      id: 'contact-support',
      title: 'Get Help',
      description: 'Contact support for questions or technical issues',
      icon: MessageCircle,
      color: 'from-emerald-500 to-green-500',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950/20',
      onClick: () => {
        console.log('Open support chat');
      },
      category: 'utility'
    },
    {
      id: 'settings',
      title: 'Settings',
      description: 'Manage your account preferences and notifications',
      icon: Settings,
      color: 'from-slate-500 to-slate-600',
      bgColor: 'bg-slate-50 dark:bg-slate-950/20',
      href: '/settings',
      category: 'utility'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className={cn(
          'text-2xl font-bold mb-2',
          isStudentTheme && 'bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent'
        )}>
          Quick Actions
        </h2>
        <p className="text-muted-foreground">
          Fast access to your most common volunteer tasks and activities
        </p>
      </motion.div>

      {/* Primary Actions - Most Important */}
      <QuickActionsSection
        title="Essential Tasks"
        actions={primaryActions}
        icon={Zap}
      />

      {/* Secondary Actions - Helpful Features */}
      <QuickActionsSection
        title="Manage & Track"
        actions={secondaryActions}
        icon={BookOpen}
      />

      {/* Utility Actions - Support & Settings */}
      <QuickActionsSection
        title="Support & Tools"
        actions={utilityActions}
        icon={Settings}
      />

      {/* Quick Stats Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className={cn(
          'p-6 rounded-lg border text-center',
          isStudentTheme 
            ? 'bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20'
            : 'bg-card border-border'
        )}
      >
        <div className="flex items-center justify-center space-x-8">
          <div className="text-center">
            <div className={cn(
              'text-2xl font-bold',
              isStudentTheme && 'text-primary'
            )}>
              12
            </div>
            <p className="text-xs text-muted-foreground">Quick Actions Used</p>
          </div>
          <div className="text-center">
            <div className={cn(
              'text-2xl font-bold',
              isStudentTheme && 'text-green-600'
            )}>
              3.2s
            </div>
            <p className="text-xs text-muted-foreground">Average Task Time</p>
          </div>
          <div className="text-center">
            <div className={cn(
              'text-2xl font-bold',
              isStudentTheme && 'text-blue-600'
            )}>
              95%
            </div>
            <p className="text-xs text-muted-foreground">Success Rate</p>
          </div>
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-4 flex items-center justify-center space-x-2 text-sm text-muted-foreground"
        >
          <CheckCircle2 className="h-4 w-4 text-green-500" />
          <span>All systems operational</span>
        </motion.div>
      </motion.div>

      {/* Pro Tip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border border-blue-200 dark:border-blue-800"
      >
        <div className="flex items-start space-x-3">
          <div className="p-2 rounded-full bg-blue-500">
            <Heart className="h-4 w-4 text-white" />
          </div>
          <div>
            <h4 className="font-medium text-blue-700 dark:text-blue-400 mb-1">
              💡 Pro Tip
            </h4>
            <p className="text-sm text-blue-600 dark:text-blue-500">
              Use keyboard shortcuts to access quick actions faster! Press <kbd className="px-2 py-1 bg-blue-200 dark:bg-blue-800 rounded text-xs">Ctrl + K</kbd> to open the command palette.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}