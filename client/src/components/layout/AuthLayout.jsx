import { Outlet } from 'react-router-dom';

export function AuthLayout() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background px-4 py-10 text-on-surface">
      <div className="mb-8 flex items-center gap-2.5">
        <div
          className="flex size-9 items-center justify-center rounded-sm bg-primary text-sm font-semibold text-on-primary"
          aria-hidden="true"
        >
          L
        </div>
        <span className="text-xl font-semibold tracking-[-0.02em] text-on-surface">Ledgerline</span>
      </div>
      <main className="w-full max-w-[440px]">
        <Outlet />
      </main>
    </div>
  );
}
