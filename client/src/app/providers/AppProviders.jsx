import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { OfflineProvider } from '@/offline/OfflineProvider';
import { queryClient as defaultQueryClient } from '@/lib/query-client';

export function AppProviders({ children, client = defaultQueryClient }) {
  return (
    <QueryClientProvider client={client}>
      <OfflineProvider>
        <TooltipProvider delayDuration={400}>
          {children}
          <Toaster />
        </TooltipProvider>
      </OfflineProvider>
    </QueryClientProvider>
  );
}
