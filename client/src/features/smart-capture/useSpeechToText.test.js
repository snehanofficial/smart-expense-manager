import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useSpeechToText } from './useSpeechToText';

function installMockSpeechRecognition() {
  let latestInstance = null;

  class MockSpeechRecognition {
    constructor() {
      this.listeners = new Map();
      this.lang = '';
      this.continuous = false;
      this.interimResults = false;
      this.start = vi.fn(() => this.emit('start'));
      this.stop = vi.fn(() => this.emit('end'));
      this.abort = vi.fn(() => this.emit('end'));
      latestInstance = this;
    }

    addEventListener(type, fn) {
      if (!this.listeners.has(type)) this.listeners.set(type, []);
      this.listeners.get(type).push(fn);
    }

    emit(type, payload) {
      for (const fn of this.listeners.get(type) ?? []) {
        fn(payload);
      }
    }
  }

  window.SpeechRecognition = MockSpeechRecognition;
  return () => latestInstance;
}

describe('useSpeechToText', () => {
  afterEach(() => {
    delete window.SpeechRecognition;
    delete window.webkitSpeechRecognition;
  });

  it('reports unsupported cleanly when browser lacks Web Speech API', () => {
    const { result } = renderHook(() => useSpeechToText());
    expect(result.current.isSupported).toBe(false);

    act(() => {
      result.current.start();
    });
    expect(result.current.error).toMatch(/not supported/i);
  });

  it('captures interim and final transcripts and calls onFinalTranscript on end', () => {
    const getInstance = installMockSpeechRecognition();
    const onFinalTranscript = vi.fn();

    const { result } = renderHook(() => useSpeechToText({ onFinalTranscript }));
    expect(result.current.isSupported).toBe(true);

    act(() => {
      result.current.start();
    });
    expect(result.current.isListening).toBe(true);

    const instance = getInstance();
    act(() => {
      instance.emit('result', {
        resultIndex: 0,
        results: [{ isFinal: false, 0: { transcript: 'Spent 250' } }],
      });
    });
    expect(result.current.interimTranscript).toBe('Spent 250');

    act(() => {
      instance.emit('result', {
        resultIndex: 0,
        results: [{ isFinal: true, 0: { transcript: 'Spent 250 on lunch' } }],
      });
      instance.emit('end');
    });

    expect(result.current.isListening).toBe(false);
    expect(onFinalTranscript).toHaveBeenCalledWith('Spent 250 on lunch');
  });

  it('maps microphone denial to a helpful plain-English error', () => {
    const getInstance = installMockSpeechRecognition();
    const { result } = renderHook(() => useSpeechToText());

    act(() => {
      result.current.start();
    });

    act(() => {
      getInstance().emit('error', { error: 'not-allowed' });
    });

    expect(result.current.isListening).toBe(false);
    expect(result.current.error).toMatch(/permission was denied/i);
  });
});
