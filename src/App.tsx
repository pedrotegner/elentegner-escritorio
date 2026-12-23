import { useCallback, useMemo, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LawyerProfile } from './components/LawyerProfile';
import { LegalNotes } from './components/LegalNotes';
import { PracticeAreas } from './components/PracticeAreas';
import {
  TRACKED_SECTION_IDS,
  TRIAGE_CONTEXT_OPTIONS,
  type TriageContextOption,
} from './data/siteContent';
import { useActiveSection } from './hooks/useActiveSection';

export default function App() {
  const sectionIds = useMemo(() => [...TRACKED_SECTION_IDS], []);
  const { activeSection, navigateTo } = useActiveSection(sectionIds);

  const [selectedTopic, setSelectedTopic] = useState<TriageContextOption>(
    TRIAGE_CONTEXT_OPTIONS[0],
  );
  const [selectionNonce, setSelectionNonce] = useState(0);

  const handleSelectTopic = useCallback(
    (topic: TriageContextOption) => {
      setSelectedTopic(topic);
      setSelectionNonce((prev) => prev + 1);
      navigateTo('contato');
    },
    [navigateTo],
  );

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#conteudo"
        className="fixed left-4 top-[-60px] z-[100] bg-ink px-3.5 py-2.5 text-[13px] font-medium text-white transition-all focus:top-3"
      >
        Pular para o conteúdo
      </a>

      <Header activeSection={activeSection} onNavigate={navigateTo} />

      <main id="conteudo">
        <Hero onNavigate={navigateTo} />
        <PracticeAreas onSelectTopic={handleSelectTopic} />
        <LawyerProfile />
        <LegalNotes onSelectTopic={handleSelectTopic} />
        <FaqSection />
        <ContactSection
          selectedTopic={selectedTopic}
          selectionNonce={selectionNonce}
        />
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
