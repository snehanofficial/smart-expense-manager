import '@testing-library/jest-dom/vitest';

// Node 22 undici Request rejects jsdom's AbortSignal instance during React Router 7 navigations.
const OriginalRequest = globalThis.Request;
if (typeof OriginalRequest === 'function') {
  globalThis.Request = class JsdomCompatibleRequest extends OriginalRequest {
    constructor(input, init) {
      if (init && 'signal' in init) {
        try {
          super(input, init);
          return;
        } catch (error) {
          if (error instanceof TypeError && String(error.message).includes('AbortSignal')) {
            const rest = { ...init };
            delete rest.signal;
            super(input, rest);
            return;
          }
          throw error;
        }
      }
      super(input, init);
    }
  };
}

if (typeof window !== 'undefined' && !window.matchMedia) {
  window.matchMedia = () => ({
    matches: false,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });
}
