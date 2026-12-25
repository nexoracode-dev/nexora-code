import { useMutation } from '@tanstack/react-query';
import { useLocation } from 'wouter';
import { Layout } from '@/components/Layout';
import { useTranslation } from '@/hooks/useLanguage';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { opportunitiesApi } from '@/api/opportunities';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { queryClient } from '@/lib/queryClient';

const createOpportunitySchema = z.object({
  title: z.string().min(1, 'العنوان مطلوب'),
  description: z.string().optional(),
  organization: z.string().optional(),
  startDate: z.string().min(1, 'تاريخ البداية مطلوب'),
  endDate: z.string().optional(),
  category: z.enum(["training", "environmental", "legal", "financial", "technical", 
    "educational", "healthcare", "social", "cultural", "sports", 
    "humanitarian", "scientific", "administrative", "safety", "religious"]).default("social"),
  location: z.string().optional(),
  requiredHours: z.union([z.number(), z.string()]).pipe(z.coerce.number().min(1)).default(8),
  maxVolunteers: z.union([z.number(), z.string()]).pipe(z.coerce.number().min(1)).default(50),
  skillsRequired: z.array(z.string()).optional(),
  benefits: z.array(z.string()).optional(),
  contactEmail: z.string().email().optional().or(z.literal("")),
  contactPhone: z.string().optional(),
  
  // Enhanced fields
  participationType: z.enum(["individual", "team", "both"]).default("individual"),
  genderRequirement: z.enum(["male", "female", "both"]).default("both"),
  educationLevel: z.enum(["high_school", "diploma", "bachelor", "master", "phd", "any"]).default("any"),
  attendanceMode: z.enum(["in_person", "remote", "hybrid"]).default("in_person"),
  isHajjUmrahService: z.boolean().default(false),
  isUrgent: z.boolean().default(false),
  supportsDisability: z.boolean().default(false),
  requiresInterview: z.boolean().default(false),
  employeeBenefits: z.array(z.string()).optional(),
  organizationSupport: z.array(z.string()).optional(),
  requiredSpecialty: z.enum(["medicine", "engineering", "business", "education", "law", "it", 
    "marketing", "design", "accounting", "hr", "languages", "any"]).default("any"),
  minAge: z.union([z.number(), z.string()]).pipe(z.coerce.number().min(16).max(100)).default(16),
  maxAge: z.union([z.number(), z.string()]).pipe(z.coerce.number().min(16).max(100)).default(65),
});

