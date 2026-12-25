import { EnhancedLayout } from '@/components/EnhancedLayout';
import EnhancedHomepage from '@/components/EnhancedHomepage';

export default function Homepage() {
  return (
    <EnhancedLayout className="p-0">
      <EnhancedHomepage />
    </EnhancedLayout>
  );
}