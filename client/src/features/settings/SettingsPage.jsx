import { useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { LogOut } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { InlineAlert } from '@/components/common/InlineAlert';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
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
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { signOut, useSession } from '@/lib/auth-client';
import { getInitials } from '@/lib/format';
import {
  SUPPORTED_CURRENCIES,
  SUPPORTED_TIMEZONES,
  accountPreferencesSchema,
} from '@/features/auth/auth-schemas';
import { useAccountProfile, useUpdateAccountPreferences } from '@/features/auth/use-account';

function formatDate(value) {
  if (!value) {
    return 'Not available';
  }
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return 'Not available';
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
      emailNotificationsEnabled: profile?.emailNotificationsEnabled ?? true,
    },
  });

  useEffect(() => {
    if (profile) {
      form.reset({
        name: profile.name ?? '',
        currency: profile.currency ?? 'INR',
        timezone: profile.timezone ?? 'Asia/Kolkata',
        emailNotificationsEnabled: profile.emailNotificationsEnabled ?? true,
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
    <PageContainer className="flex flex-col gap-6">
      <PageHeader
        className="mb-0"
        title="Settings"
        description="Manage your account details, currency preference, and timezone."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Identity managed by Better Auth.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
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

            <dl className="flex flex-col gap-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-on-surface-muted">Email status</dt>
                <dd>
                  <StatusBadge
                    variant={profile?.emailVerified ? 'success' : 'warning'}
                    label={profile?.emailVerified ? 'Verified' : 'Unverified'}
                  />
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
          <CardContent className="flex flex-col gap-4">
            {apiUnavailable ? (
              <InlineAlert variant="info">
                Preferences editing is temporarily unavailable. Showing your current session
                details.
              </InlineAlert>
            ) : null}

            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex flex-col gap-4"
                noValidate
              >
                {form.formState.errors.root ? (
                  <InlineAlert variant="error">{form.formState.errors.root.message}</InlineAlert>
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
                            <SelectGroup>
                              {SUPPORTED_CURRENCIES.map((item) => (
                                <SelectItem key={item.code} value={item.code}>
                                  {item.label}
                                </SelectItem>
                              ))}
                            </SelectGroup>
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
                            <SelectGroup>
                              {SUPPORTED_TIMEZONES.map((item) => (
                                <SelectItem key={item.value} value={item.value}>
                                  {item.label}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                        <FormDescription>Controls month and week cutoffs.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <Separator />

                <FormField
                  control={form.control}
                  name="emailNotificationsEnabled"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start justify-between gap-4 rounded-lg border border-border-subtle bg-surface-raised p-4">
                      <div className="flex flex-col gap-1">
                        <FormLabel className="text-sm font-medium text-on-surface">
                          Financial alert emails
                        </FormLabel>
                        <FormDescription className="text-xs leading-relaxed text-on-surface-secondary">
                          Send email alerts to your registered address for budget thresholds (80%,
                          90%, exceeded) and savings goal milestones or deadlines. Disabling this
                          does not turn off in-app notifications.
                        </FormDescription>
                      </div>
                      <FormControl>
                        <Switch
                          aria-label="Financial alert emails"
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          disabled={apiUnavailable || updatePreferences.isPending}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <div className="flex justify-end pt-2">
                  <Button
                    type="submit"
                    loading={updatePreferences.isPending}
                    disabled={apiUnavailable || !form.formState.isDirty}
                  >
                    Save changes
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