export default function CreateOpportunity() {
  const { t } = useTranslation();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const form = useForm({
    resolver: zodResolver(createOpportunitySchema),
    defaultValues: {
      title: '',
      description: '',
      organization: '',
      startDate: '',
      endDate: '',
      category: 'social' as const,
      location: '',
      requiredHours: 8,
      maxVolunteers: 50,
      skillsRequired: [],
      benefits: [],
      contactEmail: '',
      contactPhone: '',
      participationType: 'individual' as const,
      genderRequirement: 'both' as const,
      educationLevel: 'any' as const,
      attendanceMode: 'in_person' as const,
      isHajjUmrahService: false,
      isUrgent: false,
      supportsDisability: false,
      requiresInterview: false,
      employeeBenefits: [],
      organizationSupport: [],
      requiredSpecialty: 'any' as const,
      minAge: 16,
      maxAge: 65,
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: z.infer<typeof createOpportunitySchema>) => {
      return opportunitiesApi.create(data);
    },
    onSuccess: () => {
      toast({
        title: t('common.success'),
        description: 'Opportunity created successfully!',
      });
      queryClient.invalidateQueries({ queryKey: ['/api/opportunities'] });
      setLocation('/opportunities');
    },
    onError: (error: any) => {
      toast({
        title: t('common.error'),
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: z.infer<typeof createOpportunitySchema>) => {
    createMutation.mutate(data);
  };

  const goBack = () => {
    setLocation('/opportunities');
  };

  return (
    <Layout title={t('opportunities.createNew')} description={t('opportunities.createSubtitle')}>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={goBack} data-testid="button-back">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </div>

        {/* Form */}
        <div className="max-w-4xl">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              
              {/* أساسيات الفرصة */}
              <Card>
                <CardHeader>
                  <CardTitle>المعلومات الأساسية</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>العنوان *</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="اكتب عنوان الفرصة التطوعية"
                              data-testid="input-title"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="organization"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>اسم المنظمة</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="اسم الجهة أو المنظمة"
                              data-testid="input-organization"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>الوصف</FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            rows={4}
                            placeholder="اكتب وصفاً مفصلاً للفرصة التطوعية، المهام المطلوبة، والهدف منها..."
                            data-testid="textarea-description"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                      control={form.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>مجال الفرصة</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-category">
                                <SelectValue placeholder="اختر المجال" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="training">تدريبي</SelectItem>
                              <SelectItem value="environmental">بيئي</SelectItem>
                              <SelectItem value="healthcare">صحي</SelectItem>
                              <SelectItem value="educational">تعليمي</SelectItem>
                              <SelectItem value="social">اجتماعي</SelectItem>
                              <SelectItem value="humanitarian">إنساني</SelectItem>
                              <SelectItem value="technical">تقني</SelectItem>
                              <SelectItem value="cultural">ثقافي</SelectItem>
                              <SelectItem value="sports">رياضي</SelectItem>
                              <SelectItem value="religious">ديني</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>الموقع</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="المدينة أو المكان"
                              data-testid="input-location"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="attendanceMode"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>نمط الحضور</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-attendance">
                                <SelectValue placeholder="اختر نمط الحضور" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="in_person">حضوري</SelectItem>
                              <SelectItem value="remote">عن بُعد</SelectItem>
                              <SelectItem value="hybrid">هجين</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* التوقيت والمقاعد */}
              <Card>
                <CardHeader>
                  <CardTitle>التوقيت والمشاركة</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="startDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>تاريخ البداية *</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              type="date"
                              data-testid="input-start-date"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="endDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>تاريخ النهاية</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              type="date"
                              data-testid="input-end-date"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                      control={form.control}
                      name="requiredHours"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>عدد الساعات المطلوبة</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              type="number"
                              min="1"
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 8)}
                              data-testid="input-hours"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="maxVolunteers"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>عدد المقاعد المتاحة</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              type="number"
                              min="1"
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 50)}
                              data-testid="input-max-volunteers"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="participationType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>نوع المشاركة</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-participation">
                                <SelectValue placeholder="اختر نوع المشاركة" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="individual">فردي</SelectItem>
                              <SelectItem value="team">جماعي</SelectItem>
                              <SelectItem value="both">كلاهما</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* متطلبات المتطوعين */}
              <Card>
                <CardHeader>
                  <CardTitle>متطلبات المتطوعين</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                      control={form.control}
                      name="genderRequirement"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>الجنس المطلوب</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-gender">
                                <SelectValue placeholder="اختر الجنس" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="male">ذكور فقط</SelectItem>
                              <SelectItem value="female">إناث فقط</SelectItem>
                              <SelectItem value="both">كلا الجنسين</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="educationLevel"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>المؤهل الدراسي</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-education">
                                <SelectValue placeholder="اختر المؤهل" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="high_school">ثانوية عامة</SelectItem>
                              <SelectItem value="diploma">دبلوم</SelectItem>
                              <SelectItem value="bachelor">بكالوريوس</SelectItem>
                              <SelectItem value="master">ماجستير</SelectItem>
                              <SelectItem value="phd">دكتوراه</SelectItem>
                              <SelectItem value="any">أي مؤهل</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="requiredSpecialty"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>التخصص المطلوب</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-specialty">
                                <SelectValue placeholder="اختر التخصص" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="medicine">طب</SelectItem>
                              <SelectItem value="engineering">هندسة</SelectItem>
                              <SelectItem value="business">إدارة أعمال</SelectItem>
                              <SelectItem value="education">تعليم</SelectItem>
                              <SelectItem value="law">قانون</SelectItem>
                              <SelectItem value="it">تقنية معلومات</SelectItem>
                              <SelectItem value="marketing">تسويق</SelectItem>
                              <SelectItem value="design">تصميم</SelectItem>
                              <SelectItem value="accounting">محاسبة</SelectItem>
                              <SelectItem value="hr">موارد بشرية</SelectItem>
                              <SelectItem value="languages">لغات</SelectItem>
                              <SelectItem value="any">أي تخصص</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="minAge"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>الحد الأدنى للعمر</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              type="number"
                              min="16"
                              max="100"
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 16)}
                              data-testid="input-min-age"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="maxAge"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>الحد الأقصى للعمر</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              type="number"
                              min="16"
                              max="100"
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 65)}
                              data-testid="input-max-age"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* خصائص الفرصة */}
              <Card>
                <CardHeader>
                  <CardTitle>خصائص الفرصة</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="isUrgent"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">فرصة عاجلة</FormLabel>
                            <div className="text-sm text-muted-foreground">
                              هل تحتاج هذه الفرصة لتعبئة سريعة؟
                            </div>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              data-testid="switch-urgent"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="isHajjUmrahService"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">خدمة ضيوف الرحمن</FormLabel>
                            <div className="text-sm text-muted-foreground">
                              هل ترتبط بخدمة الحجاج والمعتمرين؟
                            </div>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              data-testid="switch-hajj"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="supportsDisability"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">تدعم ذوي الإعاقة</FormLabel>
                            <div className="text-sm text-muted-foreground">
                              هل تناسب الأشخاص ذوي الإعاقة؟
                            </div>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              data-testid="switch-disability"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="requiresInterview"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">تطلب مقابلة</FormLabel>
                            <div className="text-sm text-muted-foreground">
                              هل تتطلب مقابلة شخصية؟
                            </div>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              data-testid="switch-interview"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* معلومات التواصل */}
              <Card>
                <CardHeader>
                  <CardTitle>معلومات التواصل</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="contactEmail"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>البريد الإلكتروني</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              type="email"
                              placeholder="contact@organization.com"
                              data-testid="input-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="contactPhone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>رقم الهاتف</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="+966501234567"
                              data-testid="input-phone"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* أزرار التحكم */}
              <div className="flex items-center gap-4 pt-4">
                <Button
                  type="submit"
                  disabled={createMutation.isPending}
                  data-testid="button-create-opportunity"
                  size="lg"
                  className="px-8"
                >
                  {createMutation.isPending && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  إنشاء الفرصة
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="lg"
                  onClick={goBack}
                  data-testid="button-cancel"
                >
                  إلغاء
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </Layout>
  );
}
