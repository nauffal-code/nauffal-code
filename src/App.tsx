import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { SiteFooter } from './components/layout/SiteFooter';
import { SiteHeader } from './components/layout/SiteHeader';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { HomeView } from './components/views/HomeView';
import { PROJECTS } from './data/portfolio';

const ProjectsView = lazy(() =>
  import('./components/views/ProjectsView').then((m) => ({ default: m.ProjectsView })),
);
const CaseStudyView = lazy(() =>
  import('./components/views/CaseStudyView').then((m) => ({ default: m.CaseStudyView })),
);
const ExperienceView = lazy(() =>
  import('./components/views/ExperienceView').then((m) => ({ default: m.ExperienceView })),
);
const ContactView = lazy(() =>
  import('./components/views/ContactView').then((m) => ({ default: m.ContactView })),
);
const PrivacyView = lazy(() =>
  import('./components/views/PrivacyView').then((m) => ({ default: m.PrivacyView })),
);
const SandboxView = lazy(() =>
  import('./components/views/SandboxView').then((m) => ({ default: m.SandboxView })),
);
const WeddingInvitationView = lazy(() =>
  import('./components/views/WeddingInvitationView').then((m) => ({
    default: m.WeddingInvitationView,
  })),
);
const NotFoundView = lazy(() =>
  import('./components/views/NotFoundView').then((m) => ({ default: m.NotFoundView })),
);

const CANONICAL_ORIGIN = (
  import.meta.env.VITE_SITE_URL || 'https://nauffal-code.pages.dev'
).replace(/\/+$/, '');

const LEGACY_REDIRECTS: Record<string, string> = {
  '/work': '/projects',
  '/about': '/experience',
  '/project/wedInv_1/wedInv_1': '/invitations/1',
  '/project/wedInv_2/wedInv_2': '/invitations/2',
  '/project/tictactoe': '/sandbox/tictactoe',
  '/project/snake_game': '/sandbox/snake',
  '/project/memory_game': '/sandbox/memory',
  '/project/color_flipper': '/sandbox/color-flipper',
  '/project/grocery_bud': '/sandbox/grocery-bud',
};

function normalizeRoute(rawPath: string): { pathname: string; search: string } {
  const url = new URL(rawPath, window.location.origin);
  const clean = url.pathname !== '/' ? url.pathname.replace(/\/+$/, '') : '/';
  const redirect = LEGACY_REDIRECTS[clean];
  return { pathname: redirect ?? clean, search: url.search };
}

function getPageMeta(pathname: string): { title: string; description: string } {
  if (pathname === '/') {
    return {
      title: 'Naufal Rizky — Full-Stack Web Developer | nauffal.code;',
      description:
        'Explore the portfolio of Naufal Rizky, a Full-Stack Web Developer specializing in React, Next.js, TypeScript, Node.js, Django, and PostgreSQL. View case studies, experience, and start a project.',
    };
  }
  if (pathname === '/projects') {
    return {
      title: 'Projects & Experiments — Naufal Rizky | nauffal.code;',
      description:
        'Browse full-stack web engineering case studies, rebuilt digital wedding invitations, and interactive JavaScript sandbox experiments.',
    };
  }
  if (pathname === '/experience') {
    return {
      title: 'Experience & Credentials — Naufal Rizky | nauffal.code;',
      description:
        'Curriculum vitae covering internship experience, 200+ hours of web development instruction, education, certifications, and technical competencies.',
    };
  }
  if (pathname === '/contact') {
    return {
      title: 'Contact — Naufal Rizky | nauffal.code;',
      description:
        'Get in touch for software development internships, junior full-stack roles, or freelance web projects.',
    };
  }
  if (pathname === '/privacy') {
    return {
      title: 'Privacy Notice — Naufal Rizky | nauffal.code;',
      description:
        'Summary of how contact inquiries, optional WhatsApp handoffs, and client-side demo storage are handled on nauffal.code;.',
    };
  }
  if (pathname === '/invitations/1') {
    return {
      title: 'Wedding Invitation I — Botanical Minimalist | nauffal.code;',
      description:
        'Interactive mobile-first digital wedding invitation demo featuring a countdown timer, schedule, and local RSVP guestbook.',
    };
  }
  if (pathname === '/invitations/2') {
    return {
      title: 'Wedding Invitation II — Modern Editorial | nauffal.code;',
      description:
        'Modern architectural digital wedding invitation demo with schedule details, countdown, and local RSVP guestbook.',
    };
  }
  if (pathname.startsWith('/projects/')) {
    const slug = pathname.replace('/projects/', '');
    const found = PROJECTS.find((p) => p.slug === slug);
    if (found) {
      return {
        title: `${found.title} — Case Study | nauffal.code;`,
        description: found.summary,
      };
    }
  }
  if (pathname.startsWith('/sandbox/')) {
    const slug = pathname.replace('/sandbox/', '');
    const found = PROJECTS.find((p) => p.slug === slug);
    if (found) {
      return {
        title: `${found.title} — Sandbox | nauffal.code;`,
        description: found.summary,
      };
    }
  }
  return {
    title: 'Page Not Found — nauffal.code;',
    description: 'The requested page could not be found on nauffal.code;.',
  };
}

