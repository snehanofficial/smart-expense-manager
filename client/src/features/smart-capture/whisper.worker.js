import { pipeline } from '@huggingface/transformers';

const MODEL_ID = 'onnx-community/whisper-tiny.en';

let transcriberPromise = null;

async function getTranscriber() {
  if (!transcriberPromise) {
    transcriberPromise = pipeline('automatic-speech-recognition', MODEL_ID, {
      dtype: 'q8',
      progress_callback: (info) => {
        if (!info) return;
        if (info.status === 'progress' && typeof info.progress === 'number') {
          globalThis.postMessage({
            type: 'progress',
            status: 'loading_model',
            progress: Math.round(info.progress),
            label: `Downloading local speech model (${info.file || 'weights'})…`,
          });
        } else if (info.status === 'initiate') {
          globalThis.postMessage({
            type: 'progress',
            status: 'loading_model',
            progress: 5,
            label: 'Preparing local speech model…',
          });
        } else if (info.status === 'ready') {
          globalThis.postMessage({
            type: 'progress',
            status: 'transcribing',
            progress: 100,
            label: 'Transcribing locally…',
          });
        }
      },
    }).catch((err) => {
      transcriberPromise = null;
      throw err;
    });
  }
  return transcriberPromise;
}

globalThis.addEventListener('message', async (event) => {
  const { type, audio } = event.data || {};
  if (type !== 'transcribe' || !audio) {
    return;
  }

  try {
    globalThis.postMessage({
      type: 'progress',
      status: transcriberPromise ? 'transcribing' : 'loading_model',
      progress: transcriberPromise ? 50 : 5,
      label: transcriberPromise
        ? 'Transcribing locally…'
        : 'Loading local speech model (first time only)…',
    });

    const transcriber = await getTranscriber();

    globalThis.postMessage({
      type: 'progress',
      status: 'transcribing',
      progress: 85,
      label: 'Transcribing locally…',
    });

    const result = await transcriber(audio);
    const text = String(result?.text ?? '').trim();

    globalThis.postMessage({
      type: 'result',
      ok: true,
      text,
    });
  } catch (error) {
    const isOffline = typeof navigator !== 'undefined' && !navigator.onLine;
    globalThis.postMessage({
      type: 'result',
      ok: false,
      error: isOffline
        ? 'Local speech model is not cached yet for offline use. Connect once to download it (~40 MB), then it works offline.'
        : error?.message || 'Unable to transcribe audio locally.',
    });
  }
});
