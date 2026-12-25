// client/src/pages/volunteers/create.tsx
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Layout } from "@/components/Layout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { volunteersApi } from "@/api/volunteers";
import { useMutation } from "@tanstack/react-query";
import { useLocation, Link } from "wouter";
import { useTranslation } from "@/hooks/useLanguage";

// ملاحظة: تركت رسائل Zod الافتراضية لتفادي الاعتماد على مفاتيح ترجمة إضافية.
// إذا رغبت برسائل تحقق مترجمة، نقدر نضيف مفاتيح "validation.*" ونبني الـschema داخل الكومبوننت مع t().

const schema = z.object({
  userId: z.coerce.number().int().min(1),
  major: z.string().min(2),
  year: z.coerce.number().int().min(1),
  phone: z.string().min(8),
});

type FormData = z.infer<typeof schema>;

export default function CreateVolunteer() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  // حماية: فقط المديرين يصلون للصفحة
  if (user?.role !== "admin") {
    return (
      <Layout
        title={t("volunteers.addVolunteer")}
        description={t("auth.accessDenied")}
      >
        <p className="p-6 text-center text-red-500">
          🛑 {t("auth.adminAccessRequired")}
        </p>
      </Layout>
    );
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const mutation = useMutation({
    mutationFn: (data: FormData) => volunteersApi.create(data),
    onSuccess: () => {
      toast({
        title: t("common.success"),
        description: t("volunteers.addVolunteer"),
      });
      setLocation("/volunteers");
    },
    onError: (error: any) => {
      toast({
        title: t("common.error"),
        description: error?.message ?? t("common.error"),
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData) => mutation.mutate(data);

  return (
    <Layout
      title={t("volunteers.addVolunteer")}
      description={t("volunteers.subtitle")} // استخدم مفتاحاً آخر إذا أردت وصفاً خاصاً بالإنشاء
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-2xl mx-auto space-y-6 p-8 bg-card rounded-2xl shadow-sm"
      >
        {/* رقم المستخدم */}
        <div className="space-y-1.5">
          <Label className="font-medium">{t("form.userId")}</Label>
          <Input
            type="number"
            placeholder="123"
            {...register("userId", { valueAsNumber: true })}
          />
          {errors.userId && (
            <p className="text-red-500 text-sm">
              {String(errors.userId.message || t("common.error"))}
            </p>
          )}
        </div>

        {/* التخصص */}
        <div className="space-y-1.5">
          <Label className="font-medium">{t("form.major")}</Label>
          <Input
            type="text"
            placeholder="علوم حاسب، إدارة…"
            {...register("major")}
          />
          {errors.major && (
            <p className="text-red-500 text-sm">
              {String(errors.major.message || t("common.error"))}
            </p>
          )}
        </div>

        {/* السنة الدراسية */}
        <div className="space-y-1.5">
          <Label className="font-medium">{t("form.year")}</Label>
          <Input
            type="number"
            placeholder="4"
            {...register("year", { valueAsNumber: true })}
          />
          {errors.year && (
            <p className="text-red-500 text-sm">
              {String(errors.year.message || t("common.error"))}
            </p>
          )}
        </div>

        {/* رقم الهاتف */}
        <div className="space-y-1.5">
          <Label className="font-medium">{t("form.phone")}</Label>
          <Input
            type="text"
            placeholder="+9665XXXXXXXX"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="text-red-500 text-sm">
              {String(errors.phone.message || t("common.error"))}
            </p>
          )}
        </div>

        {/* زر الإضافة */}
        <Button
          type="submit"
          className="w-full bg-teal-600 hover:bg-teal-700 text-white"
        >
          {mutation.isPending
            ? t("common.loading")
            : t("volunteers.addVolunteer")}
        </Button>

        {/* زر الرجوع */}
        <div className="text-center mt-1">
          <Link href="/volunteers">
            <Button
              type="button"
              variant="ghost"
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              ⬅️ {t("actions.back")}
            </Button>
          </Link>
        </div>
      </form>
    </Layout>
  );
}
