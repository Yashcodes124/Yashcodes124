import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutFocusSection } from './components/AboutFocusSection';
import { TechStackSection } from './components/TechStackSection';
import { ReadmeViewerSection } from './components/ReadmeViewerSection';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';
import type { StackCategory } from './data/profileData';

export const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<StackCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isContactOpen, setIsContactOpen] = useState(false);

  const handleSelectTechQuery = (techName: string) => {
    setActiveCategory('all');
    setSearchQuery(techName);
    const stackEl = document.getElementById('stack');
    if (stackEl) {
      stackEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleClearFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#111318]">
      <Header onOpenContact={() => setIsContactOpen(true)} />
      <main className="flex-1">
        <HeroSection />
        <AboutFocusSection onSelectTechQuery={handleSelectTechQuery} />
        <TechStackSection
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          onCategoryChange={setActiveCategory}
          onSearchChange={setSearchQuery}
          onClearFilters={handleClearFilters}
        />
        <ReadmeViewerSection />
      </main>
      <Footer onOpenContact={() => setIsContactOpen(true)} />
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
};

export default App;
