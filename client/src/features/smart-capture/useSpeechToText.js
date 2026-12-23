import { useCallback, useEffect, useRef, useState } from 'react';

function getSpeechRecognitionConstructor() {
  if (typeof window === 'undefined') return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

const ERROR_MESSAGES = {
  'not-allowed':
    'Microphone permission was denied. Allow microphone access in your browser settings to use voice entry.',
  'service-not-allowed':
    'Speech recognition service is not allowed in this browser context.',
  'no-speech': 'No speech was detected. Try speaking again clearly near your microphone.',
  'audio-capture': 'No microphone was found. Check your audio device and try again.',
  network:
    'Speech recognition requires connectivity in this browser. Type your transaction below instead.',
  aborted: '',
};

/**
 * Browser Web Speech API hook for local voice-to-text transaction capture.
 * Returns explicit states: isSupported, isListening, interimTranscript, error, start, stop, resetError.
 */
export function useSpeechToText({ lang = 'en-IN', onFinalTranscript } = {}) {
  const recognitionRef = useRef(null);
  const onFinalRef = useRef(onFinalTranscript);
  const finalBufferRef = useRef('');

  const [isListening, setIsListening] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const [error, setError] = useState(null);

  const isSupported = Boolean(getSpeechRecognitionConstructor());

  useEffect(() => {
    onFinalRef.current = onFinalTranscript;
  }, [onFinalTranscript]);

  const stop = useCallback(() => {
    const recognition = recognitionRef.current;
    if (recognition) {
      try {
        recognition.stop();
      } catch {
        // Ignore stop errors if already ended.
      }
    }
    setIsListening(false);
  }, []);

  const resetError = useCallback(() => {
    setError(null);
  }, []);

  const start = useCallback(() => {
    const SpeechRecognition = getSpeechRecognitionConstructor();
    if (!SpeechRecognition) {
      setError('Voice input is not supported in this browser. Type your transaction below instead.');
      return;
    }

    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // Ignore abort errors on previous instance.
      }
    }

    setError(null);
    setInterimTranscript('');
    finalBufferRef.current = '';

    const recognition = new SpeechRecognition();
    recognition.lang = lang;
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.addEventListener('start', () => {
      setIsListening(true);
    });

    recognition.addEventListener('result', (event) => {
      let interim = '';
      let finalText = '';

      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        const transcript = result?.[0]?.transcript ?? '';
        if (result.isFinal) {
          finalText += `${transcript} `;
        } else {
          interim += transcript;
        }
      }

      if (finalText.trim()) {
        finalBufferRef.current = `${finalBufferRef.current} ${finalText}`.trim();
      }
      setInterimTranscript(interim.trim());
    });

    recognition.addEventListener('error', (event) => {
      const code = event?.error;
      if (code === 'network') {
        const isOffline = typeof navigator !== 'undefined' && !navigator.onLine;
        setError(
          isOffline
            ? 'You are offline and this browser does not have local speech recognition available. Type your transaction below instead.'
            : 'This browser could not reach its built-in speech service (common in Chromium, Brave, or restricted networks). Use Chrome/Edge with speech enabled, or type your transaction below.'
        );
        setIsListening(false);
        setInterimTranscript('');
        return;
      }
      const mapped = ERROR_MESSAGES[code];
      if (mapped === '') return;
      setError(mapped || 'Unable to capture voice input. Try typing your transaction instead.');
      setIsListening(false);
      setInterimTranscript('');
    });

    recognition.addEventListener('end', () => {
      setIsListening(false);
      setInterimTranscript('');
      recognitionRef.current = null;
      const completed = finalBufferRef.current.trim();
      finalBufferRef.current = '';
      if (completed && typeof onFinalRef.current === 'function') {
        onFinalRef.current(completed);
      }
    });

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch {
      recognitionRef.current = null;
      setIsListening(false);
      setError('Could not start microphone capture. Please try again.');
    }
  }, [lang]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // Ignore cleanup errors.
        }
        recognitionRef.current = null;
      }
    };
  }, []);

  return {
    isSupported,
    isListening,
    interimTranscript,
    error,
    start,
    stop,
    resetError,
  };
}
