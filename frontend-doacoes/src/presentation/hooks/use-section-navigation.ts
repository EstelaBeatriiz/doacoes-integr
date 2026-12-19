import { useCallback, useState } from 'react';
import type { SectionId } from '@/presentation/config/navigation';

export function useSectionNavigation(initialSection: SectionId = 'inicio') {
  const [activeSection, setActiveSection] = useState<SectionId>(initialSection);

  const navigateTo = useCallback((section: SectionId) => {
    setActiveSection(section);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return { activeSection, navigateTo };
}
