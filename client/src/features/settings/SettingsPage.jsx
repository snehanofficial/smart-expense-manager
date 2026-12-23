import { useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { AlertCircle, Info, Loader2, LogOut } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { signOut, useSession } from '@/lib/auth-client';
import {
  SUPPORTED_CURRENCIES,
  SUPPORTED_TIMEZONES,
  accountPreferencesSchema,
} from '@/features/auth/auth-schemas';
import { useAccountProfile, useUpdateAccountPreferences } from '@/features/auth/use-account';

function getInitials(name = '', email = '') {
  const source = name.trim() || email.trim() || 'User';
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

function formatDate(value) {
  if (!value) {
    return '—';
  }
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return '—';
  }
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function SettingsPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: session } = useSession();
  const sessionUser = session?.user;

  const profileQuery = useAccountProfile({
    enabled: Boolean(sessionUser?.id),
    retry: false,
  });
  const updatePreferences = useUpdateAccountPreferences();

  const profile = profileQuery.data ?? sessionUser;
  const apiUnavailable = profileQuery.isError && profileQuery.error?.status === 404;

  const form = useForm({
    resolver: zodResolver(accountPreferencesSchema),
    defaultValues: {
      name: profile?.name ?? '',
      currency: profile?.currency ?? 'INR',
      timezone: profile?.timezone ?? 'Asia/Kolkata',
    },
  });

  useEffect(() => {
    if (profile) {
      form.reset({
        name: profile.name ?? '',
        currency: profile.currency ?? 'INR',
        timezone: profile.timezone ?? 'Asia/Kolkata',
      });
    }
  }, [profile, form]);

  async function onSubmit(values) {
    try {
      await updatePreferences.mutateAsync(values);
      toast.success('Account preferences saved.');
    } catch (error) {
      form.setError('root', {
        message: error?.message || 'Could not save account preferences. Please try again.',
      });
    }
  }

  async function handleSignOut() {
    try {
      await signOut();
      queryClient.clear();
      toast.success('Signed out.');
      navigate('/auth/sign-in', { replace: true });
    } catch {
      toast.error('Could not sign out. Please try again.');
    }
  }

  return (
    <PageContainer className="space-y-6">
      <PageHeader
        title="Settings"
        description="Manage your account details, currency preference, and timezone."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Identity managed by Better Auth.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center gap-4">
              <Avatar className="size-12">
                <AvatarFallback className="text-sm font-semibold">
                  {getInitials(profile?.name, profile?.email)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate text-base font-semibold text-on-surface">
                  {profile?.name || 'Account'}
                </p>
                <p className="truncate text-sm text-on-surface-secondary">
                  {profile?.email || 'No email available'}
                </p>
              </div>
            </div>

            <Separator />

            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-on-surface-muted">Email status</dt>
                <dd>
                  <Badge variant={profile?.emailVerified ? 'success' : 'warning'}>
                    {profile?.emailVerified ? 'Verified' : 'Unverified'}
                  </Badge>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-on-surface-muted">Default currency</dt>
                <dd className="font-medium text-on-surface tabular-nums">
                  {profile?.currency ?? 'INR'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-on-surface-muted">Timezone</dt>
                <dd className="font-medium text-on-surface">
                  {profile?.timezone ?? 'Asia/Kolkata'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-on-surface-muted">Member since</dt>
                <dd className="font-medium text-on-surface tabular-nums">
                  {formatDate(profile?.createdAt)}
                </dd>
              </div>
            </dl>

            <Separator />

            <Button type="button" variant="outline" className="w-full" onClick={handleSignOut}>
              <LogOut className="size-4" aria-hidden="true" />
              <span>Sign out</span>
            </Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>Account preferences</CardTitle>
            <CardDescription>
              Used for formatting amounts and defining calendar month boundaries.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {apiUnavailable ? (
              <div
                role="status"
                className="flex items-start gap-2 rounded-sm border border-info bg-info-container px-3 py-2.5 text-sm text-info"
              >
                <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>
                  Preferences editing will become available once the account route is mounted on the
                  server. Showing current session details.
                </span>
              </div>
            ) : null}

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" noValidate>
                {form.formState.errors.root ? (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-sm border border-danger bg-danger-container px-3 py-2.5 text-sm text-danger"
                  >
                    <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <span>{form.formState.errors.root.message}</span>
                  </div>
                ) : null}

                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Display name</FormLabel>
                      <FormControl>
                        <Input
                          autoComplete="name"
                          disabled={apiUnavailable || updatePreferences.isPending}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="currency"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Currency</FormLabel>
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                          disabled={apiUnavailable || updatePreferences.isPending}
                        >
                          <FormControl>
                            <SelectTrigger aria-label="Currency">
                              <SelectValue placeholder="Select currency" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {SUPPORTED_CURRENCIES.map((item) => (
                              <SelectItem key={item.code} value={item.code}>
                                {item.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormDescription>Default is INR for Indian Rupee.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="timezone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Timezone</FormLabel>
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                          disabled={apiUnavailable || updatePreferences.isPending}
                        >
                          <FormControl>
                            <SelectTrigger aria-label="Timezone">
                              <SelectValue placeholder="Select timezone" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {SUPPORTED_TIMEZONES.map((item) => (
                              <SelectItem key={item.value} value={item.value}>
                                {item.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormDescription>Controls month and week cutoffs.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <Button
                    type="submit"
                    disabled={
                      apiUnavailable || !form.formState.isDirty || updatePreferences.isPending
                    }
                  >
                    {updatePreferences.isPending ? (
                      <>
                        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                        <span>Saving…</span>
                      </>
                    ) : (
                      'Save changes'
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
