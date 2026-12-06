import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AntiNukeSection } from './components/AntiNukeSection';
import { AutoModSection } from './components/AutoModSection';
import { CommandsSection } from './components/CommandsSection';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { InfoModals } from './components/InfoModals';
import { InviteExperienceModal } from './components/InviteExperienceModal';
import { ModerationSection } from './components/ModerationSection';
import { Navbar, type ModalType } from './components/Navbar';
import { WhyKitsu } from './components/WhyKitsu';

export function App() {
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-dvh bg-[#171717] text-[#F2F0ED]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#E9A16B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#171717]"
      >
        Skip to content
      </a>

      <Navbar onOpenModal={(modal) => setActiveModal(modal)} />

      <main id="main-content">
        <Hero onInvite={() => setActiveModal('invite')} />
        <ModerationSection />
        <AntiNukeSection />
        <AutoModSection />
        <HowItWorks />
        <CommandsSection />
        <WhyKitsu />
        <FinalCta
          onInvite={() => setActiveModal('invite')}
          onOpenDocs={() => setActiveModal('docs')}
        />
      </main>

      <Footer onOpenModal={(modal) => setActiveModal(modal)} />

      <InviteExperienceModal
        open={activeModal === 'invite'}
        onClose={() => setActiveModal(null)}
      />
      <InfoModals
        activeModal={activeModal === 'invite' ? null : activeModal}
        onClose={() => setActiveModal(null)}
      />
    </div>
    </MotionConfig>
  );
}

export default App;
