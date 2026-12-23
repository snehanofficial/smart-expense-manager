import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FileDropzone } from './FileDropzone';

describe('FileDropzone', () => {
  it('renders empty state and handles drag-and-drop file selection', () => {
    const onFileSelect = vi.fn();
    render(
      <FileDropzone
        id="csv-upload"
        label="Bank statement CSV"
        accept=".csv,text/csv"
        formatsHint="CSV files"
        state="empty"
        onFileSelect={onFileSelect}
      />
    );

    const dropzone = screen.getByRole('region', { name: 'Bank statement CSV' });
    expect(screen.getByText('Drag and drop your file here')).toBeInTheDocument();

    fireEvent.dragOver(dropzone);
    expect(screen.getByText('Release to attach file')).toBeInTheDocument();

    const csvFile = new File(['date,amount\n2026-12-20,100.00'], 'dec.csv', { type: 'text/csv' });
    fireEvent.drop(dropzone, { dataTransfer: { files: [csvFile] } });
    expect(onFileSelect).toHaveBeenCalledWith(csvFile);
  });

  it('renders uploaded state with badge, size, and remove button', async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    render(
      <FileDropzone
        id="csv-upload"
        label="Bank statement CSV"
        state="uploaded"
        fileName="dec.csv"
        fileSize={2048}
        onRemove={onRemove}
      />
    );

    expect(screen.getByText('dec.csv')).toBeInTheDocument();
    expect(screen.getByText('Uploaded')).toBeInTheDocument();
    expect(screen.getByText('2.0 KB')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Remove dec.csv' }));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it('renders progress state with bar and cancel action', async () => {
    const user = userEvent.setup();
    const onCancel = vi.fn();
    render(
      <FileDropzone
        id="receipt-upload"
        label="Receipt image"
        state="progress"
        fileName="receipt.png"
        progress={64}
        progressLabel="Recognizing text"
        onCancel={onCancel}
      />
    );

    expect(screen.getByText('Processing')).toBeInTheDocument();
    expect(screen.getByText('Recognizing text')).toBeInTheDocument();
    expect(screen.getByText('64%')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('renders issues and failed states clearly with inline alerts', async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();
    const { rerender } = render(
      <FileDropzone
        id="csv-upload"
        label="Bank statement CSV"
        state="issues"
        fileName="dec.csv"
        issueMessage="2 invalid rows and 1 possible duplicate need review."
      />
    );

    expect(screen.getByText('Review issues')).toBeInTheDocument();
    expect(screen.getByText('2 invalid rows and 1 possible duplicate need review.')).toBeInTheDocument();

    rerender(
      <FileDropzone
        id="csv-upload"
        label="Bank statement CSV"
        state="failed"
        fileName="bad.csv"
        errorMessage="File exceeds the 10 MB limit."
        onRetry={onRetry}
      />
    );

    expect(screen.getByText('Failed')).toBeInTheDocument();
    expect(screen.getByText('File exceeds the 10 MB limit.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
