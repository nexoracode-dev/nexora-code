import { useQuery } from "@tanstack/react-query";
import { Layout } from "@/components/Layout";
import { useTranslation } from "@/hooks/useLanguage";
import { useAuth } from "@/hooks/use-auth";
import { useRoleTheme } from "@/hooks/use-role-theme";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { volunteersApi } from "@/api/volunteers";
import { Plus, User, Phone, GraduationCap } from "lucide-react";
import { useState, useMemo } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  EnhancedSearch,
  SearchFilters,
  FilterOption,
  SortOption,
} from "@/components/ui/enhanced-search";
import { Link } from "wouter";

export default function VolunteersList() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { isAdminTheme } = useRoleTheme();

  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    searchQuery: "",
    filters: {},
    sortBy: undefined,
    sortDirection: "asc",
  });

  // 🚫 منع الوصول لغير الأدمن
  if (user?.role !== "admin") {
    return (
      <Layout title={t("nav.volunteers")} description={t("auth.accessDenied")}>
        <Card
          className={cn(
            isAdminTheme &&
              "border-primary/15 bg-gradient-to-br from-card to-card/95"
          )}
        >
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">
              {t("auth.adminAccessRequired")}
            </p>
          </CardContent>
        </Card>
      </Layout>
    );
  }

  // 🔄 جلب المتطوعين
  const { data: volunteers, isLoading } = useQuery({
    queryKey: ["/api/volunteers"],
    queryFn: volunteersApi.getAll,
  });

  // 🔍 فلترة وبحث
  const filteredVolunteers = useMemo(() => {
    let filtered = volunteers || [];

    if (searchFilters.searchQuery) {
      const query = searchFilters.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (volunteer) =>
          volunteer.userId.toString().includes(query) ||
          volunteer.major?.toLowerCase().includes(query) ||
          volunteer.phone?.includes(query) ||
          (volunteer.year && volunteer.year.toString().includes(query))
      );
    }

    Object.entries(searchFilters.filters).forEach(([key, value]) => {
      if (value && value !== "all") {
        switch (key) {
          case "hasInfo":
            if (value === "complete") {
              filtered = filtered.filter((v) => v.major && v.phone && v.year);
            } else if (value === "incomplete") {
              filtered = filtered.filter(
                (v) => !v.major || !v.phone || !v.year
              );
            }
            break;
        }
      }
    });

    if (searchFilters.sortBy) {
      filtered.sort((a, b) => {
        let aVal: any, bVal: any;
        switch (searchFilters.sortBy) {
          case "userId":
            aVal = a.userId;
            bVal = b.userId;
            break;
          case "major":
            aVal = a.major || "";
            bVal = b.major || "";
            break;
          case "phone":
            aVal = a.phone || "";
            bVal = b.phone || "";
            break;
          case "year":
            aVal = a.year || 0;
            bVal = b.year || 0;
            break;
          default:
            return 0;
        }
        return searchFilters.sortDirection === "asc"
          ? aVal > bVal
            ? 1
            : -1
          : aVal < bVal
          ? 1
          : -1;
      });
    }

    return filtered;
  }, [volunteers, searchFilters]);

  // ⚙️ خيارات الفلترة
  const filterOptions: FilterOption[] = [
    {
      key: "hasInfo",
      label: t("filters.profileCompletion"),
      options: [
        { value: "complete", label: t("filters.completeProfile") },
        { value: "incomplete", label: t("filters.incompleteProfile") },
      ],
    },
  ];

  // ⚙️ خيارات الترتيب
  const sortOptions: SortOption[] = [
    { key: "userId", label: t("sort.userId"), direction: "asc" },
    { key: "major", label: t("sort.major"), direction: "asc" },
    { key: "phone", label: t("sort.phone"), direction: "asc" },
    { key: "year", label: t("sort.academicYear"), direction: "asc" },
  ];

  return (
    <Layout
      title={t("volunteers.title")}
      description={t("volunteers.subtitle")}
    >
      <div className="space-y-6">
        {/* 🔹 العنوان وزر الإضافة */}
        <div className="flex items-center justify-between">
          <div />
          {user?.role === "admin" && (
            <Link href="/volunteers/create">
              <Button
                className="flex items-center gap-2"
                data-testid="button-create-volunteer"
              >
                <Plus className="h-4 w-4" />
                {t("volunteers.addVolunteer")}
              </Button>
            </Link>
          )}
        </div>

        {/* 🔍 البحث والفلترة */}
        <EnhancedSearch
          placeholder={t("table.search")}
          filterOptions={filterOptions}
          sortOptions={sortOptions}
          onFiltersChange={setSearchFilters}
          defaultFilters={searchFilters}
        />

        {/* 📝 قائمة المتطوعين */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <Skeleton className="w-12 h-12 rounded-full" />
                    <div className="flex-1">
                      <Skeleton className="h-5 w-32 mb-2" />
                      <Skeleton className="h-4 w-24" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredVolunteers.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <p
                className="text-muted-foreground"
                data-testid="text-no-volunteers"
              >
                {t("table.noData")}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVolunteers.map((volunteer) => (
              <Card
                key={volunteer.id}
                className="hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3
                        className="font-semibold"
                        data-testid={`volunteer-${volunteer.id}-id`}
                      >
                        {t("roles.volunteer")} {t("generic.id")} {volunteer.id}
                      </h3>
                      <p
                        className="text-sm text-muted-foreground"
                        data-testid={`volunteer-${volunteer.id}-user-id`}
                      >
                        {t("sort.userId")}: {volunteer.userId}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {volunteer.major && (
                      <div className="flex items-center gap-2 text-sm">
                        <GraduationCap className="h-4 w-4 text-muted-foreground" />
                        <span data-testid={`volunteer-${volunteer.id}-major`}>
                          {volunteer.major}
                        </span>
                        {volunteer.year && (
                          <span className="text-muted-foreground">
                            - {t("form.year")} {volunteer.year}
                          </span>
                        )}
                      </div>
                    )}

                    {volunteer.phone && (
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span data-testid={`volunteer-${volunteer.id}-phone`}>
                          {volunteer.phone}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* أزرار الإجراءات */}
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        data-testid={`button-view-volunteer-${volunteer.id}`}
                      >
                        {t("actions.view")}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        data-testid={`button-edit-volunteer-${volunteer.id}`}
                      >
                        {t("actions.edit")}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
