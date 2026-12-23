import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useSpeechToText } from './useSpeechToText';

describe('useSpeechToText (local Whisper)', () => {
  const originalMediaDevices = navigator.mediaDevices;
  const originalMediaRecorder = window.MediaRecorder;
  const originalWorker = window.Worker;

  afterEach(() => {
    Object.defineProperty(navigator, 'mediaDevices', {
      value: originalMediaDevices,
      configurable: true,
    });
    window.MediaRecorder = originalMediaRecorder;
    window.Worker = originalWorker;
  });

  it('reports unsupported cleanly when MediaRecorder or Worker is unavailable', async () => {
    Object.defineProperty(navigator, 'mediaDevices', {
      value: undefined,
      configurable: true,
    });
    window.MediaRecorder = undefined;

    const { result } = renderHook(() => useSpeechToText());
    expect(result.current.isSupported).toBe(false);

    await act(async () => {
      await result.current.start();
    });
    expect(result.current.status).toBe('error');
    expect(result.current.error).toMatch(/not supported/i);
  });

  it('maps microphone permission denial to a clear error', async () => {
    const getUserMedia = vi.fn().mockRejectedValue({ name: 'NotAllowedError' });
    Object.defineProperty(navigator, 'mediaDevices', {
      value: { getUserMedia },
      configurable: true,
    });
    window.MediaRecorder = class {};
    window.Worker = class {};

    const { result } = renderHook(() => useSpeechToText());
    expect(result.current.isSupported).toBe(true);

    await act(async () => {
      await result.current.start();
    });
    expect(result.current.status).toBe('error');
    expect(result.current.error).toMatch(/permission was denied/i);
  });

  it('records audio and cancels cleanly back to idle', async () => {
    const stopTrack = vi.fn();
    const getUserMedia = vi.fn().mockResolvedValue({
      getTracks: () => [{ stop: stopTrack }],
    });
    Object.defineProperty(navigator, 'mediaDevices', {
      value: { getUserMedia },
      configurable: true,
    });

    class FakeMediaRecorder {
      constructor() {
        this.state = 'inactive';
        this.mimeType = 'audio/webm';
        this.listeners = new Map();
      }
      addEventListener(type, fn) {
        if (!this.listeners.has(type)) this.listeners.set(type, []);
        this.listeners.get(type).push(fn);
      }
      start() {
        this.state = 'recording';
      }
      stop() {
        this.state = 'inactive';
      }
    }

    window.MediaRecorder = FakeMediaRecorder;
    window.Worker = class {
      addEventListener() {}
      postMessage() {}
      terminate() {}
    };

    const { result } = renderHook(() => useSpeechToText());
    await act(async () => {
      await result.current.start();
    });
    expect(result.current.isListening).toBe(true);

    act(() => {
      result.current.cancel();
    });
    expect(result.current.status).toBe('idle');
    expect(result.current.isListening).toBe(false);
    expect(stopTrack).toHaveBeenCalledTimes(1);
  });
});
