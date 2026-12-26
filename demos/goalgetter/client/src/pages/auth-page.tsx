import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useTranslation } from '@/hooks/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLocation } from 'wouter';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, HandHeart, Building2, Users, Target } from 'lucide-react';
import authBg from '@assets/generated_images/Architectural_login_background_68aaeb0c.png';

const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});

const registerSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Valid email is required'),
  university: z.string().min(1, 'University selection is required'),
});

// Saudi Universities and Institutions
const saudiUniversities = [
  // Government Universities
  { value: 'ksu', label: 'جامعة الملك سعود - King Saud University' },
  { value: 'kau', label: 'جامعة الملك عبد العزيز - King Abdulaziz University' },
  { value: 'kfupm', label: 'جامعة الملك فهد للبترول والمعادن - KFUPM' },
  { value: 'kfu', label: 'جامعة الملك فيصل - King Faisal University' },
  { value: 'kkau', label: 'جامعة الملك خالد - King Khalid University' },
  { value: 'kku', label: 'جامعة الملك خالد - King Khalid University' },
  { value: 'iu', label: 'الجامعة الإسلامية بالمدينة المنورة - Islamic University' },
  { value: 'imsiu', label: 'جامعة الإمام محمد بن سعود الإسلامية - Imam Muhammad bin Saud Islamic University' },
  { value: 'umm_alqura', label: 'جامعة أم القرى - Umm Al-Qura University' },
  { value: 'taibah', label: 'جامعة طيبة - Taibah University' },
  { value: 'qassim', label: 'جامعة القصيم - Qassim University' },
  { value: 'taif', label: 'جامعة الطائف - Taif University' },
  { value: 'jazan', label: 'جامعة جازان - Jazan University' },
  { value: 'hail', label: 'جامعة حائل - University of Hail' },
  { value: 'tabuk', label: 'جامعة تبوك - University of Tabuk' },
  { value: 'najran', label: 'جامعة نجران - Najran University' },
  { value: 'baha', label: 'جامعة الباحة - Al-Baha University' },
  { value: 'jouf', label: 'جامعة الجوف - Al-Jouf University' },
  { value: 'northern_border', label: 'جامعة الحدود الشمالية - Northern Border University' },
  { value: 'princess_nora', label: 'جامعة الأميرة نورا بنت عبد الرحمن - Princess Nourah University' },
  { value: 'saudi_electronic', label: 'الجامعة السعودية الإلكترونية - Saudi Electronic University' },
  { value: 'shaqra', label: 'جامعة شقراء - Shaqra University' },
  { value: 'majmaah', label: 'جامعة المجمعة - Majmaah University' },
  { value: 'kaust', label: 'جامعة الملك عبد الله للعلوم والتقنية - KAUST' },
  { value: 'aou', label: 'الجامعة العربية المفتوحة - Arab Open University' },
  
  // Private Universities
  { value: 'alfaisal', label: 'جامعة الفيصل - Alfaisal University' },
  { value: 'effat', label: 'جامعة عفت - Effat University' },
  { value: 'dar_al_hekma', label: 'جامعة دار الحكمة - Dar Al-Hekma University' },
  { value: 'prince_sultan', label: 'جامعة الأمير سلطان - Prince Sultan University' },
  { value: 'prince_mohammad', label: 'جامعة الأمير محمد بن فهد - Prince Mohammad Bin Fahd University' },
  { value: 'riyadh_colleges', label: 'كليات الرياض - Riyadh Colleges' },
  { value: 'arab_east_colleges', label: 'كليات الشرق العربي - Arab East Colleges' },
  { value: 'almaarefa', label: 'جامعة المعرفة - Almaarefa University' },
  { value: 'yamamah', label: 'جامعة اليمامة - Yamamah University' },
  { value: 'riyadh_elm', label: 'جامعة رياض العلم - Riyadh Elm University' },
  
  // Technical Colleges
  { value: 'tvtc', label: 'المؤسسة العامة للتدريب التقني والمهني - TVTC' },
  { value: 'technical_college', label: 'الكلية التقنية - Technical College' },
  { value: 'community_college', label: 'كليات المجتمع - Community Colleges' },
  
  // Other Institutions
  { value: 'military_college', label: 'الكلية الحربية - Military College' },
  { value: 'security_college', label: 'كلية الأمن - Security College' },
  { value: 'aviation_college', label: 'كلية الطيران - Aviation College' },
  { value: 'health_sciences', label: 'كليات العلوم الصحية - Health Sciences Colleges' },
];

