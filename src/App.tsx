import { useMemo } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LawyerProfile } from './components/LawyerProfile';
import { LegalNotes } from './components/LegalNotes';
import { PracticeAreas } from './components/PracticeAreas';
import { NAV_ITEMS } from './data/siteContent';
import { useActiveSection } from './hooks/useActiveSection';
import { useToast } from './hooks/useToast';

export default function App() {
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);
  const { message, visible, showToast } = useToast();

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#conteudo"
        className="fixed left-4 top-[-60px] z-[100] bg-ink px-3.5 py-2.5 text-[13px] font-medium text-white transition-all focus:top-3"
      >
        Pular para o conteúdo
      </a>

      <Header activeSection={activeSection} />

      <main id="conteudo">
        <Hero />
        <PracticeAreas />
        <LawyerProfile />
        <LegalNotes />
        <ContactSection onNotify={showToast} />
      </main>

      <Footer toastMessage={message} toastVisible={visible} />
    </div>
  );
}
