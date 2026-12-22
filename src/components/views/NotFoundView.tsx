import { ArrowLeft } from 'lucide-react';

interface NotFoundViewProps {
  title?: string;
  message?: string;
  onNavigate: (path: string) => void;
}

export function NotFoundView({
  title = 'Page not found',
  message = 'The page you are looking for does not exist or has moved.',
  onNavigate,
}: NotFoundViewProps) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 py-20 text-center">
      <p className="font-heading text-sm font-semibold text-[#0a66c2] tabular-nums">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#2a2d3e]">{title}</h1>
      <p className="mt-3 text-base text-[#555b6e]">{message}</p>
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/');
        }}
        className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0a66c2] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#084e96]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Return Home</span>
      </a>
    </div>
  );
}
