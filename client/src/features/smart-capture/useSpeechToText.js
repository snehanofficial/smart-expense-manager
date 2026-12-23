import { useCallback, useEffect, useRef, useState } from 'react';

const TARGET_SAMPLE_RATE = 16000;

function isMediaCaptureSupported() {
  return (
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    typeof window.MediaRecorder !== 'undefined' &&
    typeof Worker !== 'undefined'
  );
}

async function decodeBlobTo16kMonoFloat32(blob) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) {
    throw new Error('Web Audio API is not available in this browser.');
  }
  const arrayBuffer = await blob.arrayBuffer();
  const audioCtx = new AudioCtx();
  try {
    const decoded = await audioCtx.decodeAudioData(arrayBuffer);
    const frameCount = Math.max(1, Math.ceil(decoded.duration * TARGET_SAMPLE_RATE));
    const offlineCtx = new OfflineAudioContext(1, frameCount, TARGET_SAMPLE_RATE);
    const source = offlineCtx.createBufferSource();
    source.buffer = decoded;
    source.connect(offlineCtx.destination);
    source.start(0);
    const rendered = await offlineCtx.startRendering();
    return rendered.getChannelData(0).slice();
  } finally {
    await audioCtx.close().catch(() => {});
  }
}

function mapMediaError(error) {
  const name = error?.name;
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
    return 'Microphone permission was denied. Allow microphone access in your browser settings to use voice entry.';
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return 'No microphone was found. Check your audio device and try again.';
  }
  if (name === 'NotReadableError' || name === 'TrackStartError') {
    return 'Microphone is already in use by another application.';
  }
  return error?.message || 'Could not start microphone capture. Try typing your transaction instead.';
}

/**
 * Local in-browser Speech-to-Text hook backed by MediaRecorder + Whisper Web Worker.
 * Works across Chromium, Brave, Chrome, Edge, Firefox, and offline once cached.
 * No audio ever leaves the device.
 */
export function useSpeechToText({ onFinalTranscript } = {}) {
  const onFinalRef = useRef(onFinalTranscript);
  const recorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);
  const workerRef = useRef(null);
  const cancelledRef = useRef(false);

  const [status, setStatus] = useState('idle'); // 'idle' | 'listening' | 'loading_model' | 'transcribing' | 'error'
  const [progress, setProgress] = useState(0);
  const [progressLabel, setProgressLabel] = useState('');
  const [error, setError] = useState(null);

  const isSupported = isMediaCaptureSupported();
  const isListening = status === 'listening';
  const isProcessing = status === 'loading_model' || status === 'transcribing';

  useEffect(() => {
    onFinalRef.current = onFinalTranscript;
  }, [onFinalTranscript]);

  const stopTracks = useCallback(() => {
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }
  }, []);

  const ensureWorker = useCallback(() => {
    if (!workerRef.current) {
      const worker = new Worker(new URL('./whisper.worker.js', import.meta.url), {
        type: 'module',
      });
      worker.addEventListener('message', (event) => {
        if (cancelledRef.current) return;
        const msg = event.data || {};
        if (msg.type === 'progress') {
          setStatus(msg.status === 'transcribing' ? 'transcribing' : 'loading_model');
          setProgress(typeof msg.progress === 'number' ? msg.progress : 0);
          setProgressLabel(msg.label || 'Processing locally…');
        } else if (msg.type === 'result') {
          if (msg.ok) {
            setStatus('idle');
            setProgress(0);
            setProgressLabel('');
            const text = String(msg.text || '').trim();
            if (!text) {
              setError('No speech was detected. Try speaking clearly near your microphone.');
              return;
            }
            if (typeof onFinalRef.current === 'function') {
              onFinalRef.current(text);
            }
          } else {
            setStatus('error');
            setProgress(0);
            setProgressLabel('');
            setError(msg.error || 'Unable to transcribe audio locally.');
          }
        }
      });
      worker.addEventListener('error', (err) => {
        if (cancelledRef.current) return;
        setStatus('error');
        setProgress(0);
        setProgressLabel('');
        setError(err?.message || 'Local speech worker failed.');
      });
      workerRef.current = worker;
    }
    return workerRef.current;
  }, []);

  const resetError = useCallback(() => {
    setError(null);
    setStatus((prev) => (prev === 'error' ? 'idle' : prev));
  }, []);

  const cancel = useCallback(() => {
    cancelledRef.current = true;
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      try {
        recorderRef.current.stop();
      } catch {
        // Ignore stop errors.
      }
    }
    recorderRef.current = null;
    chunksRef.current = [];
    stopTracks();

    if (workerRef.current) {
      workerRef.current.terminate();
      workerRef.current = null;
    }
    setStatus('idle');
    setProgress(0);
    setProgressLabel('');
  }, [stopTracks]);

  const stop = useCallback(() => {
    const recorder = recorderRef.current;
    if (recorder && recorder.state !== 'inactive') {
      try {
        recorder.stop();
      } catch {
        setStatus('idle');
        stopTracks();
      }
    } else {
      setStatus('idle');
      stopTracks();
    }
  }, [stopTracks]);

  const start = useCallback(async () => {
    if (!isMediaCaptureSupported()) {
      setStatus('error');
      setError('Voice recording is not supported in this browser. Type your transaction below instead.');
      return;
    }

    cancelledRef.current = false;
    setError(null);
    setProgress(0);
    setProgressLabel('');
    chunksRef.current = [];

    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      setStatus('error');
      setError(mapMediaError(err));
      return;
    }

    if (cancelledRef.current) {
      for (const track of stream.getTracks()) track.stop();
      return;
    }

    streamRef.current = stream;

    try {
      const recorder = new window.MediaRecorder(stream);
      recorderRef.current = recorder;

      recorder.addEventListener('dataavailable', (event) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      });

      recorder.addEventListener('stop', async () => {
        const chunks = chunksRef.current;
        const mimeType = recorder.mimeType || 'audio/webm';
        chunksRef.current = [];
        recorderRef.current = null;
        stopTracks();

        if (cancelledRef.current || chunks.length === 0) {
          setStatus('idle');
          return;
        }

        const blob = new Blob(chunks, { type: mimeType });
        setStatus('loading_model');
        setProgress(5);
        setProgressLabel('Preparing audio for local transcription…');

        try {
          const pcm = await decodeBlobTo16kMonoFloat32(blob);
          if (cancelledRef.current) return;
          const worker = ensureWorker();
          worker.postMessage({ type: 'transcribe', audio: pcm }, [pcm.buffer]);
        } catch (err) {
          if (cancelledRef.current) return;
          setStatus('error');
          setProgress(0);
          setProgressLabel('');
          setError(err?.message || 'Could not decode recorded audio.');
        }
      });

      recorder.start();
      setStatus('listening');
    } catch (err) {
      stopTracks();
      setStatus('error');
      setError(mapMediaError(err));
    }
  }, [ensureWorker, stopTracks]);

  useEffect(() => {
    return () => {
      cancelledRef.current = true;
      if (recorderRef.current && recorderRef.current.state !== 'inactive') {
        try {
          recorderRef.current.stop();
        } catch {
          // Ignore cleanup errors.
        }
      }
      stopTracks();
      if (workerRef.current) {
        workerRef.current.terminate();
        workerRef.current = null;
      }
    };
  }, [stopTracks]);

  return {
    isSupported,
    status,
    isListening,
    isProcessing,
    progress,
    progressLabel,
    interimTranscript: '',
    error,
    start,
    stop,
    cancel,
    resetError,
  };
}
