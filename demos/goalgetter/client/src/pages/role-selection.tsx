import { useLocation } from 'wouter';
import { useTranslation } from '@/hooks/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { HandHeart, GraduationCap, Building2, Users, Target, BookOpen } from 'lucide-react';
import authBg from '@assets/generated_images/Architectural_login_background_68aaeb0c.png';

export default function RoleSelection() {
  const [, setLocation] = useLocation();
  const { currentLanguage } = useTranslation();

  const handleRoleSelection = (role: 'student' | 'admin') => {
    // انتقال إلى صفحة تسجيل الدخول مع تمرير الدور المحدد
    setLocation(`/auth?role=${role}`);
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
      <div className="absolute inset-0 bg-gradient-to-br from-teal-900/60 via-blue-900/50 to-purple-900/40" />
      
      {/* Language Switcher - Top Right */}
      <div className="absolute top-4 right-4 z-20">
        <LanguageSwitcher />
      </div>

      {/* Center Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-12 sm:py-16 relative z-10 overflow-x-hidden">
        <div className="w-full max-w-4xl">
          {/* Main Header */}
          <div className="text-center mb-8 sm:mb-12">
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-5">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-xl shrink-0">
                  <HandHeart className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <div className="text-right">
                  <h1 className="text-xl sm:text-3xl font-bold text-white">المنصة الوطنية</h1>
                  <p className="text-sm sm:text-lg text-teal-200">للعمل التطوعي</p>
                </div>
              </div>
              <div className="hidden sm:block w-px h-16 bg-white/30 mx-2" />
              <div className="text-left">
                <h1 className="text-xl sm:text-3xl font-bold text-white">VolunteerLink</h1>
                <p className="text-sm sm:text-lg text-teal-200">National Platform</p>
              </div>
            </div>
            <p className="text-base sm:text-xl text-white/90 max-w-2xl mx-auto px-2">
              {currentLanguage.code === 'ar' 
                ? 'اختر نوع حسابك للدخول إلى المنصة الوطنية للعمل التطوعي' 
                : 'Choose your account type to access the National Volunteer Platform'
              }
            </p>
          </div>

          {/* Role Selection Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* Student Card */}
            <Card 
              className="bg-white/95 backdrop-blur-sm shadow-2xl border-0 hover:shadow-3xl transition-all duration-300 hover:scale-105 cursor-pointer group overflow-hidden"
              onClick={() => handleRoleSelection('student')}
              data-testid="card-student"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-teal-50 to-cyan-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <CardHeader className="text-center pb-4 relative">
                <div className="flex justify-center mb-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <GraduationCap className="w-10 h-10 text-white" />
                  </div>
                </div>
                <CardTitle className="text-2xl font-bold text-gray-800 mb-2">
                  {currentLanguage.code === 'ar' ? 'الطلاب' : 'Students'}
                </CardTitle>
                <CardDescription className="text-gray-600 text-base">
                  {currentLanguage.code === 'ar' 
                    ? 'للطلاب الباحثين عن فرص تطوعية لبناء خبراتهم ومهاراتهم المهنية' 
                    : 'For students seeking volunteer opportunities to build professional experience and skills'
                  }
                </CardDescription>
              </CardHeader>
              <CardContent className="relative">
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-gray-700">
                    <BookOpen className="w-5 h-5 text-teal-600" />
                    <span className="text-sm">
                      {currentLanguage.code === 'ar' 
                        ? 'اكتساب خبرة عملية في مجالك' 
                        : 'Gain practical experience in your field'
                      }
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <Target className="w-5 h-5 text-teal-600" />
                    <span className="text-sm">
                      {currentLanguage.code === 'ar' 
                        ? 'تطوير مهارات قيادية ومهنية' 
                        : 'Develop leadership and professional skills'
                      }
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <Users className="w-5 h-5 text-teal-600" />
                    <span className="text-sm">
                      {currentLanguage.code === 'ar' 
                        ? 'بناء شبكة علاقات مهنية' 
                        : 'Build professional networking'
                      }
                    </span>
                  </div>
                </div>
                <Button 
                  className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-medium py-3 rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300"
                  onClick={() => handleRoleSelection('student')}
                  data-testid="button-select-student"
                >
                  {currentLanguage.code === 'ar' ? 'الدخول كطالب' : 'Login as Student'}
                </Button>
              </CardContent>
            </Card>

            {/* Admin Card */}
            <Card 
              className="bg-white/95 backdrop-blur-sm shadow-2xl border-0 hover:shadow-3xl transition-all duration-300 hover:scale-105 cursor-pointer group overflow-hidden"
              onClick={() => handleRoleSelection('admin')}
              data-testid="card-admin"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-teal-50 to-cyan-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <CardHeader className="text-center pb-4 relative">
                <div className="flex justify-center mb-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Building2 className="w-10 h-10 text-white" />
                  </div>
                </div>
                <CardTitle className="text-2xl font-bold text-gray-800 mb-2">
                  {currentLanguage.code === 'ar' ? 'الإدارة' : 'Administration'}
                </CardTitle>
                <CardDescription className="text-gray-600 text-base">
                  {currentLanguage.code === 'ar' 
                    ? 'للمنظمات والشركات والجهات الحكومية التي تريد إنشاء فرص تطوعية' 
                    : 'For organizations, companies, and government entities creating volunteer opportunities'
                  }
                </CardDescription>
              </CardHeader>
              <CardContent className="relative">
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-gray-700">
                    <Building2 className="w-5 h-5 text-teal-600" />
                    <span className="text-sm">
                      {currentLanguage.code === 'ar' 
                        ? 'إنشاء ونشر الفرص التطوعية' 
                        : 'Create and publish volunteer opportunities'
                      }
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <Users className="w-5 h-5 text-teal-600" />
                    <span className="text-sm">
                      {currentLanguage.code === 'ar' 
                        ? 'إدارة ومتابعة المتطوعين' 
                        : 'Manage and track volunteers'
                      }
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <Target className="w-5 h-5 text-teal-600" />
                    <span className="text-sm">
                      {currentLanguage.code === 'ar' 
                        ? 'الوصول لأفضل المواهب' 
                        : 'Access to top talent'
                      }
                    </span>
                  </div>
                </div>
                <Button 
                  className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-medium py-3 rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300"
                  onClick={() => handleRoleSelection('admin')}
                  data-testid="button-select-admin"
                >
                  {currentLanguage.code === 'ar' ? 'الدخول للإدارة' : 'Login as Admin'}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Bottom Info */}
          <div className="text-center mt-12">
            <p className="text-white/80 text-sm mb-4">
              {currentLanguage.code === 'ar' 
                ? 'منصة العمل التطوعي الرسمية - تحت إشراف وزارة الموارد البشرية والتنمية الاجتماعية' 
                : 'Official Volunteer Platform - Under the supervision of Ministry of Human Resources and Social Development'
              }
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Stats */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 w-full max-w-4xl px-4">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-white/90 text-sm bg-black/20 backdrop-blur-sm rounded-2xl py-4 px-6">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <Users className="w-4 h-4 text-teal-400" />
            <span className="font-medium">
              {currentLanguage.code === 'ar' ? 'منصة العمل التطوعي الوطنية' : 'National Volunteering Platform'}
            </span>
          </div>
          <div className="hidden sm:block w-px h-6 bg-white/30" />
          <div className="flex items-center gap-2 whitespace-nowrap">
            <Building2 className="w-4 h-4 text-teal-500" />
            <span className="font-medium">
              {currentLanguage.code === 'ar' ? 'خدمة الجامعات والشركات السعودية' : 'Serving Saudi Universities & Companies'}
            </span>
          </div>
          <div className="hidden sm:block w-px h-6 bg-white/30" />
          <div className="flex items-center gap-2 whitespace-nowrap">
            <Target className="w-4 h-4 text-teal-600" />
            <span className="font-medium">
              {currentLanguage.code === 'ar' ? 'تطوير المهارات المهنية' : 'Professional Skills Development'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}