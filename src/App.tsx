import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CompanyStatsSection } from './components/CompanyStatsSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { TherapeuticCatalogSection } from './components/TherapeuticCatalogSection';
import { QualityPipelineSection } from './components/QualityPipelineSection';
import { ClientTestimonialsSection } from './components/ClientTestimonialsSection';
import { ContactLocationSection } from './components/ContactLocationSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import {
  DirectionsModal,
  DivisionModal,
  QuoteModal,
  WriteReviewModal,
} from './components/AnimatedModals';
import { FloatingSupportWidgets } from './components/FloatingSupportWidgets';
import { DivisionItem } from './data/newgenData';

function NewGenWebsite() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteDivisionId, setQuoteDivisionId] = useState<string | undefined>(undefined);
  const [selectedDivision, setSelectedDivision] = useState<DivisionItem | null>(null);
  const [directionsOpen, setDirectionsOpen] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  const openQuoteWithDivision = (divisionId?: string) => {
    setQuoteDivisionId(divisionId);
    setQuoteOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-[#FAFAFA] text-zinc-900 dark:bg-[#111113] dark:text-zinc-100 transition-colors duration-300">
      <Navbar onOpenQuote={() => openQuoteWithDivision()} />

      <main className="flex-1">
        <HeroSection
          onOpenQuote={openQuoteWithDivision}
          onInspectDivision={setSelectedDivision}
          onOpenDirections={() => setDirectionsOpen(true)}
        />

        <CompanyStatsSection
          onOpenAboutAction={() => openQuoteWithDivision()}
        />

        <CapabilitiesSection
          onSelectDivision={setSelectedDivision}
          onOpenQuote={openQuoteWithDivision}
        />

        <ContactLocationSection
          onOpenDirections={() => setDirectionsOpen(true)}
        />

        <ClientTestimonialsSection
          onOpenWriteReview={() => setReviewModalOpen(true)}
        />

        <TherapeuticCatalogSection onSelectForQuote={openQuoteWithDivision} />

        <QualityPipelineSection />

        <FAQSection onOpenQuote={() => openQuoteWithDivision()} />
      </main>

      <Footer
        onOpenQuote={() => openQuoteWithDivision()}
      />

      <FloatingSupportWidgets
        onOpenQuote={openQuoteWithDivision}
        onOpenDirections={() => setDirectionsOpen(true)}
      />

      {/* Animated Popups */}
      <QuoteModal
        open={quoteOpen}
        initialDivisionId={quoteDivisionId}
        onClose={() => setQuoteOpen(false)}
      />

      <DivisionModal
        division={selectedDivision}
        onClose={() => setSelectedDivision(null)}
        onInquire={(divId) => openQuoteWithDivision(divId)}
      />

      <DirectionsModal
        open={directionsOpen}
        onClose={() => setDirectionsOpen(false)}
      />

      <WriteReviewModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <NewGenWebsite />
      </ThemeProvider>
    </MotionConfig>
  );
}
