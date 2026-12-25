import { LanguageSwitcher } from './LanguageSwitcher';
import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/useLanguage';

interface HeaderProps {
  title: string;
  description?: string;
}

export const Header = ({ title, description }: HeaderProps) => {
  const { t } = useTranslation();

  return (
    <header className="bg-card border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-teal-600 dark:text-teal-400" data-testid="text-page-title">
            {title}
          </h2>
          {description && (
            <p className="text-sm text-teal-800 dark:text-teal-100 font-medium" data-testid="text-page-description">
              {description}
            </p>
          )}
        </div>

        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          
          <Button
            variant="ghost"
            size="sm"
            className="p-2 text-muted-foreground hover:text-foreground"
            data-testid="button-notifications"
          >
            <Bell className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
};
