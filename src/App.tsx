import React, { useMemo, useState } from 'react';
import { Box, CssBaseline, PaletteMode, ThemeProvider } from '@mui/material';
import { createPortfolioTheme } from './theme';
import { Language } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ResearchSection } from './components/ResearchSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsCredentialsSection } from './components/SkillsCredentialsSection';
import { ContactFooter } from './components/ContactFooter';

export const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ja');
  const [mode, setMode] = useState<PaletteMode>('light');

  const theme = useMemo(() => createPortfolioTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary' }}>
        <Navbar
          lang={lang}
          onToggleLang={() => setLang((prev) => (prev === 'ja' ? 'en' : 'ja'))}
          mode={mode}
          onToggleMode={() => setMode((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        />
        <main>
          <HeroSection lang={lang} />
          <AboutSection lang={lang} />
          <ProjectsSection lang={lang} />
          <ResearchSection lang={lang} />
          <ExperienceSection lang={lang} />
          <SkillsCredentialsSection lang={lang} />
        </main>
        <ContactFooter lang={lang} />
      </Box>
    </ThemeProvider>
  );
};

export default App;
