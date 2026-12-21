'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { MuralBrick } from '@/domain/entities/mural-brick';
import { Navbar } from '@/presentation/components/layout/navbar';
import { ItemDonationModal } from '@/presentation/components/modals/item-donation/item-donation-modal';
import { MoneyDonationModal } from '@/presentation/components/modals/money-donation/money-donation-modal';
import { HeroSection } from '@/presentation/components/sections/hero/hero-section';
import { HowToDonateSection } from '@/presentation/components/sections/how-to-donate/how-to-donate-section';
import { MuralSection } from '@/presentation/components/sections/mural/mural-section';
import { VolunteerSection } from '@/presentation/components/sections/volunteer/volunteer-section';
import { DEFAULT_DONATION_AMOUNT } from '@/presentation/config/money-donation';
import { useModal } from '@/presentation/hooks/use-modal';
import { useMural } from '@/presentation/hooks/use-mural';
import { useSectionNavigation } from '@/presentation/hooks/use-section-navigation';

interface HomeScreenProps {
  initialBricks: readonly MuralBrick[];
}

export function HomeScreen({ initialBricks }: HomeScreenProps) {
  const router = useRouter();

  const { activeSection, navigateTo } = useSectionNavigation();
  const { bricks, appendBrick } = useMural(initialBricks);

  const moneyModal = useModal();
  const deliveryModal = useModal();
  const [moneyModalAmount, setMoneyModalAmount] = useState(DEFAULT_DONATION_AMOUNT);

  const openMoneyModal = (amount = DEFAULT_DONATION_AMOUNT) => {
    setMoneyModalAmount(amount);
    moneyModal.open();
  };

  return (
    <div className="app-wrapper">
      <Navbar
        activeSection={activeSection}
        onNavigate={navigateTo}
        onOpenAccess={() => router.push('/admin/login')}
      />

      <main>
        <HeroSection
          bricks={bricks}
          onDonateClick={() => navigateTo('como-doar')}
          onVolunteerClick={() => navigateTo('participe')}
          onViewMuralClick={() => navigateTo('mural')}
        />

        <HowToDonateSection
          onSelectAmount={openMoneyModal}
          onOpenDeliveryModal={deliveryModal.open}
        />

        <MuralSection
          bricks={bricks}
          onReserveBrick={() => openMoneyModal(DEFAULT_DONATION_AMOUNT)}
        />
        <VolunteerSection />
      </main>

      {moneyModal.isOpen && (
        <MoneyDonationModal
          initialAmount={moneyModalAmount}
          onClose={moneyModal.close}
          onBrickCreated={appendBrick}
        />
      )}

      {deliveryModal.isOpen && (
        <ItemDonationModal onClose={deliveryModal.close} />
      )}
    </div>
  );
}
