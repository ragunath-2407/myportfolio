import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProjectModal } from './components/ProjectModal';
import { PROJECTS_DATA, type ProjectItem } from './data/portfolioData';
import { AboutPage } from './pages/AboutPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { CertificationsPage } from './pages/CertificationsPage';
import { ContactPage } from './pages/ContactPage';
import { EducationPage } from './pages/EducationPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectDetailsPage } from './pages/ProjectDetailsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { SkillsPage } from './pages/SkillsPage';
import {
  normalizePathname,
  PAGE_METADATA,
  type PageId,
  resolveRoute,
} from './utils/portfolioLogic';

function upsertMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/',
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  const routeMatch = resolveRoute(pathname);
  const detailProject =
    routeMatch.pageId === 'project-detail' && routeMatch.projectSlug
      ? PROJECTS_DATA.find(
          (item) => item.detailSlug === routeMatch.projectSlug || item.id === routeMatch.projectSlug,
        )
      : undefined;

  const currentPage: PageId =
    routeMatch.pageId === 'project-detail' && !detailProject ? 'not-found' : routeMatch.pageId;

  const headerActivePage: PageId = currentPage === 'project-detail' ? 'projects' : currentPage;

  const navigate = useCallback((targetPath: string) => {
    const cleanTarget = normalizePathname(targetPath);
    if (window.location.pathname !== cleanTarget) {
      window.history.pushState({}, '', cleanTarget);
    }
    setPathname(cleanTarget);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const baseMeta = PAGE_METADATA[currentPage];
    const title = detailProject
      ? `${detailProject.title} | Ragunath M`
      : baseMeta.title;
    const description = detailProject ? detailProject.description : baseMeta.description;
    const canonicalPath = detailProject
      ? `/projects/${detailProject.detailSlug ?? detailProject.id}`
      : baseMeta.canonicalPath;

    document.title = title;
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[name="keywords"]', 'name', 'keywords', baseMeta.keywords);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical && typeof window !== 'undefined') {
      canonical.href = `${window.location.origin}${canonicalPath}`;
    }
  }, [currentPage, detailProject]);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem('raghunath-theme', next ? 'dark' : 'light');
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigate} onSelectProject={setSelectedProject} />;
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'education':
        return <EducationPage />;
      case 'skills':
        return <SkillsPage />;
      case 'experience':
        return <ExperiencePage />;
      case 'projects':
        return <ProjectsPage onSelectProject={setSelectedProject} onNavigate={navigate} />;
      case 'project-detail':
        return detailProject ? (
          <ProjectDetailsPage project={detailProject} onNavigate={navigate} />
        ) : (
          <NotFoundPage onNavigate={navigate} />
        );
      case 'certifications':
        return <CertificationsPage />;
      case 'achievements':
        return <AchievementsPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <NotFoundPage onNavigate={navigate} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors duration-150 dark:bg-[#070D19] dark:text-slate-100">
      <Header
        currentPage={headerActivePage}
        onNavigate={navigate}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <Footer onNavigate={navigate} />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
