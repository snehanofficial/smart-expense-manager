import { Toaster as Sonner } from 'sonner';

function Toaster(props) {
  return (
    <Sonner
      theme="dark"
      position="bottom-right"
      duration={4000}
      offset={{ bottom: 24, right: 24 }}
      mobileOffset={{ bottom: 72, left: 16, right: 16 }}
      toastOptions={{
        classNames: {
          toast:
            'rounded-md border border-border-default bg-surface-raised px-4 py-3 text-sm text-on-surface',
          success: 'border-success bg-success-container text-success',
          error: 'border-danger bg-danger-container text-danger',
          warning: 'border-warning bg-warning-container text-warning',
          description: 'text-on-surface-secondary text-xs',
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
