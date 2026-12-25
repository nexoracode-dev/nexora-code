import { Link, useLocation } from 'wouter';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/use-auth';
import { useRoleTheme, getThemeClasses, getStudentGradientClasses, getAdminGradientClasses, getRoleGradientClasses, getAdminPrimaryGradient } from '@/hooks/use-role-theme';
import { 
  LayoutDashboard, 
  HandHeart, 
  Users, 
  FileText, 
  Clock, 
  Award,
  User,
  LogOut,
  BarChart3 
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
  { path: '/dashboard', key: 'nav.dashboard', icon: LayoutDashboard },
  { path: '/analytics', key: 'nav.analytics', icon: BarChart3, adminOnly: true },
  { path: '/opportunities', key: 'nav.opportunities', icon: HandHeart },
  { path: '/volunteers', key: 'nav.volunteers', icon: Users, adminOnly: true },
  { path: '/applications', key: 'nav.applications', icon: FileText },
  { path: '/hours', key: 'nav.hours', icon: Clock },
  { path: '/certificates', key: 'nav.certificates', icon: Award },
];

export const Sidebar = () => {
  const [location] = useLocation();
  const { t } = useTranslation();
  const { user, logoutMutation } = useAuth();
  const { userRole, isStudentTheme, isAdminTheme } = useRoleTheme();

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <aside className={cn(
      "w-64 bg-card border-r border-border flex flex-col h-full",
      isStudentTheme && "bg-gradient-to-b from-card to-card/80",
      isAdminTheme && "bg-gradient-to-b from-card to-card/90",
      getRoleGradientClasses(userRole)
    )}>
      {/* Logo */}
      <div className={cn(
        "p-6 border-b border-border",
        isStudentTheme && "bg-gradient-to-r from-primary/5 to-accent/5",
        isAdminTheme && "bg-gradient-to-r from-primary/3 to-accent/2"
      )}>
        <h1 className={cn(
          "text-2xl font-bold",
          isStudentTheme 
            ? "bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
            : isAdminTheme
              ? "bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
              : "text-teal-600 dark:text-teal-500"
        )} data-testid="text-logo">
          VolunteerLink
        </h1>
        {isStudentTheme && (
          <p className="text-xs text-muted-foreground mt-1 font-medium">
            Student Portal
          </p>
        )}
        {isAdminTheme && (
          <p className="text-xs text-muted-foreground mt-1 font-medium">
            Admin Portal
          </p>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          if (item.adminOnly && user?.role !== 'admin') {
            return null;
          }

          const Icon = item.icon;
          const isActive = location === item.path;

          return (
            <Link key={item.path} href={item.path}>
              <a
                className={cn(
                  'flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 w-full',
                  getThemeClasses(userRole),
                  isActive
                    ? isStudentTheme
                      ? 'bg-gradient-to-r from-primary/15 to-accent/10 text-primary font-medium border border-primary/20 shadow-sm'
                      : isAdminTheme
                        ? 'bg-gradient-to-r from-primary/10 to-accent/5 text-primary font-semibold border border-primary/15 shadow-sm'
                        : 'bg-primary/10 text-primary font-medium'
                    : isStudentTheme
                      ? 'text-muted-foreground hover:bg-gradient-to-r hover:from-primary/5 hover:to-accent/5 hover:text-foreground hover:border-transparent'
                      : isAdminTheme
                        ? 'text-muted-foreground hover:bg-gradient-to-r hover:from-primary/4 hover:to-accent/2 hover:text-foreground hover:border-transparent'
                        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                )}
                data-testid={`link-${item.path.slice(1)}`}
              >
                <Icon className={cn(
                  "w-5 h-5 transition-colors",
                  isActive && (isStudentTheme || isAdminTheme) && "text-primary"
                )} />
                <span>{t(item.key as any)}</span>
              </a>
            </Link>
          );
        })}
      </nav>

      {/* User Info */}
      <div className={cn(
        "p-4 border-t border-border",
        isStudentTheme && "bg-gradient-to-r from-primary/5 to-accent/5",
        isAdminTheme && "bg-gradient-to-r from-primary/3 to-accent/2"
      )}>
        <div className="flex items-center gap-3 mb-3">
          <div className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center",
            isStudentTheme 
              ? "bg-gradient-to-r from-primary to-accent"
              : isAdminTheme
                ? "bg-gradient-to-r from-primary to-secondary"
                : "bg-primary/10"
          )}>
            <User className={cn(
              "text-sm",
              (isStudentTheme || isAdminTheme) ? "text-white" : "text-primary"
            )} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate" data-testid="text-user-name">
              {user?.name || user?.username}
            </p>
            <p className="text-xs text-muted-foreground" data-testid="text-user-role">
              {isStudentTheme ? 'Student' : isAdminTheme ? 'Administrator' : user?.role}
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLogout}
          className={cn(
            "w-full justify-start transition-all duration-200",
            isStudentTheme 
              ? "text-muted-foreground hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/10 hover:text-foreground"
              : isAdminTheme
                ? "text-muted-foreground hover:bg-gradient-to-r hover:from-primary/8 hover:to-accent/6 hover:text-foreground"
                : "text-muted-foreground hover:text-foreground"
          )}
          data-testid="button-logout"
        >
          <LogOut className="mr-2 h-4 w-4" />
          {t('auth.logout')}
        </Button>
      </div>
    </aside>
  );
};