// Major Saudi Companies, Organizations & Government Entities
const saudiCompanies = [
  // Government Ministries & Entities
  { value: 'moh', label: 'وزارة الصحة - Ministry of Health' },
  { value: 'moe', label: 'وزارة التعليم - Ministry of Education' },
  { value: 'mhrsd', label: 'وزارة الموارد البشرية والتنمية الاجتماعية - MHRSD' },
  { value: 'mci', label: 'وزارة التجارة والاستثمار - Ministry of Commerce and Investment' },
  { value: 'mewa', label: 'وزارة البيئة والمياه والزراعة - MEWA' },
  { value: 'mof', label: 'وزارة المالية - Ministry of Finance' },
  { value: 'moi', label: 'وزارة الداخلية - Ministry of Interior' },
  { value: 'mod', label: 'وزارة الدفاع - Ministry of Defense' },
  { value: 'sama', label: 'البنك المركزي السعودي - SAMA' },
  { value: 'cma', label: 'هيئة السوق المالية - CMA' },
  { value: 'citc', label: 'هيئة الاتصالات وتقنية المعلومات - CITC' },
  { value: 'sfda', label: 'هيئة الغذاء والدواء - SFDA' },
  
  // Energy & Oil
  { value: 'aramco', label: 'أرامكو السعودية - Saudi Aramco' },
  { value: 'sabic', label: 'سابك - SABIC' },
  { value: 'maaden', label: 'معادن - Maaden' },
  { value: 'sadara', label: 'صدارة للكيميائيات - Sadara Chemical Company' },
  { value: 'swcc', label: 'شركة المياه الوطنية - SWCC' },
  { value: 'sec', label: 'الشركة السعودية للكهرباء - SEC' },
  { value: 'acwa_power', label: 'أكوا باور - ACWA Power' },
  { value: 'luberef', label: 'لوبريف - Luberef' },
  
  // Banking & Finance - Government
  { value: 'sidf', label: 'صندوق التنمية الصناعية - SIDF' },
  { value: 'pif', label: 'صندوق الاستثمارات العامة - PIF' },
  { value: 'kafalah', label: 'برنامج كفالة - Kafalah Program' },
  { value: 'redf', label: 'صندوق التنمية الريفية - REDF' },
  
  // Banking & Finance - Private
  { value: 'rajhi_bank', label: 'مصرف الراجحي - Al Rajhi Bank' },
  { value: 'ncb', label: 'البنك الأهلي التجاري - NCB' },
  { value: 'riyad_bank', label: 'بنك الرياض - Riyad Bank' },
  { value: 'samba', label: 'سامبا - Samba Financial Group' },
  { value: 'alinma_bank', label: 'بنك الإنماء - Alinma Bank' },
  { value: 'fransi_bank', label: 'البنك السعودي الفرنسي - Banque Saudi Fransi' },
  { value: 'abb_bank', label: 'البنك العربي الوطني - Arab National Bank' },
  { value: 'saab_bank', label: 'البنك السعودي البريطاني - SAAB' },
  { value: 'jazira_bank', label: 'بنك الجزيرة - Bank AlJazira' },
  { value: 'albilad_bank', label: 'بنك البلاد - Albilad Bank' },
  
  // Telecommunications & Technology
  { value: 'stc', label: 'الاتصالات السعودية - STC' },
  { value: 'mobily', label: 'موبايلي - Mobily' },
  { value: 'zain_sa', label: 'زين السعودية - Zain Saudi Arabia' },
  { value: 'elm', label: 'شركة علم - Elm Company' },
  { value: 'solutions_by_stc', label: 'الحلول من stc - Solutions by stc' },
  { value: 'saudi_post', label: 'البريد السعودي - Saudi Post' },
  { value: 'misk', label: 'مؤسسة مسك الخيرية - Misk Foundation' },
  
  // Construction & Real Estate
  { value: 'binladin', label: 'مجموعة بن لادن - Binladin Group' },
  { value: 'aecom', label: 'إيكوم الشرق الأوسط - AECOM Middle East' },
  { value: 'dar_al_riyadh', label: 'دار الرياض - Dar Al Riyadh' },
  { value: 'emaar_ec', label: 'إعمار المدينة الاقتصادية - Emaar EC' },
  { value: 'rcjy', label: 'شركة رؤوم القابضة - RCJY' },
  { value: 'nesma', label: 'شركة نسما - Nesma Company' },
  { value: 'al_muhaidib', label: 'مجموعة المحيدب - Al Muhaidib Group' },
  
  // Healthcare
  { value: 'sgh', label: 'المجموعة السعودية للخدمات الصحية - Saudi German Hospital' },
  { value: 'nmc_healthcare', label: 'إن إم سي للرعاية الصحية - NMC Healthcare' },
  { value: 'mouwasat', label: 'المواساة - Mouwasat Medical Services' },
  { value: 'dallah', label: 'مجموعة دله الصحية - Dallah Healthcare' },
  { value: 'sulaiman_alhabib', label: 'مجموعة د. سليمان الحبيب - Dr. Sulaiman Al Habib Group' },
  
  // Airlines & Transportation
  { value: 'saudia', label: 'الخطوط السعودية - Saudia' },
  { value: 'flynas', label: 'طيران ناس - Flynas' },
  { value: 'flyadeal', label: 'فلاي أديل - Flyadeal' },
  { value: 'gaca', label: 'الهيئة العامة للطيران المدني - GACA' },
  { value: 'saptco', label: 'شركة النقل الجماعي - SAPTCO' },
  
  // Retail & Consumer
  { value: 'almarai', label: 'المراعي - Almarai' },
  { value: 'savola', label: 'مجموعة صافولا - Savola Group' },
  { value: 'jarir', label: 'مكتبة جرير - Jarir Bookstore' },
  { value: 'extra', label: 'اكسترا - eXtra' },
  { value: 'panda', label: 'بنده - Panda' },
  { value: 'carrefour_sa', label: 'كارفور السعودية - Carrefour Saudi Arabia' },
  { value: 'danube', label: 'الدانوب - Danube' },
  
  // Charitable Organizations
  { value: 'king_salman_relief', label: 'مركز الملك سلمان للإغاثة - King Salman Humanitarian Aid' },
  { value: 'red_crescent', label: 'الهلال الأحمر السعودي - Saudi Red Crescent' },
  { value: 'ehsan_platform', label: 'منصة إحسان - Ehsan Platform' },
  { value: 'alwaleed_foundation', label: 'مؤسسة الوليد الخيرية - Alwaleed Philanthropies' },
  { value: 'al_bir_society', label: 'جمعية البر الخيرية - Al Bir Charitable Society' },
  { value: 'charitable_foundation', label: 'مؤسسة خيرية أخرى - Other Charitable Foundation' },
  
  // Mega Projects
  { value: 'neom', label: 'نيوم - NEOM' },
  { value: 'red_sea_global', label: 'البحر الأحمر العالمية - Red Sea Global' },
  { value: 'qiddiya', label: 'القدية - Qiddiya' },
  { value: 'alula', label: 'العلا - AlUla' },
  { value: 'diriyah_gate', label: 'بوابة الدرعية - Diriyah Gate' },
  { value: 'amaala', label: 'أمالا - AMAALA' },
  
  // Government Entities & Programs
  { value: 'monsha_at', label: 'منشآت - Monsha\'at' },
  { value: 'hrdf', label: 'صندوق تنمية الموارد البشرية - HRDF' },
  { value: 'vision_2030', label: 'رؤية السعودية 2030 - Saudi Vision 2030' },
  { value: 'ntp', label: 'برنامج التحول الوطني - NTP' },
  { value: 'digital_gov', label: 'هيئة الحكومة الرقمية - DGA' },
  { value: 'ncdc', label: 'المركز الوطني للتطوير الرقمي - NCDC' },
  
  // Other Organizations
  { value: 'other_government', label: 'جهة حكومية أخرى - Other Government Entity' },
  { value: 'other_private', label: 'شركة خاصة أخرى - Other Private Company' },
  { value: 'other_charity', label: 'جمعية خيرية أخرى - Other Charitable Organization' },
];

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [, setLocation] = useLocation();
  const { user, loginMutation, registerMutation } = useAuth();
  const { t, currentLanguage } = useTranslation();
  
  // استخراج نوع الدور من URL parameters
  const urlParams = new URLSearchParams(window.location.search);
  const selectedRole = urlParams.get('role') || 'student';

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      setLocation('/dashboard');
    }
  }, [user, setLocation]);

  const loginForm = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  const registerForm = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: '',
      password: '',
      name: '',
      email: '',
      university: '',
    },
  });

  const onLoginSubmit = (data: z.infer<typeof loginSchema>) => {
    // SECURITY: Never log passwords - only log safe debugging info
    if (process.env.NODE_ENV === 'development') {
      console.log('Login attempt for username:', data.username);
    }
    loginMutation.mutate(data, {
      onSuccess: (userData) => {
        if (process.env.NODE_ENV === 'development') {
          console.log('Login successful, user data:', userData);
        }
        // انتظار قصير للتأكد من تحديث حالة المستخدم
        setTimeout(() => {
          setLocation('/dashboard');
        }, 100);
      },
      onError: (error) => {
        if (process.env.NODE_ENV === 'development') {
          console.error('Login failed:', error.message);
        }
      }
    });
  };

  const onRegisterSubmit = (data: z.infer<typeof registerSchema>) => {
    // SECURITY: Never log passwords - only log safe debugging info
    if (process.env.NODE_ENV === 'development') {
      console.log('Registration attempt for username:', data.username, 'email:', data.email);
    }
    registerMutation.mutate(data, {
      onSuccess: (userData) => {
        if (process.env.NODE_ENV === 'development') {
          console.log('Registration successful, user data:', userData);
        }
        // انتظار قصير للتأكد من تحديث حالة المستخدم
        setTimeout(() => {
          setLocation('/dashboard');
        }, 100);
      },
      onError: (error) => {
        if (process.env.NODE_ENV === 'development') {
          console.error('Registration failed:', error.message);
        }
      }
    });
  };

  return (
    <div 
      className="min-h-screen flex relative"
      style={{
        backgroundImage: `url(${authBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />
      
      {/* Language Switcher - Top Right */}
      <div className="absolute top-4 right-4 z-20">
        <LanguageSwitcher />
      </div>

      {/* Center Content */}
      <div className="flex-1 flex items-center justify-center px-4 relative z-10">
        <div className="w-full max-w-lg">
          <Card className="bg-white/95 backdrop-blur-sm shadow-2xl border-0">
            <CardHeader className="text-center pb-4">
              {/* Back to Role Selection */}
              <div className="flex justify-start mb-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setLocation('/')}
                  className="text-gray-600 hover:text-gray-800"
                  data-testid="button-back-to-role"
                >
                  {currentLanguage.code === 'ar' ? '→ العودة لاختيار نوع الحساب' : '← Back to Account Type'}
                </Button>
              </div>
              
              {/* Logo and Branding */}
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center">
                    <HandHeart className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <h1 className="text-xl font-bold text-teal-600">المنصة الوطنية</h1>
                    <p className="text-sm text-teal-500">المنصة الوطنية</p>
                  </div>
                </div>
                <div className="w-px h-12 bg-gray-300 mx-2" />
                <div className="text-left">
                  <h1 className="text-xl font-bold text-teal-600">VolunteerLink</h1>
                  <p className="text-sm text-teal-500">National Platform</p>
                </div>
              </div>
              
              {/* Role Indicator */}
              <div className="mb-4 p-3 bg-teal-50 rounded-lg border border-teal-100">
                <p className="text-sm text-teal-700">
                  {selectedRole === 'student' 
                    ? (currentLanguage.code === 'ar' ? 'تسجيل الدخول كطالب' : 'Login as Student')
                    : (currentLanguage.code === 'ar' ? 'تسجيل الدخول للإدارة' : 'Login as Admin')
                  }
                </p>
              </div>
              
              <CardDescription className="text-gray-600">
                {isLogin ? t('auth.welcome') : t('auth.createAccount')}
              </CardDescription>
            </CardHeader>

            <CardContent>
              {isLogin ? (
                <Form {...loginForm}>
                  <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-6">
                    <div className="space-y-2">
                      <Label>{t('auth.username')}</Label>
                      <input
                        {...loginForm.register('username')}
                        placeholder={t('auth.username')}
                        data-testid="input-username"
                        autoComplete="username"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                      />
                      {loginForm.formState.errors.username && (
                        <p className="text-sm text-destructive">
                          {loginForm.formState.errors.username.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label>{t('auth.password')}</Label>
                      <input
                        {...loginForm.register('password')}
                        type="password"
                        placeholder={t('auth.password')}
                        data-testid="input-password"
                        autoComplete="current-password"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                      />
                      {loginForm.formState.errors.password && (
                        <p className="text-sm text-destructive">
                          {loginForm.formState.errors.password.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Button
                        className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-medium py-3 rounded-lg shadow-lg"
                        data-testid="button-demo-volunteer"
                        type="button"
                        onClick={() => onLoginSubmit({ username: "demo_volunteer", password: "demo123" })}
                      >
                        دخول كمتطوع / Demo Volunteer
                      </Button>
                      <Button
                        className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium py-3 rounded-lg shadow-lg"
                        data-testid="button-demo-org"
                        type="button"
                        onClick={() => onLoginSubmit({ username: "demo_org", password: "demo123" })}
                      >
                        دخول كمنظمة / Demo Organization
                      </Button>
                      <Button
                        className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-medium py-3 rounded-lg shadow-lg"
                        data-testid="button-demo-admin"
                        type="button"
                        onClick={() => onLoginSubmit({ username: "demo_admin", password: "demo123" })}
                      >
                        دخول كمدير / Demo Admin
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full text-gray-600 hover:text-gray-800"
                        data-testid="button-reset-demo"
                        type="button"
                        onClick={() => { localStorage.removeItem("goalgetter_demo_state"); localStorage.removeItem("demo_user"); window.location.reload(); }}
                      >
                        إعادة تعيين / Reset Demo
                      </Button>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-medium py-3 rounded-lg shadow-lg"
                      disabled={loginMutation.isPending}
                      data-testid="button-login"
                    >
                      {loginMutation.isPending && (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      )}
                      {currentLanguage.code === 'ar' ? 'الدخول' : 'Login'}
                    </Button>
                  </form>
                </Form>
              ) : (
                <Form {...registerForm}>
                  <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-4">
                    <div className="space-y-2">
                      <Label>{t('auth.username')}</Label>
                      <input
                        {...registerForm.register('username')}
                        placeholder={t('auth.username')}
                        data-testid="input-register-username"
                        autoComplete="username"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                      />
                      {registerForm.formState.errors.username && (
                        <p className="text-sm text-destructive">
                          {registerForm.formState.errors.username.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label>{t('auth.password')}</Label>
                      <input
                        {...registerForm.register('password')}
                        type="password"
                        placeholder={t('auth.password')}
                        data-testid="input-register-password"
                        autoComplete="new-password"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                      />
                      {registerForm.formState.errors.password && (
                        <p className="text-sm text-destructive">
                          {registerForm.formState.errors.password.message}
                        </p>
                      )}
                    </div>

                    <FormField
                      control={registerForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('form.name')}</FormLabel>
                          <Input 
                            {...field} 
                            placeholder={t('form.name')}
                            data-testid="input-register-name"
                          />
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={registerForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('form.email')}</FormLabel>
                          <Input 
                            {...field} 
                            type="email"
                            placeholder={t('form.email')}
                            data-testid="input-register-email"
                          />
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={registerForm.control}
                      name="university"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            {selectedRole === 'admin' 
                              ? (currentLanguage.code === 'ar' ? 'الشركة / المؤسسة' : 'Company / Organization')
                              : (currentLanguage.code === 'ar' ? 'الجامعة / المؤسسة التعليمية' : 'University / Educational Institution')
                            }
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <SelectTrigger data-testid="select-university">
                              <SelectValue placeholder={
                                selectedRole === 'admin' 
                                  ? (currentLanguage.code === 'ar' ? 'اختر شركتك' : 'Select your company')
                                  : (currentLanguage.code === 'ar' ? 'اختر جامعتك' : 'Select your university')
                              } />
                            </SelectTrigger>
                            <SelectContent className="max-h-60">
                              {(selectedRole === 'admin' ? saudiCompanies : saudiUniversities).map((organization) => (
                                <SelectItem key={organization.value} value={organization.value}>
                                  {organization.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />


                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-medium py-3 rounded-lg shadow-lg"
                      disabled={registerMutation.isPending}
                      data-testid="button-register"
                    >
                      {registerMutation.isPending && (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      )}
                      {currentLanguage.code === 'ar' ? 'تسجيل حساب جديد' : 'Create Account'}
                    </Button>
                  </form>
                </Form>
              )}

              <div className="mt-6 text-center">
                <Button
                  variant="link"
                  onClick={() => setIsLogin(!isLogin)}
                  data-testid="button-switch-auth-mode"
                >
                  {isLogin ? t('auth.switchToRegister') : t('auth.switchToLogin')}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

    </div>
  );
}
