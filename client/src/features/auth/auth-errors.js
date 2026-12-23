export function getAuthErrorMessage(error, fallback = 'Authentication failed. Please try again.') {
  if (!error) {
    return fallback;
  }

  const status = error.status ?? error.response?.status;
  const code = String(error.code ?? '').toUpperCase();
  const rawMessage = String(error.message ?? '').toLowerCase();

  if (status === 429 || code.includes('TOO_MANY_REQUESTS')) {
    return 'Too many attempts. Wait a minute and try again.';
  }

  if (
    code.includes('USER_ALREADY_EXISTS') ||
    rawMessage.includes('already exists') ||
    rawMessage.includes('already registered')
  ) {
    return 'An account with this email already exists. Try signing in instead.';
  }

  if (
    status === 401 ||
    code.includes('INVALID_EMAIL_OR_PASSWORD') ||
    code.includes('INVALID_CREDENTIALS') ||
    rawMessage.includes('invalid email or password') ||
    rawMessage.includes('invalid credentials')
  ) {
    return 'Invalid email or password. Check your details and try again.';
  }

  if (status === 0 || rawMessage.includes('failed to fetch') || rawMessage.includes('network')) {
    return 'Unable to reach the server. Check your connection and try again.';
  }

  return typeof error.message === 'string' && error.message.trim() ? error.message : fallback;
}
