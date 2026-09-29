import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Header } from '@widgets/header';
import { Footer } from '@widgets/footer';
import { HomePage } from '@pages/home';
import { ProjectsPage } from '@pages/projects';
import { PortfolioPage } from '@pages/portfolio';
import { LocaleProvider } from '@shared/lib';
import { DocumentTitle, ScrollToTop, SmoothScroll } from './providers';

export function App() {
  return (
    <LocaleProvider>
      <BrowserRouter>
        <SmoothScroll>
          <DocumentTitle />
          <ScrollToTop />
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Footer />
        </SmoothScroll>
      </BrowserRouter>
    </LocaleProvider>
  );
}
