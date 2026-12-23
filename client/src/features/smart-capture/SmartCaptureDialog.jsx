import { useRef, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { FileSpreadsheet, FileText, History, Mic, MicOff, RotateCcw, ScanText, Upload } from 'lucide-react';
import { toast } from 'sonner';
import {
  parseNaturalLanguageTransaction,
  parseReceiptOcrText,
  suggestMerchantAndCategory,
} from '@smart-expense-manager/contracts';
import { AmountInput } from '@/components/common/AmountInput';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { DatePicker } from '@/components/common/DatePicker';
import { FileDropzone } from '@/components/common/FileDropzone';
import { InlineAlert } from '@/components/common/InlineAlert';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import {
  dateOnlyToLocalDate,
  dateToDateOnly,
  formatMoneyString,
  getTodayDateOnly,
} from '@/lib/format';
import {
  checkDuplicates,
  commitImportBatch,
  listImportBatches,
  listMerchantPreferences,
  reverseImportBatch,
  upsertMerchantPreference,
} from './capture.api';
import { useOffline } from '@/offline/OfflineProvider';
import {
  listMerchantPreferencesLocal,
  saveMerchantPreferencesLocal,
} from '@/offline/repositories/foresight-repository';
import {
  autoDetectColumns,
  computeBatchFingerprint,
  parseCsvAmountString,
  parseCsvDateToDateOnly,
  parseCsvInWorker,
} from './csv-utils';
import { startLocalReceiptOcr } from './receipt-ocr';
import { useSpeechToText } from './useSpeechToText';

const ALLOWED_IMAGE_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);
const MAX_FILE_BYTES = 10 * 1024 * 1024;

function confidenceVariant(level) {
  if (level === 'high') return 'success';
  if (level === 'medium') return 'warning';
  return 'info';
}

