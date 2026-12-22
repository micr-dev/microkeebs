import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { Header } from './components/Header';
import { BuildGallery } from './components/BuildGallery';
import { ThemeToggle } from './components/ThemeToggle';
import { MobilePopup } from './components/MobilePopup';
import { SmoothScroll } from './components/SmoothScroll';
import { PageTransitions } from './components/PageTransitions';
import { TargetCursor } from './components/TargetCursor';
import { DebugCursor } from './components/DebugCursor';
import { Preloader } from './components/Preloader';
import { KeyboardBuild } from './types/Build';
import type { BlogPost as BlogPostType } from './types/BlogPost';
import { ThemeProvider } from './contexts/ThemeContext';
import { useTheme } from './contexts/use-theme';
import { findBuildBySlug } from './utils/slugUtils';
import { getPostBySlug } from './utils/blog';
import builds from './data/builds.json';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const loadBuildDetail = () => import('./components/BuildDetail');
const loadRankings = () => import('./components/Rankings');

const BuildDetail = lazy(() =>
  loadBuildDetail().then((module) => ({ default: module.BuildDetail }))
);
const Rankings = lazy(() =>
  loadRankings().then((module) => ({ default: module.Rankings }))
);
const Blog = lazy(() =>
  import('./components/Blog').then((module) => ({ default: module.Blog }))
);
const BlogPost = lazy(() =>
  import('./components/BlogPost').then((module) => ({ default: module.BlogPost }))
);
const Commissions = lazy(() =>
  import('./components/Commissions').then((module) => ({ default: module.Commissions }))
);
const Contact = lazy(() =>
  import('./components/Contact').then((module) => ({ default: module.Contact }))
);
const AdminPage = lazy(() =>
  import('./components/admin').then((module) => ({ default: module.AdminPage }))
);

interface Route {
  currentPage: string;
  selectedBuild: KeyboardBuild | null;
  selectedPost: BlogPostType | null;
}

const TOP_LEVEL_PAGES = ['rankings', 'blog', 'commissions', 'contact'];

/** Maps a URL hash to a page. Unknown slugs fall back to the matching list, anything else to the gallery. */
function parseRoute(hash: string): Route {
  const route: Route = { currentPage: 'builds', selectedBuild: null, selectedPost: null };

  if (hash.startsWith('#/admin')) {
    return { ...route, currentPage: 'admin' };
  }
  if (hash.startsWith('#/blog/')) {
    return { ...route, currentPage: 'blog', selectedPost: getPostBySlug(hash.replace('#/blog/', '')) };
  }
  if (hash.startsWith('#/builds/')) {
    const [baseSlug, counter] = hash.replace('#/builds/', '').split('/');
    return {
      ...route,
      selectedBuild: findBuildBySlug(baseSlug, counter, builds as unknown as KeyboardBuild[]) ?? null,
    };
  }

  const page = hash.replace('#/', '');
  return TOP_LEVEL_PAGES.includes(page) ? { ...route, currentPage: page } : route;
}

