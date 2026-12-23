const CHANNEL_NAME = 'ledgerline-offline';
const listeners = new Set();

let broadcastChannel = null;

function getChannel() {
  if (broadcastChannel !== null) return broadcastChannel;
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      broadcastChannel = new BroadcastChannel(CHANNEL_NAME);
      broadcastChannel.addEventListener('message', (event) => {
        if (event?.data && typeof event.data === 'object') {
          notifyListeners(event.data);
        }
      });
    } catch {
      broadcastChannel = false;
    }
  } else {
    broadcastChannel = false;
  }
  return broadcastChannel;
}

function notifyListeners(event) {
  for (const listener of listeners) {
    try {
      listener(event);
    } catch {
      // Isolate listener errors.
    }
  }
}

/**
 * Emits an offline data/sync change both to local subscribers and other open tabs.
 */
export function emitOfflineEvent(type, payload = {}) {
  const event = {
    type,
    timestamp: Date.now(),
    ...payload,
  };
  notifyListeners(event);
  const channel = getChannel();
  if (channel) {
    try {
      channel.postMessage(event);
    } catch {
      // Ignore BroadcastChannel serialization errors.
    }
  }
}

/**
 * Subscribes to offline database and sync lifecycle events.
 * Returns an unsubscribe function.
 */
export function subscribeOfflineEvents(listener) {
  getChannel();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
