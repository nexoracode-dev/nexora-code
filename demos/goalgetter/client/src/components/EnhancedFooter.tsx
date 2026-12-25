import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { useTranslation } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  HandHeart, 
  Home, 
  Phone, 
  HelpCircle, 
  Mail, 
  MapPin,
  Github,
  Twitter,
  Linkedin,
  FileText
} from 'lucide-react';

export function EnhancedFooter() {
  const { t } = useTranslation();

  const quickLinks = [
    { href: '/home', label: t('nav.home' as any), icon: Home },
    { href: '/dashboard', label: t('nav.dashboard' as any), icon: HandHeart },
    { href: '/opportunities', label: t('nav.opportunities' as any), icon: HandHeart },
    { href: '/applications', label: t('nav.applications' as any), icon: FileText },
    { href: '/certificates', label: t('nav.certificates' as any), icon: HelpCircle },
  ];

  const socialLinks = [
    { href: '#', icon: Github, label: 'GitHub' },
    { href: '#', icon: Twitter, label: 'Twitter' },
    { href: '#', icon: Linkedin, label: 'LinkedIn' },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="border-t border-border/40 bg-gradient-to-r from-background via-background to-muted/20 mt-auto"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-teal-500 to-teal-600">
                <HandHeart className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-lg font-bold text-teal-600 dark:text-teal-500">
                VolunteerLink
              </h3>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              {t('footer.description' as any)}
            </p>
            <div className="flex space-x-2">
              {socialLinks.map((social, index) => (
                <motion.div
                  key={social.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    asChild
                    data-testid={`social-${social.label.toLowerCase()}`}
                  >
                    <a href={social.href} aria-label={social.label}>
                      <social.icon className="h-4 w-4" />
                    </a>
                  </Button>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <h4 className="text-sm font-semibold text-foreground">
              {t('footer.quickLinks' as any)}
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                >
                  <Link href={link.href}>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start"
                      data-testid={`link-${link.label.toLowerCase().replace(' ', '-')}`}
                    >
                      <link.icon className="mr-2 h-3 w-3" />
                      {link.label}
                    </Button>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <h4 className="text-sm font-semibold text-foreground">
              {t('footer.contact' as any)}
            </h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Mail className="h-3 w-3" />
                <span>21422986KSA@aou.edu.sa</span>
              </div>
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Phone className="h-3 w-3" />
                <span>+966 533 753 532</span>
              </div>
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <MapPin className="h-3 w-3" />
                <span>{t('footer.universityName' as any)}</span>
              </div>
            </div>
          </motion.div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-4"
          >
            <h4 className="text-sm font-semibold text-foreground">
              {t('footer.resources' as any)}
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Button variant="ghost" className="h-auto p-0 text-sm hover:text-foreground justify-start">
                  {t('footer.helpCenter' as any)}
                </Button>
              </li>
              <li>
                <Button variant="ghost" className="h-auto p-0 text-sm hover:text-foreground justify-start">
                  {t('footer.privacyPolicy' as any)}
                </Button>
              </li>
              <li>
                <Button variant="ghost" className="h-auto p-0 text-sm hover:text-foreground justify-start">
                  {t('footer.termsOfService' as any)}
                </Button>
              </li>
              <li>
                <Button variant="ghost" className="h-auto p-0 text-sm hover:text-foreground justify-start">
                  {t('footer.accessibility' as any)}
                </Button>
              </li>
            </ul>
          </motion.div>
        </div>

        <Separator className="my-8" />

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground"
        >
          <p data-testid="text-copyright">
            {t('common.copyright' as any)}
          </p>
          <p className="mt-2 sm:mt-0">
            Built with ❤️ by Loay Alesawi for Academic Excellence
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
}