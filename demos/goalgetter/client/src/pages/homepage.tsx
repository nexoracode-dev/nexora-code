import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { useTranslation } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/use-auth';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  HandHeart, 
  Clock, 
  Award, 
  Upload, 
  Users, 
  FileText, 
  CheckCircle, 
  PlusCircle,
  GraduationCap,
  UserCog,
  LogOut,
  User
} from 'lucide-react';

interface NavigationCardProps {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  bgColor: string;
  iconColor: string;
}

const NavigationCard = ({ title, description, icon: Icon, href, bgColor, iconColor }: NavigationCardProps) => (
  <Link href={href}>
    <Card className={`group cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02] ${bgColor} border-2 border-transparent hover:border-primary/20`} data-testid={`card-${href.slice(1)}`}>
      <CardHeader className="text-center pb-4">
        <div className={`mx-auto w-16 h-16 rounded-full ${iconColor} bg-opacity-10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
          <Icon className={`w-8 h-8 ${iconColor.replace('bg-', 'text-')}`} />
        </div>
        <CardTitle className="text-lg font-semibold group-hover:text-primary transition-colors">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <CardDescription className="text-center text-sm leading-relaxed">
          {description}
        </CardDescription>
      </CardContent>
    </Card>
  </Link>
);

export default function Homepage() {
  const { t, currentLanguage } = useTranslation();
  const { user, logoutMutation } = useAuth();
  const [activeTab, setActiveTab] = useState(user?.role === 'admin' ? 'administrators' : 'students');

  // Update active tab when user role changes (reactive tab selection)
  useEffect(() => {
    if (user?.role) {
      setActiveTab(user.role === 'admin' ? 'administrators' : 'students');
    }
  }, [user?.role]);

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  const studentCards = [
    {
      title: t('student.availableOpportunities' as any),
      description: t('student.availableOpportunitiesDesc' as any),
      icon: HandHeart,
      href: '/opportunities',
      bgColor: 'bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/20',
      iconColor: 'bg-blue-500'
    },
    {
      title: t('student.trackHours' as any),
      description: t('student.trackHoursDesc' as any),
      icon: Clock,
      href: '/hours',
      bgColor: 'bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/20',
      iconColor: 'bg-green-500'
    },
    {
      title: t('student.certificates' as any),
      description: t('student.certificatesDesc' as any),
      icon: Award,
      href: '/certificates',
      bgColor: 'bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/30 dark:to-purple-900/20',
      iconColor: 'bg-purple-500'
    },
    {
      title: t('student.uploadFiles' as any),
      description: t('student.uploadFilesDesc' as any),
      icon: Upload,
      href: '/applications',
      bgColor: 'bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/30 dark:to-orange-900/20',
      iconColor: 'bg-orange-500'
    }
  ];

  const adminCards = [
    {
      title: t('admin.manageVolunteers' as any),
      description: t('admin.manageVolunteersDesc' as any),
      icon: Users,
      href: '/volunteers',
      bgColor: 'bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-950/30 dark:to-indigo-900/20',
      iconColor: 'bg-indigo-500'
    },
    {
      title: t('admin.reviewApplications' as any),
      description: t('admin.reviewApplicationsDesc' as any),
      icon: FileText,
      href: '/applications',
      bgColor: 'bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-950/30 dark:to-teal-900/20',
      iconColor: 'bg-teal-500'
    },
    {
      title: t('admin.documentHours' as any),
      description: t('admin.documentHoursDesc' as any),
      icon: CheckCircle,
      href: '/hours',
      bgColor: 'bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950/30 dark:to-emerald-900/20',
      iconColor: 'bg-emerald-500'
    },
    {
      title: t('admin.createOpportunities' as any),
      description: t('admin.createOpportunitiesDesc' as any),
      icon: PlusCircle,
      href: '/opportunities/create',
      bgColor: 'bg-gradient-to-br from-rose-50 to-rose-100 dark:from-rose-950/30 dark:to-rose-900/20',
      iconColor: 'bg-rose-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-primary" data-testid="text-logo">
                VolunteerLink
              </h1>
              <div className="hidden sm:block w-px h-6 bg-border" />
              <div className="hidden sm:flex items-center gap-2 text-muted-foreground">
                <User className="w-4 h-4" />
                <span className="text-sm" data-testid="text-user-name">
                  {user?.name || user?.username}
                </span>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <LanguageSwitcher />
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="flex items-center gap-2"
                data-testid="button-logout"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">{t('auth.logout' as any)}</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent" data-testid="text-page-title">
            {t('homepage.title' as any)}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-page-description">
            {t('homepage.subtitle' as any)}
          </p>
        </div>

        {/* Tabs Section */}
        <div className="max-w-6xl mx-auto">
          <Tabs 
            value={activeTab} 
            onValueChange={setActiveTab} 
            className="w-full"
            dir={currentLanguage.dir}
          >
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8 h-12">
              <TabsTrigger 
                value="students" 
                className="flex items-center gap-2 text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                data-testid="tab-students"
              >
                <GraduationCap className="w-5 h-5" />
                {t('homepage.students' as any)}
              </TabsTrigger>
              <TabsTrigger 
                value="administrators" 
                className="flex items-center gap-2 text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                data-testid="tab-administrators"
              >
                <UserCog className="w-5 h-5" />
                {t('homepage.administrators' as any)}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="students" className="space-y-6" data-testid="content-students">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-semibold mb-2">{t('homepage.students' as any)}</h3>
                <p className="text-muted-foreground text-lg">{t('homepage.studentsDescription' as any)}</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {studentCards.map((card, index) => (
                  <NavigationCard key={index} {...card} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="administrators" className="space-y-6" data-testid="content-administrators">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-semibold mb-2">{t('homepage.administrators' as any)}</h3>
                <p className="text-muted-foreground text-lg">{t('homepage.administratorsDescription' as any)}</p>
              </div>

              {user?.role !== 'admin' && (
                <div className="bg-muted/50 border border-border rounded-lg p-6 text-center mb-6">
                  <p className="text-muted-foreground">
                    {t('common.adminOnlyNotice' as any)}
                  </p>
                </div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {adminCards.map((card, index) => (
                  <NavigationCard key={index} {...card} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Quick Stats Section */}
        <div className="mt-16 text-center">
          <Link href="/dashboard">
            <Button 
              variant="outline" 
              size="lg" 
              className="px-8 py-3 text-base hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              data-testid="button-dashboard"
            >
              {t('nav.dashboard' as any)}
            </Button>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-card/30 mt-16">
        <div className="container mx-auto px-6 py-8 text-center">
          <p className="text-muted-foreground">
            {t('common.copyright' as any)}
          </p>
        </div>
      </footer>
    </div>
  );
}