function AppContent() {
  // Read the URL before the first render, so a shared build link does not mount the gallery first
  const [{ currentPage, selectedBuild, selectedPost }, setRoute] = useState(() =>
    parseRoute(window.location.hash)
  );
  const [debugMode, setDebugMode] = useState(false);
  const { isDark } = useTheme();

  // Keyboard shortcut for debug mode (Ctrl+Shift+D)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'D') {
        e.preventDefault();
        setDebugMode(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Fetch the two small page chunks (~10 KB) once the first page is done loading, so
  // opening a build or the rankings never shows the loading spinner
  useEffect(() => {
    const timer = setTimeout(() => {
      void loadBuildDetail();
      void loadRankings();
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Follow URL changes; the first route is already in the initial state
  useEffect(() => {
    const handleHashChange = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const showScrollbarPages = ['builds', 'blog', 'commissions', 'contact'];
    if (showScrollbarPages.includes(currentPage)) {
      document.body.classList.add('show-scrollbar');
    } else {
      document.body.classList.remove('show-scrollbar');
    }

    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, [currentPage, selectedBuild, selectedPost]);

  const handleNavigate = (page: string) => {
    if (currentPage !== page) {
      // Update URL with PageTransitions
      const newHash = `#/${page}`;
      window.location.hash = newHash;
    }
  };

  // Stable identity keeps the memoized build cards from re-rendering
  const handleBuildSelect = useCallback((build: KeyboardBuild) => {
    const baseSlug = build.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const sameTitleBuilds = builds
      .filter(b => b.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') === baseSlug)
      .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

    const index = sameTitleBuilds.findIndex(b => b.id === build.id);
    const counter = sameTitleBuilds.length > 1 ? `/${index + 1}` : '';

    window.location.hash = `#/builds/${baseSlug}${counter}`;
  }, []);

  const handlePostSelect = (post: BlogPostType) => {
    window.location.hash = `#/blog/${post.slug}`;
  };

  const handleBackToGallery = () => {
    const smoother = ScrollSmoother.get();
    if (smoother) {
      smoother.scrollTo(0, false);
      smoother.paused(true);
    }
    window.scrollTo(0, 0);
    window.location.hash = '#/builds';

    setTimeout(() => {
      if (smoother) {
        smoother.paused(false);
        smoother.scrollTo(0, false);
      }
      ScrollTrigger.refresh(true);
    }, 100);
  };

  const handleBackToBlog = () => {
    window.scrollTo(0, 0);
    window.location.hash = '#/blog';
  };

  const pageLoadingFallback = (
    <div className="flex min-h-[40vh] items-center justify-center">
      <div className="flex items-center gap-3">
        <div
          className={`h-6 w-6 animate-spin rounded-full border-2 border-t-transparent ${
            isDark ? 'border-[#a7a495]' : 'border-[#1c1c1c]'
          }`}
        />
        <span className={isDark ? 'text-[#a7a495]' : 'text-[#1c1c1c]'}>
          Loading page...
        </span>
      </div>
    </div>
  );

  const renderContent = () => {
    if (selectedBuild) {
      return (
        <BuildDetail
          build={selectedBuild}
          onBack={handleBackToGallery}
        />
      );
    }

    if (selectedPost && currentPage === 'blog') {
      return (
        <BlogPost
          post={selectedPost}
          onBack={handleBackToBlog}
        />
      );
    }

    switch (currentPage) {
      case 'admin':
        return <AdminPage />;
      case 'builds':
        return (
          <BuildGallery
            onBuildSelect={handleBuildSelect}
          />
        );
      case 'rankings':
        return (
          <Rankings
            onBuildSelect={handleBuildSelect}
          />
        );
      case 'blog':
        return <Blog onPostClick={handlePostSelect} />;
      case 'commissions':
        return <Commissions />;
      case 'contact':
        return <Contact />;
      default:
        return (
          <BuildGallery
            onBuildSelect={handleBuildSelect}
          />
        );
    }
  };

  return (
    <>
      <Preloader />
      <SmoothScroll>
        <div className={`min-h-screen ${isDark ? 'bg-[#1c1c1c]' : 'bg-[#a7a495]'} relative`}>
          <PageTransitions currentPage={currentPage}>
            <div className="relative z-10">
              <Header currentPage={currentPage} onNavigate={handleNavigate} />
              <main>
                <Suspense fallback={pageLoadingFallback}>
                  {renderContent()}
                </Suspense>
              </main>
            </div>
          </PageTransitions>
        </div>
      </SmoothScroll>
      <ThemeToggle />
      <MobilePopup />
      {!debugMode && <TargetCursor targetSelector=".cursor-target, button.nav-item.px-3, svg, rect, svg.iconify.iconify--mingcute, div.w-4.h-4, select.border.px-3, button.px-4.py-1, img.gallery-media__image, button.fixed.bottom-6, div.w-full.aspect-video" />}
      {debugMode && <DebugCursor onClose={() => setDebugMode(false)} />}
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
