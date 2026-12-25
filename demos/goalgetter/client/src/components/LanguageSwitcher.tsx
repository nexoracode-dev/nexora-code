import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';
import { useTranslation } from '@/hooks/useLanguage';
import { languages } from '@/lib/i18n';

export const LanguageSwitcher = () => {
  const { currentLanguage, setLanguage } = useTranslation();

  const toggleLanguage = () => {
    const nextLanguage = languages.find(lang => lang.code !== currentLanguage.code);
    if (nextLanguage) {
      setLanguage(nextLanguage);
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLanguage}
      className="flex items-center gap-2"
      data-testid="button-toggle-language"
    >
      <Globe className="h-4 w-4" />
      <span>{currentLanguage.code === 'ar' ? 'EN' : 'عربي'}</span>
    </Button>
  );
};