function updateMetaTag(selector: string, attribute: string, value: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attribute, value);
}

function RouteFallback() {
  return (
    <div
      className="mx-auto flex min-h-[50vh] max-w-6xl items-center justify-center px-5 py-16 text-sm text-[#555b6e]"
      role="status"
      aria-live="polite"
    >
      Loading...
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState<{ pathname: string; search: string }>(() =>
    normalizeRoute(window.location.pathname + window.location.search),
  );
  const [routeAnnouncement, setRouteAnnouncement] = useState('');
  const mainRef = useRef<HTMLElement | null>(null);
  const hasNavigatedRef = useRef(false);

  const navigate = useCallback((to: string) => {
    const next = normalizeRoute(to);
    const full = next.pathname + next.search;
    if (window.location.pathname + window.location.search !== full) {
      window.history.pushState({}, '', full);
    }
    hasNavigatedRef.current = true;
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      hasNavigatedRef.current = true;
      setRoute(normalizeRoute(window.location.pathname + window.location.search));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const meta = getPageMeta(route.pathname);
    document.title = meta.title;
    const canonicalUrl = `${CANONICAL_ORIGIN}${route.pathname}`;
    updateMetaTag('meta[name="description"]', 'content', meta.description);
    updateMetaTag('meta[property="og:title"]', 'content', meta.title);
    updateMetaTag('meta[property="og:description"]', 'content', meta.description);
    updateMetaTag('meta[property="og:url"]', 'content', canonicalUrl);
    updateMetaTag('meta[name="twitter:title"]', 'content', meta.title);
    updateMetaTag('meta[name="twitter:description"]', 'content', meta.description);
    updateMetaTag('link[rel="canonical"]', 'href', canonicalUrl);

    if (hasNavigatedRef.current) {
      setRouteAnnouncement(`Navigated to ${meta.title}`);
      mainRef.current?.focus({ preventScroll: true });
    }
  }, [route.pathname]);

  // Apply clean URL if initial landing hit a legacy redirect path
  useEffect(() => {
    const raw = window.location.pathname;
    const clean = raw !== '/' ? raw.replace(/\/+$/, '') : '/';
    if (LEGACY_REDIRECTS[clean]) {
      window.history.replaceState({}, '', LEGACY_REDIRECTS[clean] + window.location.search);
    }
  }, []);

  const params = new URLSearchParams(route.search);
  const isInvitationPage = route.pathname === '/invitations/1' || route.pathname === '/invitations/2';

  const renderView = () => {
    if (route.pathname === '/') return <HomeView onNavigate={navigate} />;
    if (route.pathname === '/projects') {
      return (
        <ProjectsView
          initialCategory={params.get('category')}
          initialStack={params.get('stack')}
          onNavigate={navigate}
        />
      );
    }
    if (route.pathname.startsWith('/projects/')) {
      return (
        <CaseStudyView
          slug={route.pathname.replace('/projects/', '')}
          onNavigate={navigate}
        />
      );
    }
    if (route.pathname === '/experience') return <ExperienceView onNavigate={navigate} />;
    if (route.pathname === '/contact') {
      return <ContactView initialService={params.get('service')} />;
    }
    if (route.pathname === '/privacy') {
      return <PrivacyView onNavigate={navigate} />;
    }
    if (route.pathname === '/invitations/1') {
      return <WeddingInvitationView edition="1" onNavigate={navigate} />;
    }
    if (route.pathname === '/invitations/2') {
      return <WeddingInvitationView edition="2" onNavigate={navigate} />;
    }
    if (route.pathname.startsWith('/sandbox/')) {
      return (
        <SandboxView
          slug={route.pathname.replace('/sandbox/', '')}
          onNavigate={navigate}
        />
      );
    }
    return <NotFoundView onNavigate={navigate} />;
  };

  if (isInvitationPage) {
    return (
      <main id="main-content" ref={mainRef} tabIndex={-1} className="min-h-screen outline-none">
        <span className="sr-only" role="status" aria-live="polite">
          {routeAnnouncement}
        </span>
        <ErrorBoundary onResetHome={() => navigate('/')}>
          <Suspense fallback={<RouteFallback />}>{renderView()}</Suspense>
        </ErrorBoundary>
      </main>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#fafafa] text-[#151515]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0a66c2] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <span className="sr-only" role="status" aria-live="polite">
        {routeAnnouncement}
      </span>
      <SiteHeader currentPath={route.pathname} onNavigate={navigate} />
      <main id="main-content" ref={mainRef} tabIndex={-1} className="flex-1 outline-none">
        <ErrorBoundary onResetHome={() => navigate('/')}>
          <Suspense fallback={<RouteFallback />}>{renderView()}</Suspense>
        </ErrorBoundary>
      </main>
      <SiteFooter onNavigate={navigate} />
    </div>
  );
}
