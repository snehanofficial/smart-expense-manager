import { useRef, useState } from 'react';
import {
  AlertTriangle,
  FileCheck2,
  FileWarning,
  UploadCloud,
  X,
} from 'lucide-react';
import { InlineAlert } from '@/components/common/InlineAlert';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { formatBytes } from '@/offline/storage';
import { cn } from '@/lib/utils';

const STATUS_BADGE_MAP = {
  uploaded: { variant: 'success', label: 'Uploaded' },
  progress: { variant: 'info', label: 'Processing' },
  issues: { variant: 'warning', label: 'Review issues' },
  failed: { variant: 'danger', label: 'Failed' },
};

/**
 * Reusable drag-and-drop file upload control following DESIGN.md tokens.
 * Supports explicit states: empty, drag-over, uploaded, progress, issues, failed.
 */
export function FileDropzone({
  id,
  label,
  accept,
  formatsHint,
  maxSizeBytes = 10 * 1024 * 1024,
  state = 'empty', // 'empty' | 'uploaded' | 'progress' | 'issues' | 'failed'
  file = null,
  fileName,
  fileSize,
  previewUrl = null,
  previewAlt = 'Uploaded file preview',
  progress = 0,
  progressLabel = 'Processing file…',
  issueMessage,
  errorMessage,
  disabled = false,
  onFileSelect,
  onRemove,
  onCancel,
  onRetry,
  actions,
  className,
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const resolvedName = fileName ?? file?.name ?? '';
  const resolvedSize = fileSize ?? file?.size ?? null;
  const hasFile = Boolean(resolvedName);
  const badgeMeta = STATUS_BADGE_MAP[state] ?? null;

  function openFilePicker() {
    if (disabled || state === 'progress') return;
    inputRef.current?.click();
  }

  function handleSelectedFile(selectedFile) {
    if (!selectedFile || disabled) return;
    onFileSelect?.(selectedFile);
  }

  function handleInputChange(event) {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      handleSelectedFile(selectedFile);
    }
    // Allow selecting the same file again after remove or failure.
    event.target.value = '';
  }

  function handleDragOver(event) {
    event.preventDefault();
    if (disabled || state === 'progress') return;
    if (!isDragging) setIsDragging(true);
  }

  function handleDragLeave(event) {
    event.preventDefault();
    if (event.currentTarget.contains(event.relatedTarget)) return;
    setIsDragging(false);
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);
    if (disabled || state === 'progress') return;
    const droppedFile = event.dataTransfer?.files?.[0];
    if (droppedFile) {
      handleSelectedFile(droppedFile);
    }
  }

  const dropzoneIcon =
    state === 'failed'
      ? FileWarning
      : state === 'issues'
        ? AlertTriangle
        : state === 'uploaded'
          ? FileCheck2
          : UploadCloud;

  const StateIcon = dropzoneIcon;

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {label ? (
        <label htmlFor={id} className="type-label-md text-on-surface">
          {label}
        </label>
      ) : null}

      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={accept}
        disabled={disabled || state === 'progress'}
        onChange={handleInputChange}
        className="sr-only"
      />

      {state === 'empty' || (!hasFile && state === 'failed') ? (
        <div
          role="region"
          aria-label={label || 'File upload dropzone'}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={cn(
            'flex flex-col items-center justify-center gap-3 rounded-sm border border-dashed px-6 py-8 text-center transition-colors duration-[var(--motion-state-change-duration)] ease-out',
            isDragging
              ? 'border-primary bg-surface-selected'
              : state === 'failed'
                ? 'border-danger bg-danger-container'
                : 'border-border-default bg-surface-sunken hover:border-border-strong'
          )}
        >
          <span
            className={cn(
              'inline-flex size-11 items-center justify-center rounded-sm bg-surface-raised',
              isDragging
                ? 'text-primary'
                : state === 'failed'
                  ? 'text-danger'
                  : 'text-on-surface-secondary'
            )}
            aria-hidden="true"
          >
            <StateIcon className="size-5" />
          </span>

          <div className="flex flex-col gap-1">
            <p className="type-body-md font-medium text-on-surface">
              {isDragging
                ? 'Release to attach file'
                : state === 'failed'
                  ? 'File could not be processed'
                  : 'Drag and drop your file here'}
            </p>
            <p className="type-body-sm text-on-surface-secondary">
              {formatsHint
                ? `${formatsHint}${maxSizeBytes ? ` · Max ${formatBytes(maxSizeBytes)}` : ''}`
                : maxSizeBytes
                  ? `Maximum file size ${formatBytes(maxSizeBytes)}`
                  : 'Select a file from your device'}
            </p>
          </div>

          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={disabled}
            onClick={openFilePicker}
          >
            {state === 'failed' ? 'Choose another file' : 'Browse files'}
          </Button>
        </div>
      ) : (
        <div
          role="region"
          aria-label={label || 'Uploaded file'}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={cn(
            'flex flex-col gap-4 rounded-sm border p-4 transition-colors duration-[var(--motion-state-change-duration)] ease-out',
            isDragging
              ? 'border-primary bg-surface-selected'
              : state === 'failed'
                ? 'border-danger bg-danger-container'
                : state === 'issues'
                  ? 'border-warning bg-warning-container'
                  : 'border-border-subtle bg-surface-sunken'
          )}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex min-w-0 items-start gap-3">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt={previewAlt}
                  width={64}
                  height={64}
                  className="size-16 shrink-0 rounded-sm border border-border-subtle object-cover"
                />
              ) : (
                <span
                  className={cn(
                    'inline-flex size-10 shrink-0 items-center justify-center rounded-sm bg-surface-raised',
                    state === 'failed'
                      ? 'text-danger'
                      : state === 'issues'
                        ? 'text-warning'
                        : state === 'uploaded'
                          ? 'text-success'
                          : 'text-info'
                  )}
                  aria-hidden="true"
                >
                  <StateIcon className="size-5" />
                </span>
              )}

              <div className="flex min-w-0 flex-col gap-1">
                <p className="truncate type-body-md font-medium text-on-surface">
                  {resolvedName}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {badgeMeta ? (
                    <StatusBadge variant={badgeMeta.variant} label={badgeMeta.label} />
                  ) : null}
                  {typeof resolvedSize === 'number' && resolvedSize >= 0 ? (
                    <span className="type-body-sm tabular-nums text-on-surface-muted">
                      {formatBytes(resolvedSize)}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            {onRemove && state !== 'progress' ? (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={`Remove ${resolvedName}`}
                onClick={onRemove}
              >
                <X className="size-4" aria-hidden="true" />
              </Button>
            ) : null}
          </div>

          {state === 'progress' ? (
            <div className="flex flex-col gap-2" aria-live="polite">
              <div className="flex items-center justify-between gap-2 type-body-sm">
                <span className="text-on-surface-secondary">{progressLabel}</span>
                <span className="tabular-nums text-on-surface">
                  {Math.round(Math.max(0, Math.min(100, Number(progress) || 0)))}%
                </span>
              </div>
              <Progress value={progress} aria-label={progressLabel} />
              {onCancel ? (
                <div className="flex justify-end pt-1">
                  <Button type="button" variant="outline" size="sm" onClick={onCancel}>
                    Cancel
                  </Button>
                </div>
              ) : null}
            </div>
          ) : null}

          {state !== 'progress' && (actions || onRetry || (state === 'failed' && onFileSelect)) ? (
            <div className="flex flex-wrap items-center gap-2">
              {actions}
              {state === 'failed' && onRetry ? (
                <Button type="button" variant="secondary" size="sm" onClick={onRetry}>
                  Try again
                </Button>
              ) : null}
              {state !== 'uploaded' ? (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={disabled}
                  onClick={openFilePicker}
                >
                  Replace file
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
      )}

      {state === 'issues' && issueMessage ? (
        <InlineAlert variant="warning" message={issueMessage} />
      ) : null}

      {state === 'failed' && errorMessage ? (
        <InlineAlert variant="error" message={errorMessage} />
      ) : null}
    </div>
  );
}
