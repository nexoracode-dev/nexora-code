import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { useTranslation } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/use-auth';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface NavigationCardProps {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  bgColor: string;
  iconColor: string;
  index: number;
}

const NavigationCard = ({ title, description, icon: Icon, href, bgColor, iconColor, index }: NavigationCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 30, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ 
      duration: 0.5, 
      delay: index * 0.1,
      type: "spring",
      stiffness: 100 
    }}
    whileHover={{ 
      y: -8, 
      scale: 1.02,
      transition: { duration: 0.2 }
    }}
    whileTap={{ scale: 0.98 }}
  >
    <Link href={href}>
      <Card className={`group cursor-pointer relative overflow-hidden ${bgColor} border-2 border-transparent hover:border-primary/20 hover:shadow-2xl transition-all duration-300`} data-testid={`card-${href.slice(1)}`}>
        {/* Animated background gradient */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          initial={false}
        />
        
        {/* Sparkle effect on hover */}
        <motion.div
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100"
          initial={{ scale: 0 }}
          whileHover={{ scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <Sparkles className="h-4 w-4 text-primary/60" />
        </motion.div>

        <CardHeader className="text-center pb-4 relative z-10">
          <motion.div
            className={`mx-auto w-16 h-16 rounded-full ${iconColor} bg-opacity-15 flex items-center justify-center mb-4 group-hover:bg-opacity-25 transition-all duration-300`}
            whileHover={{ 
              scale: 1.1, 
              rotate: 5,
              transition: { duration: 0.2 }
            }}
          >
            <Icon className={`w-8 h-8 ${iconColor.replace('bg-', 'text-')} transition-transform duration-300 group-hover:scale-110`} />
          </motion.div>
          <CardTitle className="text-lg font-semibold group-hover:text-primary transition-colors duration-300">
            {title}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="pt-0 relative z-10">
          <CardDescription className="text-center text-sm leading-relaxed mb-4 group-hover:text-foreground/80 transition-colors duration-300">
            {description}
          </CardDescription>
          
          <motion.div
            className="flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            initial={{ x: -10 }}
            whileHover={{ x: 0 }}
          >
            <span className="text-sm font-medium mr-1">Explore</span>
            <ArrowRight className="h-4 w-4" />
          </motion.div>
        </CardContent>
      </Card>
    </Link>
  </motion.div>
);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.5,
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

export default function EnhancedHomepage() {
  const { t, currentLanguage } = useTranslation();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState(user?.role === 'admin' ? 'administrators' : 'students');

  useEffect(() => {
    if (user?.role) {
      setActiveTab(user.role === 'admin' ? 'administrators' : 'students');
    }
  }, [user?.role]);

  const studentCards = [
    {
      title: t('student.availableOpportunities' as any),
      description: t('student.availableOpportunitiesDesc' as any),
      icon: HandHeart,
      href: '/opportunities',
      bgColor: 'bg-gradient-to-br from-blue-50 via-blue-100 to-cyan-50 dark:from-blue-950/30 dark:via-blue-900/20 dark:to-cyan-900/10',
      iconColor: 'bg-blue-500'
    },
    {
      title: t('student.trackHours' as any),
      description: t('student.trackHoursDesc' as any),
      icon: Clock,
      href: '/hours',
      bgColor: 'bg-gradient-to-br from-green-50 via-green-100 to-emerald-50 dark:from-green-950/30 dark:via-green-900/20 dark:to-emerald-900/10',
      iconColor: 'bg-green-500'
    },
    {
      title: t('student.certificates' as any),
      description: t('student.certificatesDesc' as any),
      icon: Award,
      href: '/certificates',
      bgColor: 'bg-gradient-to-br from-purple-50 via-purple-100 to-violet-50 dark:from-purple-950/30 dark:via-purple-900/20 dark:to-violet-900/10',
      iconColor: 'bg-purple-500'
    },
    {
      title: t('student.uploadFiles' as any),
      description: t('student.uploadFilesDesc' as any),
      icon: Upload,
      href: '/applications',
      bgColor: 'bg-gradient-to-br from-orange-50 via-orange-100 to-amber-50 dark:from-orange-950/30 dark:via-orange-900/20 dark:to-amber-900/10',
      iconColor: 'bg-orange-500'
    }
  ];

  const adminCards = [
    {
      title: t('admin.manageVolunteers' as any),
      description: t('admin.manageVolunteersDesc' as any),
      icon: Users,
      href: '/volunteers',
      bgColor: 'bg-gradient-to-br from-indigo-50 via-indigo-100 to-blue-50 dark:from-indigo-950/30 dark:via-indigo-900/20 dark:to-blue-900/10',
      iconColor: 'bg-indigo-500'
    },
    {
      title: t('admin.reviewApplications' as any),
      description: t('admin.reviewApplicationsDesc' as any),
      icon: FileText,
      href: '/applications',
      bgColor: 'bg-gradient-to-br from-teal-50 via-teal-100 to-cyan-50 dark:from-teal-950/30 dark:via-teal-900/20 dark:to-cyan-900/10',
      iconColor: 'bg-teal-500'
    },
    {
      title: t('admin.documentHours' as any),
      description: t('admin.documentHoursDesc' as any),
      icon: CheckCircle,
      href: '/hours',
      bgColor: 'bg-gradient-to-br from-emerald-50 via-emerald-100 to-green-50 dark:from-emerald-950/30 dark:via-emerald-900/20 dark:to-green-900/10',
      iconColor: 'bg-emerald-500'
    },
    {
      title: t('admin.createOpportunities' as any),
      description: t('admin.createOpportunitiesDesc' as any),
      icon: PlusCircle,
      href: '/opportunities/create',
      bgColor: 'bg-gradient-to-br from-rose-50 via-rose-100 to-pink-50 dark:from-rose-950/30 dark:via-rose-900/20 dark:to-pink-900/10',
      iconColor: 'bg-rose-500'
    }
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-gradient-to-br from-background via-muted/5 to-background relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 -left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-10 w-72 h-72 bg-secondary/5 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Hero Section */}
        <motion.div
          variants={itemVariants}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
            className="mb-6"
          >
            <Badge variant="secondary" className="px-4 py-2 text-sm mb-4">
              <Sparkles className="w-4 h-4 mr-2" />
              Academic Excellence Platform
            </Badge>
          </motion.div>
          
          <motion.h1
            className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-primary/80 to-secondary bg-clip-text text-transparent"
            data-testid="text-page-title"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {t('homepage.title' as any)}
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            data-testid="text-page-description"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {t('homepage.subtitle' as any)}
          </motion.p>
        </motion.div>

        {/* Tabs Section */}
        <motion.div
          variants={itemVariants}
          className="max-w-7xl mx-auto"
        >
          <Tabs 
            value={activeTab} 
            onValueChange={setActiveTab} 
            className="w-full"
            dir={currentLanguage.dir}
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <TabsList className="grid w-full max-w-lg mx-auto grid-cols-2 mb-12 h-14 p-1 bg-muted/50 backdrop-blur-sm">
                <TabsTrigger 
                  value="students" 
                  className="flex items-center gap-3 text-base font-medium data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-md transition-all duration-300"
                  data-testid="tab-students"
                >
                  <GraduationCap className="w-5 h-5" />
                  {t('homepage.students' as any)}
                </TabsTrigger>
                <TabsTrigger 
                  value="administrators" 
                  className="flex items-center gap-3 text-base font-medium data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-md transition-all duration-300"
                  data-testid="tab-administrators"
                >
                  <UserCog className="w-5 h-5" />
                  {t('homepage.administrators' as any)}
                </TabsTrigger>
              </TabsList>
            </motion.div>

            <TabsContent value="students" className="space-y-8" data-testid="content-students">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center mb-10"
              >
                <h2 className="text-3xl font-bold mb-3">{t('homepage.students' as any)}</h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  {t('homepage.studentsDescription' as any)}
                </p>
              </motion.div>
              
              <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {studentCards.map((card, index) => (
                  <NavigationCard key={index} {...card} index={index} />
                ))}
              </motion.div>
            </TabsContent>

            <TabsContent value="administrators" className="space-y-8" data-testid="content-administrators">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center mb-10"
              >
                <h2 className="text-3xl font-bold mb-3">{t('homepage.administrators' as any)}</h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  {t('homepage.administratorsDescription' as any)}
                </p>
              </motion.div>

              {user?.role !== 'admin' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="bg-muted/50 backdrop-blur-sm border border-border rounded-lg p-6 text-center mb-8"
                >
                  <p className="text-muted-foreground">
                    {t('common.adminOnlyNotice' as any)}
                  </p>
                </motion.div>
              )}
              
              <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {adminCards.map((card, index) => (
                  <NavigationCard key={index} {...card} index={index} />
                ))}
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          variants={itemVariants}
          className="text-center mt-20"
        >
          <Link href="/dashboard">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                size="lg" 
                className="px-8 py-4 text-lg bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all duration-300"
                data-testid="button-dashboard"
              >
                {t('nav.dashboard' as any)}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}