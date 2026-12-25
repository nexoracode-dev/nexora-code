import { motion } from 'framer-motion';
import { EnhancedHeader } from './EnhancedHeader';
import { EnhancedFooter } from './EnhancedFooter';

interface EnhancedLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export function EnhancedLayout({ children, className = '' }: EnhancedLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-background to-muted/10">
      <EnhancedHeader />
      
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={`flex-1 ${className}`}
      >
        {children}
      </motion.main>
      
      <EnhancedFooter />
    </div>
  );
}