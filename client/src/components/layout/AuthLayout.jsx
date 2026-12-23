import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

export function AuthLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    const label = pathname.includes('sign-up') ? 'Create account' : 'Sign in';
    document.title = `${label} | Ledgerline`;
  }, [pathname]);

  return (
    <div className="flex min-h-dvh w-full flex-col items-center justify-center gap-8 bg-background px-4 py-10 text-on-surface">
      <div className="flex items-center gap-2.5">
        <div
          className="flex size-9 items-center justify-center rounded-sm bg-primary type-label-lg text-on-primary"
          aria-hidden="true"
        >
          L
        </div>
        <span className="type-headline-md text-on-surface">Ledgerline</span>
      </div>
      <main className="w-full max-w-[440px]">
        <Outlet />
      </main>
    </div>
  );
}
