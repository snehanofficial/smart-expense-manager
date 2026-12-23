/**
 * Lazy-loaded local browser OCR runner using tesseract.js Web Worker.
 * No receipt image is ever uploaded to an external OCR service.
 * First-time English language model download requires connectivity; subsequent runs
 * reuse browser/IndexedDB caching automatically.
 */
export function startLocalReceiptOcr(file, { onProgress } = {}) {
  let activeWorker = null;
  let cancelled = false;

  const promise = (async () => {
    try {
      const { createWorker } = await import('tesseract.js');
      if (cancelled) {
        return { cancelled: true, text: '' };
      }

      const worker = await createWorker('eng', 1, {
        logger: (msg) => {
          if (cancelled || !onProgress) return;
          if (typeof msg?.progress === 'number') {
            onProgress({
              status: msg.status || 'Processing receipt…',
              progress: Math.round(msg.progress * 100),
            });
          }
        },
      });
      activeWorker = worker;

      if (cancelled) {
        await worker.terminate();
        return { cancelled: true, text: '' };
      }

      const result = await worker.recognize(file);
      await worker.terminate();
      activeWorker = null;

      return {
        cancelled: false,
        text: result?.data?.text ?? '',
      };
    } catch (error) {
      if (activeWorker) {
        await activeWorker.terminate().catch(() => {});
        activeWorker = null;
      }
      if (cancelled) {
        return { cancelled: true, text: '' };
      }
      const isOffline = typeof navigator !== 'undefined' && !navigator.onLine;
      const message = isOffline
        ? 'Local OCR language assets are not cached yet for offline use. Connect once to cache them, or enter the receipt text manually below.'
        : error?.message || 'Unable to run local OCR. You can paste or enter receipt details manually below.';
      throw new Error(message);
    }
  })();

  const cancel = async () => {
    cancelled = true;
    if (activeWorker) {
      const toStop = activeWorker;
      activeWorker = null;
      await toStop.terminate().catch(() => {});
    }
  };

  return { promise, cancel };
}