export function SmartCaptureDialog({
  open,
  onOpenChange,
  kind = 'expense',
  currency = 'INR',
  categories = [],
  onConfirmSingle,
}) {
  const queryClient = useQueryClient();
  const { activeUserId, isOnline } = useOffline();
  const [activeTab, setActiveTab] = useState('nlp');
  const [rememberNlpMerchant, setRememberNlpMerchant] = useState(true);
  const [rememberReceiptMerchant, setRememberReceiptMerchant] = useState(true);
  const [reversingBatch, setReversingBatch] = useState(null);
  const [isReversingBatch, setIsReversingBatch] = useState(false);

  const merchantPrefsQuery = useQuery({
    queryKey: ['capture', 'merchant-preferences', activeUserId ?? 'anon'],
    queryFn: async () => {
      if (!activeUserId) return [];
      const local = await listMerchantPreferencesLocal(activeUserId).catch(() => []);
      if (!isOnline) return local;
      try {
        const remote = await listMerchantPreferences();
        await saveMerchantPreferencesLocal(activeUserId, remote).catch(() => {});
        return remote;
      } catch {
        return local;
      }
    },
    enabled: open && Boolean(activeUserId),
    staleTime: 60_000,
  });

  const userPreferences = merchantPrefsQuery.data ?? [];

  const importBatchesQuery = useQuery({
    queryKey: ['capture', 'batches', activeUserId ?? 'anon'],
    queryFn: () => listImportBatches(),
    enabled: open && activeTab === 'imports' && isOnline && Boolean(activeUserId),
    staleTime: 30_000,
  });

  // --- NLP State ---
  const [nlpInput, setNlpInput] = useState('');
  const [nlpPreview, setNlpPreview] = useState(null);
  const [nlpError, setNlpError] = useState(null);
  const [isSavingNlp, setIsSavingNlp] = useState(false);

  // --- CSV State ---
  const [csvFile, setCsvFile] = useState(null);
  const [csvFileName, setCsvFileName] = useState('');
  const [csvFileSize, setCsvFileSize] = useState(null);
  const [csvHeaders, setCsvHeaders] = useState([]);
  const [csvRawRows, setCsvRawRows] = useState([]);
  const [csvMapping, setCsvMapping] = useState({ date: '', description: '', amount: '', debit: '', credit: '' });
  const [csvPreviewRows, setCsvPreviewRows] = useState([]);
  const [csvError, setCsvError] = useState(null);
  const [csvProgress, setCsvProgress] = useState(0);
  const [isParsingCsv, setIsParsingCsv] = useState(false);
  const [isCommittingCsv, setIsCommittingCsv] = useState(false);

  // --- Receipt OCR State ---
  const [receiptFile, setReceiptFile] = useState(null);
  const [receiptFileName, setReceiptFileName] = useState('');
  const [receiptPreviewUrl, setReceiptPreviewUrl] = useState(null);
  const [receiptRawText, setReceiptRawText] = useState('');
  const [receiptParsed, setReceiptParsed] = useState(null);
  const [receiptError, setReceiptError] = useState(null);
  const [receiptNotice, setReceiptNotice] = useState(null);
  const [ocrProgress, setOcrProgress] = useState(null);
  const [isRunningOcr, setIsRunningOcr] = useState(false);
  const ocrCancelRef = useRef(null);

  const defaultCategory = categories[0]?.id ?? '';
  const allCategories = categories;

  function invalidateFinancialQueries() {
    queryClient.invalidateQueries({ queryKey: ['expenses'] });
    queryClient.invalidateQueries({ queryKey: ['income'] });
    queryClient.invalidateQueries({ queryKey: ['budgets'] });
    queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    queryClient.invalidateQueries({ queryKey: ['analytics'] });
    queryClient.invalidateQueries({ queryKey: ['foresight'] });
  }

  function parseNlpSentence(sentence) {
    setNlpError(null);
    const trimmed = String(sentence || '').trim();
    if (!trimmed) {
      setNlpError('Enter or dictate a sentence such as "Spent 250 on lunch yesterday using UPI" or "Received 15000 salary".');
      return;
    }
    const parsed = parseNaturalLanguageTransaction({
      input: trimmed,
      todayDateOnly: getTodayDateOnly(),
      defaultCurrency: currency,
      categories: allCategories,
      userPreferences,
    });
    setNlpPreview({
      ...parsed,
      categoryId: parsed.categoryId || defaultCategory,
    });
  }

  function handleParseNlp() {
    parseNlpSentence(nlpInput);
  }

  const speech = useSpeechToText({
    lang: 'en-IN',
    onFinalTranscript: (transcript) => {
      setNlpInput(transcript);
      parseNlpSentence(transcript);
    },
  });

  function handleToggleVoice() {
    if (speech.isListening) {
      speech.stop();
    } else {
      setNlpError(null);
      speech.resetError();
      speech.start();
    }
  }

  async function handleConfirmNlp() {
    if (!nlpPreview?.amount) {
      setNlpError('Enter a valid positive amount before saving.');
      return;
    }
    if (!nlpPreview.categoryId) {
      setNlpError('Select a category before saving.');
      return;
    }
    setIsSavingNlp(true);
    setNlpError(null);
    try {
      await onConfirmSingle({
        categoryId: nlpPreview.categoryId,
        amount: nlpPreview.amount,
        date: nlpPreview.transactionDate,
        description: nlpPreview.description,
      });
      if (rememberNlpMerchant && nlpPreview.merchant && isOnline && activeUserId) {
        await upsertMerchantPreference({
          merchant: nlpPreview.merchant,
          categoryId: nlpPreview.categoryId,
          categoryType: nlpPreview.type,
        }).catch(() => {});
        queryClient.invalidateQueries({ queryKey: ['capture', 'merchant-preferences'] });
      }
      setNlpInput('');
      setNlpPreview(null);
      onOpenChange(false);
    } catch (err) {
      setNlpError(err?.message || 'Could not save transaction.');
    } finally {
      setIsSavingNlp(false);
    }
  }

  async function handleCsvFileSelected(file) {
    if (!file) return;
    setCsvError(null);
    setCsvPreviewRows([]);
    setCsvHeaders([]);
    setCsvRawRows([]);
    setCsvFile(file);
    setCsvFileName(file.name);
    setCsvFileSize(file.size);

    if (file.size > MAX_FILE_BYTES) {
      setCsvError('CSV file exceeds the 10 MB limit. Nothing was imported.');
      return;
    }

    setIsParsingCsv(true);
    setCsvProgress(35);
    try {
      const text = await file.text();
      setCsvProgress(65);
      const parsed = await parseCsvInWorker(text);
      setCsvProgress(100);
      setCsvHeaders(parsed.headers);
      setCsvRawRows(parsed.rows);
      setCsvMapping(autoDetectColumns(parsed.headers));
    } catch (err) {
      setCsvError(err?.message || 'Unable to parse CSV file. Check the format and try again.');
    } finally {
      setIsParsingCsv(false);
    }
  }

  function handleRemoveCsv() {
    setCsvFile(null);
    setCsvFileName('');
    setCsvFileSize(null);
    setCsvHeaders([]);
    setCsvRawRows([]);
    setCsvPreviewRows([]);
    setCsvError(null);
    setCsvProgress(0);
  }

  async function handleBuildCsvPreview() {
    setCsvError(null);
    if (!csvMapping.date || (!csvMapping.amount && !csvMapping.debit && !csvMapping.credit)) {
      setCsvError('Map at least the Date column and either Amount or Debit/Credit columns.');
      return;
    }

    const mapped = csvRawRows.map((row) => {
      const rawDate = row.record[csvMapping.date];
      const date = parseCsvDateToDateOnly(rawDate);
      const rawDesc = csvMapping.description ? row.record[csvMapping.description] : '';
      const originalDescription = String(rawDesc || '').slice(0, 280);

      let type = kind === 'income' ? 'INCOME' : 'EXPENSE';
      let absAmount = null;

      if (csvMapping.debit && row.record[csvMapping.debit]) {
        const dr = parseCsvAmountString(row.record[csvMapping.debit]);
        if (dr) {
          type = 'EXPENSE';
          absAmount = dr.absAmount;
        }
      }
      if (!absAmount && csvMapping.credit && row.record[csvMapping.credit]) {
        const cr = parseCsvAmountString(row.record[csvMapping.credit]);
        if (cr) {
          type = 'INCOME';
          absAmount = cr.absAmount;
        }
      }
      if (!absAmount && csvMapping.amount) {
        const amt = parseCsvAmountString(row.record[csvMapping.amount]);
        if (amt) {
          type = amt.isNegative ? 'EXPENSE' : kind === 'income' ? 'INCOME' : 'EXPENSE';
          absAmount = amt.absAmount;
        }
      }

      const suggestion = suggestMerchantAndCategory({
        text: originalDescription,
        type,
        categories: allCategories,
        userPreferences,
      });

      const isValid = Boolean(date && absAmount);
      return {
        clientRowId: `row-${row.rowIndex}`,
        rowIndex: row.rowIndex,
        type,
        date,
        amount: absAmount,
        description: originalDescription,
        originalDescription,
        merchant: suggestion.merchant,
        categoryId: suggestion.categoryId || defaultCategory,
        isValid,
        isPossibleDuplicate: false,
        include: isValid,
      };
    });

    const validCandidates = mapped
      .filter((r) => r.isValid)
      .map((r) => ({
        clientRowId: r.clientRowId,
        type: r.type,
        amount: r.amount,
        date: r.date,
        description: r.description,
      }));

    if (validCandidates.length > 0) {
      try {
        const dupRes = await checkDuplicates(validCandidates);
        const dupMap = new Map(dupRes.results.map((r) => [r.clientRowId, r]));
        for (const row of mapped) {
          const hit = dupMap.get(row.clientRowId);
          if (hit?.isPossibleDuplicate) {
            row.isPossibleDuplicate = true;
            row.include = false;
          }
        }
      } catch {
        // Offline or unreachable duplicate check; rows stay marked for review.
      }
    }

    setCsvPreviewRows(mapped);
  }

  async function handleCommitCsv() {
    const selectedRows = csvPreviewRows.filter((r) => r.include && r.isValid && r.categoryId);
    if (selectedRows.length === 0) {
      setCsvError('Select at least one valid row with a category to import.');
      return;
    }

    setIsCommittingCsv(true);
    setCsvError(null);
    try {
      const fingerprint = computeBatchFingerprint({
        filename: csvFileName,
        rowCount: selectedRows.length,
        sampleKey: `${selectedRows[0].date}|${selectedRows[0].amount}`,
      });
      await commitImportBatch({
        source: 'CSV',
        filename: csvFileName || 'statement.csv',
        fingerprint,
        rows: selectedRows.map((r) => ({
          type: r.type,
          categoryId: r.categoryId,
          amount: r.amount,
          date: r.date,
          description: r.description,
          originalDescription: r.originalDescription,
          merchant: r.merchant,
        })),
      });
      toast.success(`Imported ${selectedRows.length} transaction${selectedRows.length === 1 ? '' : 's'}.`);
      invalidateFinancialQueries();
      setCsvPreviewRows([]);
      setCsvRawRows([]);
      setCsvHeaders([]);
      setCsvFileName('');
      onOpenChange(false);
    } catch (err) {
      setCsvError(err?.message || 'Unable to commit CSV import batch.');
    } finally {
      setIsCommittingCsv(false);
    }
  }

  function handleReceiptFileSelected(file) {
    if (!file) return;
    setReceiptError(null);
    setReceiptNotice(null);
    setReceiptParsed(null);
    setReceiptFile(file);
    setReceiptFileName(file.name);
    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      if (receiptPreviewUrl) URL.revokeObjectURL(receiptPreviewUrl);
      setReceiptPreviewUrl(null);
      setReceiptError('Only PNG, JPEG, or WebP receipt images are supported.');
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      if (receiptPreviewUrl) URL.revokeObjectURL(receiptPreviewUrl);
      setReceiptPreviewUrl(null);
      setReceiptError('Receipt image exceeds the 10 MB limit.');
      return;
    }
    if (receiptPreviewUrl) URL.revokeObjectURL(receiptPreviewUrl);
    const url = URL.createObjectURL(file);
    setReceiptPreviewUrl(url);
    setReceiptNotice(
      'Local image preview loaded. Click "Run local OCR" to extract text in your browser without uploading the image, or paste text manually below.'
    );
  }

  function handleRemoveReceipt() {
    if (receiptPreviewUrl) URL.revokeObjectURL(receiptPreviewUrl);
    setReceiptPreviewUrl(null);
    setReceiptFile(null);
    setReceiptFileName('');
    setReceiptError(null);
    setReceiptNotice(null);
  }

  async function handleRunLocalOcr() {
    if (!receiptFile) {
      setReceiptError('Select a receipt image first.');
      return;
    }
    setReceiptError(null);
    setIsRunningOcr(true);
    setOcrProgress({ status: 'Starting local OCR engine…', progress: 0 });

    const { promise, cancel } = startLocalReceiptOcr(receiptFile, {
      onProgress: (info) => setOcrProgress(info),
    });
    ocrCancelRef.current = cancel;

    try {
      const outcome = await promise;
      if (outcome.cancelled) return;
      if (!outcome.text.trim()) {
        setReceiptError('No readable text detected in the image. Try a clearer photo or enter details manually.');
        return;
      }
      setReceiptRawText(outcome.text);
      const parsed = parseReceiptOcrText({
        rawText: outcome.text,
        categories: allCategories,
        userPreferences,
      });
      setReceiptParsed({
        merchant: parsed.merchant.value || '',
        amount: parsed.totalAmount.value || '',
        date: parsed.date.value || getTodayDateOnly(),
        subtotal: parsed.subtotal,
        tax: parsed.tax,
        discount: parsed.discount,
        amountPaid: parsed.amountPaid,
        changeReturned: parsed.changeReturned,
        categoryId: parsed.categorySuggestion?.categoryId || defaultCategory,
        requiresReview: parsed.requiresReview,
      });
      setReceiptNotice('Local OCR completed. Review and correct the extracted fields before saving.');
    } catch (err) {
      setReceiptError(err?.message || 'Local OCR failed. Enter receipt text manually below.');
    } finally {
      ocrCancelRef.current = null;
      setIsRunningOcr(false);
      setOcrProgress(null);
    }
  }

  async function handleCancelOcr() {
    if (ocrCancelRef.current) {
      await ocrCancelRef.current();
      ocrCancelRef.current = null;
    }
    setIsRunningOcr(false);
    setOcrProgress(null);
    setReceiptNotice('Local OCR cancelled. Your image preview is still available.');
  }

  function handleParseReceiptText() {
    setReceiptError(null);
    if (!receiptRawText.trim()) {
      setReceiptError('Paste or enter receipt text to extract total, tax, merchant, and date.');
      return;
    }
    const parsed = parseReceiptOcrText({
      rawText: receiptRawText,
      categories: allCategories,
      userPreferences,
    });
    setReceiptParsed({
      merchant: parsed.merchant.value || '',
      amount: parsed.totalAmount.value || '',
      date: parsed.date.value || getTodayDateOnly(),
      subtotal: parsed.subtotal,
      tax: parsed.tax,
      discount: parsed.discount,
      amountPaid: parsed.amountPaid,
      changeReturned: parsed.changeReturned,
      categoryId: parsed.categorySuggestion?.categoryId || defaultCategory,
      requiresReview: parsed.requiresReview,
    });
  }

  async function handleConfirmReceipt() {
    if (!receiptParsed?.amount) {
      setReceiptError('Enter the confirmed total amount before saving.');
      return;
    }
    if (!receiptParsed.categoryId) {
      setReceiptError('Select a category before saving.');
      return;
    }
    try {
      await onConfirmSingle({
        categoryId: receiptParsed.categoryId,
        amount: receiptParsed.amount,
        date: receiptParsed.date || getTodayDateOnly(),
        description: receiptParsed.merchant || receiptFileName || 'Receipt purchase',
      });
      if (rememberReceiptMerchant && receiptParsed.merchant && isOnline && activeUserId) {
        await upsertMerchantPreference({
          merchant: receiptParsed.merchant,
          categoryId: receiptParsed.categoryId,
          categoryType: kind === 'income' ? 'INCOME' : 'EXPENSE',
        }).catch(() => {});
        queryClient.invalidateQueries({ queryKey: ['capture', 'merchant-preferences'] });
      }
      if (receiptPreviewUrl) URL.revokeObjectURL(receiptPreviewUrl);
      setReceiptPreviewUrl(null);
      setReceiptFile(null);
      setReceiptFileName('');
      setReceiptRawText('');
      setReceiptParsed(null);
      onOpenChange(false);
    } catch (err) {
      setReceiptError(err?.message || 'Unable to save receipt transaction.');
    }
  }

  async function handleConfirmReverseBatch() {
    if (!reversingBatch) return;
    setIsReversingBatch(true);
    try {
      const result = await reverseImportBatch(reversingBatch.id);
      toast.success(
        `Import reversed (${result.deletedExpenses + result.deletedIncome} transactions removed).`
      );
      queryClient.invalidateQueries({ queryKey: ['capture', 'batches'] });
      invalidateFinancialQueries();
      setReversingBatch(null);
    } catch (err) {
      toast.error(err?.message || 'Unable to reverse import batch.');
    } finally {
      setIsReversingBatch(false);
    }
  }

  const csvSummary = {
    total: csvPreviewRows.length,
    valid: csvPreviewRows.filter((r) => r.isValid).length,
    duplicates: csvPreviewRows.filter((r) => r.isPossibleDuplicate).length,
    invalid: csvPreviewRows.filter((r) => !r.isValid).length,
    ready: csvPreviewRows.filter((r) => r.include && r.isValid).length,
  };

  const csvHasIssues = csvSummary.invalid > 0 || csvSummary.duplicates > 0;
  const csvDropzoneState = isParsingCsv || isCommittingCsv
    ? 'progress'
    : csvError
      ? 'failed'
      : csvHasIssues
        ? 'issues'
        : csvFileName
          ? 'uploaded'
          : 'empty';
  const csvIssueMessage = csvHasIssues
    ? `${csvSummary.invalid} invalid row${csvSummary.invalid === 1 ? '' : 's'} and ${csvSummary.duplicates} possible duplicate${csvSummary.duplicates === 1 ? '' : 's'} detected. Review the table below before importing.`
    : undefined;

  const receiptDropzoneState = isRunningOcr
    ? 'progress'
    : receiptError
      ? 'failed'
      : receiptParsed?.requiresReview
        ? 'issues'
        : receiptFileName
          ? 'uploaded'
          : 'empty';
  const receiptIssueMessage = receiptParsed?.requiresReview
    ? 'Some receipt fields need review before saving. Verify merchant, total amount, date, and category below.'
    : undefined;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[680px]">
        <DialogHeader>
          <DialogTitle>Smart transaction capture</DialogTitle>
          <DialogDescription>
            Parse natural language, bank statement CSVs, or receipts locally. Nothing is saved until you review and confirm.
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-col gap-4">
          <TabsList className="w-full justify-start">
            <TabsTrigger value="nlp" className="gap-1.5">
              <ScanText className="size-4" aria-hidden="true" />
              <span>Quick entry</span>
            </TabsTrigger>
            <TabsTrigger value="csv" className="gap-1.5">
              <FileSpreadsheet className="size-4" aria-hidden="true" />
              <span>CSV import</span>
            </TabsTrigger>
            <TabsTrigger value="receipt" className="gap-1.5">
              <FileText className="size-4" aria-hidden="true" />
              <span>Receipt</span>
            </TabsTrigger>
            <TabsTrigger value="imports" className="gap-1.5">
              <History className="size-4" aria-hidden="true" />
              <span>Imports</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="nlp" className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Label htmlFor="nlp-sentence">Describe or dictate your transaction</Label>
                {speech.isListening ? (
                  <StatusBadge variant="warning" label="Recording…" />
                ) : speech.isProcessing ? (
                  <StatusBadge
                    variant="info"
                    label={
                      speech.status === 'loading_model'
                        ? 'Loading local model'
                        : 'Transcribing locally'
                    }
                  />
                ) : null}
              </div>
              <Textarea
                id="nlp-sentence"
                placeholder='e.g. "Spent 250 on lunch yesterday using UPI" or "Received 15000 salary"'
                value={nlpInput}
                onChange={(e) => setNlpInput(e.target.value)}
                rows={2}
              />
              {speech.isProcessing ? (
                <div
                  className="flex flex-col gap-2 rounded-sm border border-border-subtle bg-surface-sunken p-3"
                  aria-live="polite"
                >
                  <div className="flex items-center justify-between gap-2 type-body-sm">
                    <span className="text-on-surface-secondary">
                      {speech.progressLabel || 'Transcribing locally…'}
                    </span>
                    <span className="tabular-nums text-on-surface">
                      {Math.round(Math.max(0, Math.min(100, speech.progress || 0)))}%
                    </span>
                  </div>
                  <Progress
                    value={speech.progress}
                    aria-label={speech.progressLabel || 'Local speech transcription progress'}
                  />
                  <div className="flex justify-end">
                    <Button type="button" size="sm" variant="outline" onClick={speech.cancel}>
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : null}
              <div className="flex flex-wrap items-center gap-2">
                <Button type="button" variant="secondary" onClick={handleParseNlp}>
                  Parse sentence
                </Button>
                <Button
                  type="button"
                  variant={speech.isListening ? 'secondary' : 'outline'}
                  aria-pressed={speech.isListening}
                  disabled={!speech.isSupported || speech.isProcessing}
                  onClick={handleToggleVoice}
                >
                  {speech.isListening ? (
                    <>
                      <MicOff className="size-4" aria-hidden="true" />
                      <span>Stop & transcribe</span>
                    </>
                  ) : (
                    <>
                      <Mic className="size-4" aria-hidden="true" />
                      <span>Voice entry</span>
                    </>
                  )}
                </Button>
              </div>
            </div>

            {!speech.isSupported ? (
              <InlineAlert
                variant="info"
                message="Voice input is not supported in this browser. Type your expense or income sentence above."
              />
            ) : null}
            {speech.error ? <InlineAlert variant="error" message={speech.error} /> : null}
            {nlpError ? <InlineAlert variant="error" message={nlpError} /> : null}

            {nlpPreview ? (
              <div className="flex flex-col gap-3 rounded-sm border border-border-subtle bg-surface-sunken p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="type-label-md text-on-surface">Review parsed preview</span>
                    <StatusBadge
                      variant={nlpPreview.type === 'INCOME' ? 'success' : 'info'}
                      label={nlpPreview.type === 'INCOME' ? 'Income' : 'Expense'}
                    />
                  </div>
                  <StatusBadge
                    variant={confidenceVariant(nlpPreview.confidence)}
                    label={`Confidence: ${nlpPreview.confidence}`}
                  />
                </div>

                {nlpPreview.type !== (kind === 'income' ? 'INCOME' : 'EXPENSE') ? (
                  <InlineAlert
                    variant="warning"
                    message={`This looks like an ${nlpPreview.type.toLowerCase()} entry, but you are currently on the ${kind} page. Switch to ${nlpPreview.type === 'INCOME' ? 'Income' : 'Expenses'} before saving to keep records accurate.`}
                  />
                ) : null}

                {nlpPreview.currencyWarning ? (
                  <InlineAlert variant="warning" message={nlpPreview.currencyWarning} />
                ) : null}
                {nlpPreview.ambiguousAmount ? (
                  <InlineAlert
                    variant="warning"
                    message={`Multiple amounts detected (${nlpPreview.candidateAmounts.join(', ')}). Verify the amount below.`}
                  />
                ) : null}

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="nlp-amount">Amount ({currency})</Label>
                    <AmountInput
                      id="nlp-amount"
                      currency={currency}
                      value={nlpPreview.amount ?? ''}
                      onChange={(e) => setNlpPreview((p) => ({ ...p, amount: e.target.value }))}
                      placeholder="0.00"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="nlp-date">Date</Label>
                    <DatePicker
                      id="nlp-date"
                      value={dateOnlyToLocalDate(nlpPreview.transactionDate)}
                      onChange={(date) => {
                        const next = dateToDateOnly(date);
                        if (next) setNlpPreview((p) => ({ ...p, transactionDate: next }));
                      }}
                      ariaLabel="Transaction date"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="nlp-cat">Category</Label>
                    <Select
                      value={nlpPreview.categoryId || ''}
                      onValueChange={(val) => setNlpPreview((p) => ({ ...p, categoryId: val }))}
                    >
                      <SelectTrigger id="nlp-cat">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {allCategories.map((cat) => (
                            <SelectItem key={cat.id} value={cat.id}>
                              {cat.name}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="nlp-desc">Description</Label>
                    <Input
                      id="nlp-desc"
                      value={nlpPreview.description}
                      onChange={(e) =>
                        setNlpPreview((p) => ({ ...p, description: e.target.value }))
                      }
                    />
                  </div>
                </div>

                {nlpPreview.merchant ? (
                  <label className="flex items-center gap-2 type-body-sm text-on-surface-secondary">
                    <Checkbox
                      checked={rememberNlpMerchant}
                      onCheckedChange={(checked) => setRememberNlpMerchant(Boolean(checked))}
                    />
                    <span>Remember this category for {nlpPreview.merchant}</span>
                  </label>
                ) : null}

                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setNlpPreview(null)}>
                    Clear
                  </Button>
                  <Button type="button" disabled={isSavingNlp} onClick={handleConfirmNlp}>
                    {isSavingNlp ? 'Saving…' : 'Confirm & save'}
                  </Button>
                </div>
              </div>
            ) : null}
          </TabsContent>

          <TabsContent value="csv" className="flex flex-col gap-4">
            <FileDropzone
              id="csv-file"
              label="Upload bank statement CSV"
              accept=".csv,text/csv"
              formatsHint="CSV bank or card statements"
              maxSizeBytes={MAX_FILE_BYTES}
              state={csvDropzoneState}
              file={csvFile}
              fileName={csvFileName}
              fileSize={csvFileSize}
              progress={isCommittingCsv ? 75 : csvProgress}
              progressLabel={
                isCommittingCsv ? 'Importing selected transactions…' : 'Parsing CSV in background worker…'
              }
              issueMessage={csvIssueMessage}
              errorMessage={csvError}
              onFileSelect={handleCsvFileSelected}
              onRemove={handleRemoveCsv}
              onRetry={csvFile ? () => handleCsvFileSelected(csvFile) : undefined}
            />

            {csvHeaders.length > 0 ? (
              <div className="flex flex-col gap-3 rounded-sm border border-border-subtle bg-surface-sunken p-4">
                <span className="type-label-md text-on-surface">
                  Map columns ({csvRawRows.length} rows detected in {csvFileName})
                </span>
                <div className="grid gap-3 sm:grid-cols-3">
                  {['date', 'description', 'amount', 'debit', 'credit'].map((field) => (
                    <div key={field} className="flex flex-col gap-1.5">
                      <Label className="capitalize">{field}</Label>
                      <Select
                        value={csvMapping[field] || '__none__'}
                        onValueChange={(val) =>
                          setCsvMapping((m) => ({
                            ...m,
                            [field]: val === '__none__' ? '' : val,
                          }))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Unmapped" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="__none__">Unmapped</SelectItem>
                            {csvHeaders.map((h) => (
                              <SelectItem key={h} value={h}>
                                {h}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                  ))}
                </div>
                <Button
                  type="button"
                  variant="secondary"
                  className="self-start"
                  onClick={handleBuildCsvPreview}
                >
                  Preview & check duplicates
                </Button>
              </div>
            ) : null}

            {csvPreviewRows.length > 0 ? (
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap gap-2">
                  <StatusBadge variant="info" label={`Total: ${csvSummary.total}`} />
                  <StatusBadge variant="success" label={`Valid: ${csvSummary.valid}`} />
                  {csvSummary.duplicates > 0 ? (
                    <StatusBadge variant="warning" label={`Duplicates: ${csvSummary.duplicates}`} />
                  ) : null}
                  {csvSummary.invalid > 0 ? (
                    <StatusBadge variant="danger" label={`Invalid: ${csvSummary.invalid}`} />
                  ) : null}
                  <StatusBadge variant="info" label={`Ready: ${csvSummary.ready}`} />
                </div>

                <div className="max-h-60 overflow-y-auto rounded-sm border border-border-subtle">
                  <Table containerLabel="CSV import preview">
                    <TableHeader>
                      <TableRow className="hover:bg-transparent">
                        <TableHead scope="col">Import</TableHead>
                        <TableHead scope="col">Date</TableHead>
                        <TableHead scope="col">Description</TableHead>
                        <TableHead scope="col" className="text-right">
                          Amount
                        </TableHead>
                        <TableHead scope="col">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {csvPreviewRows.map((row) => (
                        <TableRow key={row.clientRowId}>
                          <TableCell>
                            <Checkbox
                              checked={row.include}
                              disabled={!row.isValid}
                              aria-label={`Import row ${row.rowIndex}`}
                              onCheckedChange={(checked) =>
                                setCsvPreviewRows((list) =>
                                  list.map((item) =>
                                    item.clientRowId === row.clientRowId
                                      ? { ...item, include: Boolean(checked) }
                                      : item
                                  )
                                )
                              }
                            />
                          </TableCell>
                          <TableCell className="tabular-nums">{row.date || '—'}</TableCell>
                          <TableCell className="max-w-[180px] truncate">
                            {row.description || '—'}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {row.amount ? formatMoneyString(row.amount, currency) : '—'}
                          </TableCell>
                          <TableCell>
                            {!row.isValid
                              ? 'Invalid'
                              : row.isPossibleDuplicate
                                ? 'Possible duplicate'
                                : 'Ready'}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setCsvPreviewRows([])}>
                    Cancel
                  </Button>
                  <Button
                    type="button"
                    disabled={isCommittingCsv || csvSummary.ready === 0}
                    onClick={handleCommitCsv}
                  >
                    {isCommittingCsv ? 'Importing…' : `Confirm import (${csvSummary.ready})`}
                  </Button>
                </div>
              </div>
            ) : null}
          </TabsContent>

          <TabsContent value="receipt" className="flex flex-col gap-4">
            <FileDropzone
              id="receipt-file"
              label="Select receipt image (processed locally)"
              accept="image/png,image/jpeg,image/webp"
              formatsHint="PNG, JPEG, or WebP images"
              maxSizeBytes={MAX_FILE_BYTES}
              state={receiptDropzoneState}
              file={receiptFile}
              fileName={receiptFileName}
              previewUrl={receiptPreviewUrl}
              previewAlt="Local receipt preview"
              progress={ocrProgress?.progress ?? 0}
              progressLabel={ocrProgress?.status || 'Running local OCR…'}
              issueMessage={receiptIssueMessage}
              errorMessage={receiptError}
              onFileSelect={handleReceiptFileSelected}
              onRemove={handleRemoveReceipt}
              onCancel={isRunningOcr ? handleCancelOcr : undefined}
              onRetry={receiptFile && !isRunningOcr ? handleRunLocalOcr : undefined}
              actions={
                receiptPreviewUrl && !isRunningOcr ? (
                  <Button type="button" size="sm" onClick={handleRunLocalOcr}>
                    Run local OCR
                  </Button>
                ) : null
              }
            />

            {receiptNotice && !receiptError ? (
              <InlineAlert variant="info" message={receiptNotice} />
            ) : null}

            <div className="flex flex-col gap-2">
              <Label htmlFor="receipt-text">Receipt text to parse</Label>
              <Textarea
                id="receipt-text"
                rows={4}
                placeholder={'Example Store\nDate: 20/12/2026\nSubtotal 400.00\nGST 50.00\nGrand Total 450.00'}
                value={receiptRawText}
                onChange={(e) => setReceiptRawText(e.target.value)}
              />
              <Button
                type="button"
                variant="secondary"
                className="self-start"
                onClick={handleParseReceiptText}
              >
                <Upload className="size-4" aria-hidden="true" />
                <span>Extract fields</span>
              </Button>
            </div>

            {receiptParsed ? (
              <div className="flex flex-col gap-3 rounded-sm border border-border-subtle bg-surface-sunken p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="type-label-md text-on-surface">Review extracted receipt</span>
                  {receiptParsed.requiresReview ? (
                    <StatusBadge variant="warning" label="Review required" />
                  ) : null}
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="rcpt-merchant">Merchant</Label>
                    <Input
                      id="rcpt-merchant"
                      value={receiptParsed.merchant}
                      onChange={(e) =>
                        setReceiptParsed((p) => ({ ...p, merchant: e.target.value }))
                      }
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="rcpt-total">Total amount ({currency})</Label>
                    <AmountInput
                      id="rcpt-total"
                      currency={currency}
                      value={receiptParsed.amount}
                      onChange={(e) => setReceiptParsed((p) => ({ ...p, amount: e.target.value }))}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="rcpt-date">Date</Label>
                    <DatePicker
                      id="rcpt-date"
                      value={dateOnlyToLocalDate(receiptParsed.date)}
                      onChange={(date) => {
                        const next = dateToDateOnly(date);
                        if (next) setReceiptParsed((p) => ({ ...p, date: next }));
                      }}
                      ariaLabel="Receipt date"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="rcpt-cat">Category</Label>
                    <Select
                      value={receiptParsed.categoryId || ''}
                      onValueChange={(val) => setReceiptParsed((p) => ({ ...p, categoryId: val }))}
                    >
                      <SelectTrigger id="rcpt-cat">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {allCategories.map((cat) => (
                            <SelectItem key={cat.id} value={cat.id}>
                              {cat.name}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                {receiptParsed.subtotal || receiptParsed.tax || receiptParsed.discount ? (
                  <p className="type-body-sm tabular-nums text-on-surface-muted">
                    Detected breakdown: Subtotal {receiptParsed.subtotal ?? '—'} · Tax{' '}
                    {receiptParsed.tax ?? '—'} · Discount {receiptParsed.discount ?? '—'}
                  </p>
                ) : null}
                {receiptParsed.merchant ? (
                  <label className="flex items-center gap-2 type-body-sm text-on-surface-secondary">
                    <Checkbox
                      checked={rememberReceiptMerchant}
                      onCheckedChange={(checked) => setRememberReceiptMerchant(Boolean(checked))}
                    />
                    <span>Remember this category for {receiptParsed.merchant}</span>
                  </label>
                ) : null}

                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setReceiptParsed(null)}>
                    Clear
                  </Button>
                  <Button type="button" onClick={handleConfirmReceipt}>
                    Confirm & save
                  </Button>
                </div>
              </div>
            ) : null}
          </TabsContent>

          <TabsContent value="imports" className="flex flex-col gap-4">
            {!isOnline ? (
              <InlineAlert
                variant="info"
                message="Import batch history is available when online so you can safely reverse committed statements."
              />
            ) : importBatchesQuery.isPending ? (
              <p className="type-body-sm text-on-surface-secondary">Loading import history...</p>
            ) : importBatchesQuery.isError ? (
              <InlineAlert
                variant="error"
                message={importBatchesQuery.error?.message || 'Could not load import batches.'}
              />
            ) : (importBatchesQuery.data ?? []).length === 0 ? (
              <p className="type-body-sm text-on-surface-secondary">
                No CSV import batches recorded yet.
              </p>
            ) : (
              <div className="max-h-72 overflow-y-auto rounded-sm border border-border-subtle">
                <Table containerLabel="Recent import batches">
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead scope="col">File</TableHead>
                      <TableHead scope="col" className="text-right">
                        Rows
                      </TableHead>
                      <TableHead scope="col">Status</TableHead>
                      <TableHead scope="col" className="text-right">
                        Action
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(importBatchesQuery.data ?? []).map((batch) => (
                      <TableRow key={batch.id}>
                        <TableCell className="max-w-[200px] truncate">
                          {batch.filename || batch.source}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">{batch.rowCount}</TableCell>
                        <TableCell>
                          <StatusBadge
                            variant={batch.reversedAt ? 'info' : 'success'}
                            label={batch.reversedAt ? 'Reversed' : 'Imported'}
                          />
                        </TableCell>
                        <TableCell className="text-right">
                          {batch.reversedAt ? (
                            <span className="type-body-sm text-on-surface-muted">Done</span>
                          ) : (
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              onClick={() => setReversingBatch(batch)}
                            >
                              <RotateCcw className="size-3.5" aria-hidden="true" />
                              <span>Reverse</span>
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </TabsContent>
        </Tabs>

        <ConfirmDialog
          open={Boolean(reversingBatch)}
          onOpenChange={(nextOpen) => {
            if (!nextOpen && !isReversingBatch) setReversingBatch(null);
          }}
          title="Reverse import batch?"
          description={
            reversingBatch
              ? `This removes the ${reversingBatch.rowCount} transaction${reversingBatch.rowCount === 1 ? '' : 's'} imported from "${reversingBatch.filename || reversingBatch.source}" without affecting unrelated records.`
              : undefined
          }
          confirmLabel="Reverse batch"
          isPending={isReversingBatch}
          onConfirm={handleConfirmReverseBatch}
        />
      </DialogContent>
    </Dialog>
  );
}
