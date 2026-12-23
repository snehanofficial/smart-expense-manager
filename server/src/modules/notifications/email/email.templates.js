import { NOTIFICATION_SCOPES, NOTIFICATION_TYPES } from '@smart-expense-manager/contracts';
import { formatPaiseToMoney, parseMoneyToPaise } from '../../../utils/money.js';

const CURRENCY_SYMBOLS = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  GBP: '£',
};

export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatMoneyDisplay(amountStr, currency = 'INR') {
  const symbol = CURRENCY_SYMBOLS[currency] ?? `${currency} `;
  let paise;
  try {
    paise = parseMoneyToPaise(amountStr ?? '0');
  } catch {
    return `${symbol}${String(amountStr ?? '0')}`;
  }

  const isNegative = paise < 0n;
  const absPaise = isNegative ? -paise : paise;
  const whole = absPaise / 100n;
  const fraction = absPaise % 100n;

  const locale = currency === 'INR' ? 'en-IN' : 'en-US';
  const wholeFormatted = Number(whole).toLocaleString(locale);
  const formatted =
    fraction === 0n ? wholeFormatted : `${wholeFormatted}.${String(fraction).padStart(2, '0')}`;

  return `${isNegative ? '-' : ''}${symbol}${formatted}`;
}

function safeAppUrl(baseUrl, path = '/') {
  let normalizedBase = 'http://localhost:5173';
  try {
    const parsedBase = new URL(baseUrl);
    if (parsedBase.protocol === 'http:' || parsedBase.protocol === 'https:') {
      normalizedBase = parsedBase.origin;
    }
  } catch {
    // Keep safe fallback origin.
  }

  const safePath = typeof path === 'string' && path.startsWith('/') ? path : '/';
  return `${normalizedBase}${safePath}`;
}

function buildHtmlEmail({
  badgeLabel,
  badgeTone,
  title,
  greetingName,
  introLines,
  metrics,
  closingText,
  ctaLabel,
  ctaUrl,
  settingsUrl,
}) {
  const toneColors = {
    critical: { bg: '#3B1D1D', fg: '#F8B4B4', border: '#7F1D1D' },
    warning: { bg: '#382B14', fg: '#F6D365', border: '#785A18' },
    success: { bg: '#1F3322', fg: '#C8DD8A', border: '#3F5D2D' },
    info: { bg: '#1D2936', fg: '#B8D4F2', border: '#334E68' },
  };
  const tone = toneColors[badgeTone] ?? toneColors.info;

  const safeGreeting = greetingName ? `Hello ${escapeHtml(greetingName)},` : 'Hello,';
  const introHtml = introLines
    .map(
      (line) =>
        `<p style="margin:0 0 12px 0;font-size:15px;line-height:1.6;color:#E5E7EB;">${escapeHtml(line)}</p>`
    )
    .join('\n');

  const metricsRows = metrics
    .map(
      (metric) => `
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #2A2E2B;font-size:14px;color:#9CA3AF;">${escapeHtml(metric.label)}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #2A2E2B;font-size:14px;font-weight:600;color:#F3F4F6;text-align:right;font-variant-numeric:tabular-nums;">${escapeHtml(metric.value)}</td>
      </tr>`
    )
    .join('\n');

  const safeCtaUrl = escapeHtml(ctaUrl);
  const safeSettingsUrl = escapeHtml(settingsUrl);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:#0F1110;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#F3F4F6;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#0F1110;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#171A18;border:1px solid #2A2E2B;border-radius:12px;overflow:hidden;">
          <tr>
            <td style="padding:24px 28px;border-bottom:1px solid #2A2E2B;">
              <p style="margin:0;font-size:14px;font-weight:600;letter-spacing:0.02em;color:#C8DD8A;">Smart Expense Manager</p>
            </td>
          </tr>
          <tr>
            <td style="padding:28px;">
              <span style="display:inline-block;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:600;background-color:${tone.bg};color:${tone.fg};border:1px solid ${tone.border};margin-bottom:16px;">${escapeHtml(badgeLabel)}</span>
              <h1 style="margin:0 0 16px 0;font-size:20px;line-height:1.35;font-weight:600;color:#F9FAFB;">${escapeHtml(title)}</h1>
              <p style="margin:0 0 12px 0;font-size:15px;line-height:1.6;color:#E5E7EB;">${safeGreeting}</p>
              ${introHtml}
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:20px 0;background-color:#111412;border:1px solid #2A2E2B;border-radius:8px;border-collapse:separate;">
                ${metricsRows}
              </table>
              <p style="margin:0 0 24px 0;font-size:14px;line-height:1.6;color:#D1D5DB;">${escapeHtml(closingText)}</p>
              <a href="${safeCtaUrl}" style="display:inline-block;padding:11px 20px;background-color:#C8DD8A;color:#14180B;font-size:14px;font-weight:600;text-decoration:none;border-radius:8px;">${escapeHtml(ctaLabel)}</a>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 28px;border-top:1px solid #2A2E2B;background-color:#121513;">
              <p style="margin:0;font-size:12px;line-height:1.5;color:#9CA3AF;">
                You received this email because financial alert emails are enabled for your Smart Expense Manager account.
                Disabling email alerts in <a href="${safeSettingsUrl}" style="color:#C8DD8A;text-decoration:underline;">Settings</a> does not turn off in-app notifications.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildTextEmail({
  title,
  greetingName,
  introLines,
  metrics,
  closingText,
  ctaLabel,
  ctaUrl,
  settingsUrl,
}) {
  const lines = [
    'Smart Expense Manager',
    '',
    title,
    '',
    greetingName ? `Hello ${greetingName},` : 'Hello,',
    '',
    ...introLines,
    '',
    ...metrics.map((m) => `${m.label}: ${m.value}`),
    '',
    closingText,
    '',
    `${ctaLabel}: ${ctaUrl}`,
    '',
    '---',
    `Manage email alert preferences in Settings: ${settingsUrl}`,
    'Disabling email alerts does not turn off in-app notifications.',
  ];
  return lines.join('\n');
}

function computeBudgetDiffs(spentStr, limitStr) {
  const spentPaise = parseMoneyToPaise(spentStr ?? '0');
  const limitPaise = parseMoneyToPaise(limitStr ?? '0');
  const remainingPaise = limitPaise > spentPaise ? limitPaise - spentPaise : 0n;
  const exceededPaise = spentPaise > limitPaise ? spentPaise - limitPaise : 0n;
  return {
    remaining: formatPaiseToMoney(remainingPaise),
    exceededBy: formatPaiseToMoney(exceededPaise),
  };
}

/**
 * Renders { subject, html, text } for an eligible notification event.
 * Keeps subject lines free of exact monetary amounts to protect privacy.
 */
export function renderNotificationEmail({
  notificationType,
  payload = {},
  recipientName = '',
  appUrl = 'http://localhost:5173',
}) {
  const currency = payload.currency || 'INR';
  const settingsUrl = safeAppUrl(appUrl, '/settings');

  // Budget alerts
  if (
    notificationType === NOTIFICATION_TYPES.BUDGET_80 ||
    notificationType === NOTIFICATION_TYPES.BUDGET_90 ||
    notificationType === NOTIFICATION_TYPES.BUDGET_EXCEEDED
  ) {
    const isCategory = payload.scope === NOTIFICATION_SCOPES.CATEGORY;
    const label = isCategory ? payload.categoryName || 'Category' : 'Monthly';
    const budgetTitle = isCategory ? `${label} budget` : 'overall monthly budget';
    const period = payload.budgetPeriod ? ` for ${payload.budgetPeriod}` : '';
    const diffs = computeBudgetDiffs(payload.spent, payload.limit);
    const ctaUrl = safeAppUrl(appUrl, '/budgets');

    const limitDisplay = formatMoneyDisplay(payload.limit, currency);
    const spentDisplay = formatMoneyDisplay(payload.spent, currency);
    const remainingDisplay = formatMoneyDisplay(diffs.remaining, currency);
    const exceededDisplay = formatMoneyDisplay(diffs.exceededBy, currency);

    if (notificationType === NOTIFICATION_TYPES.BUDGET_EXCEEDED) {
      const subject = `Your ${label} Budget Has Been Exceeded`;
      const content = {
        badgeLabel: 'Critical · Budget Exceeded',
        badgeTone: 'critical',
        title: subject,
        greetingName: recipientName,
        introLines: [`Your ${budgetTitle}${period} has exceeded its planned limit.`],
        metrics: [
          { label: 'Budget', value: limitDisplay },
          { label: 'Spent', value: spentDisplay },
          { label: 'Exceeded by', value: exceededDisplay },
        ],
        closingText:
          'Review your expenses and adjust your spending plan if necessary. Open Smart Expense Manager to view your budget.',
        ctaLabel: 'View Budget',
        ctaUrl,
        settingsUrl,
      };
      return {
        subject,
        html: buildHtmlEmail(content),
        text: buildTextEmail(content),
      };
    }

    if (notificationType === NOTIFICATION_TYPES.BUDGET_90) {
      const subject = `Your ${label} Budget Is Almost Used Up`;
      const content = {
        badgeLabel: 'Important · 90% Used',
        badgeTone: 'warning',
        title: subject,
        greetingName: recipientName,
        introLines: [`Your ${budgetTitle}${period} has reached 90% utilization.`],
        metrics: [
          { label: 'Budget', value: limitDisplay },
          { label: 'Spent', value: spentDisplay },
          { label: 'Remaining', value: remainingDisplay },
        ],
        closingText: `You have ${remainingDisplay} remaining in this budget for the current period. Review your recent expenses to stay on track.`,
        ctaLabel: 'View Budget',
        ctaUrl,
        settingsUrl,
      };
      return {
        subject,
        html: buildHtmlEmail(content),
        text: buildTextEmail(content),
      };
    }

    const subject = `Your ${label} Budget Has Reached 80%`;
    const content = {
      badgeLabel: 'Important · 80% Used',
      badgeTone: 'info',
      title: subject,
      greetingName: recipientName,
      introLines: [`Your ${budgetTitle}${period} has reached 80% utilization.`],
      metrics: [
        { label: 'Budget', value: limitDisplay },
        { label: 'Spent', value: spentDisplay },
        { label: 'Remaining', value: remainingDisplay },
      ],
      closingText:
        "You're approaching your budget limit. Review your spending to stay within your planned budget.",
      ctaLabel: 'View Budget',
      ctaUrl,
      settingsUrl,
    };
    return {
      subject,
      html: buildHtmlEmail(content),
      text: buildTextEmail(content),
    };
  }

  // Savings goal alerts
  const goalName = payload.goalName || 'Savings Goal';
  const goalPath = payload.goalId ? `/savings-goals/${payload.goalId}` : '/savings-goals';
  const ctaUrl = safeAppUrl(appUrl, goalPath);
  const targetDisplay = formatMoneyDisplay(payload.targetAmount, currency);
  const savedDisplay = formatMoneyDisplay(payload.savedAmount, currency);
  const remainingDisplay = formatMoneyDisplay(payload.remainingAmount, currency);

  if (
    notificationType === NOTIFICATION_TYPES.GOAL_PROGRESS_25 ||
    notificationType === NOTIFICATION_TYPES.GOAL_PROGRESS_50 ||
    notificationType === NOTIFICATION_TYPES.GOAL_PROGRESS_75 ||
    notificationType === NOTIFICATION_TYPES.GOAL_PROGRESS_100
  ) {
    const percentMap = {
      [NOTIFICATION_TYPES.GOAL_PROGRESS_25]: 25,
      [NOTIFICATION_TYPES.GOAL_PROGRESS_50]: 50,
      [NOTIFICATION_TYPES.GOAL_PROGRESS_75]: 75,
      [NOTIFICATION_TYPES.GOAL_PROGRESS_100]: 100,
    };
    const percent = payload.percent ?? percentMap[notificationType];
    const isComplete = percent >= 100;

    const subject = isComplete
      ? 'Congratulations! Your Savings Goal Is Complete'
      : `Congratulations! Your Savings Goal Reached ${percent}%`;

    const content = {
      badgeLabel: isComplete ? 'Goal Completed · 100%' : `Milestone · ${percent}%`,
      badgeTone: isComplete ? 'success' : 'info',
      title: subject,
      greetingName: recipientName,
      introLines: [
        isComplete
          ? `Your ${goalName} savings goal has reached 100% completion.`
          : `Great progress! Your ${goalName} savings goal has reached ${percent}% completion.`,
      ],
      metrics: [
        { label: 'Target', value: targetDisplay },
        { label: 'Saved', value: savedDisplay },
        { label: 'Remaining', value: remainingDisplay },
      ],
      closingText: isComplete
        ? 'You achieved your planned target. Open Smart Expense Manager to review your goal.'
        : 'Keep building towards your goal! Open Smart Expense Manager to view your progress.',
      ctaLabel: 'View Savings Goal',
      ctaUrl,
      settingsUrl,
    };
    return {
      subject,
      html: buildHtmlEmail(content),
      text: buildTextEmail(content),
    };
  }

  if (notificationType === NOTIFICATION_TYPES.GOAL_UPCOMING_TARGET) {
    const daysRemaining = Number(payload.daysRemaining ?? 0);
    const dayLabel = daysRemaining === 1 ? '1 day' : `${daysRemaining} days`;
    const subject = 'Upcoming Deadline for Your Savings Goal';
    const content = {
      badgeLabel: 'Important · Upcoming Deadline',
      badgeTone: 'warning',
      title: subject,
      greetingName: recipientName,
      introLines: [
        `Your ${goalName} savings goal target date (${payload.targetDate || 'upcoming'}) is in ${dayLabel}.`,
      ],
      metrics: [
        { label: 'Target Date', value: payload.targetDate || 'Upcoming' },
        { label: 'Target', value: targetDisplay },
        { label: 'Saved', value: savedDisplay },
        { label: 'Remaining', value: remainingDisplay },
      ],
      closingText:
        'Review your savings plan and record any upcoming contributions to stay on schedule.',
      ctaLabel: 'View Savings Goal',
      ctaUrl,
      settingsUrl,
    };
    return {
      subject,
      html: buildHtmlEmail(content),
      text: buildTextEmail(content),
    };
  }

  if (notificationType === NOTIFICATION_TYPES.GOAL_OVERDUE) {
    const subject = 'Your Savings Goal Target Date Has Passed';
    const content = {
      badgeLabel: 'Critical · Goal Overdue',
      badgeTone: 'critical',
      title: subject,
      greetingName: recipientName,
      introLines: [
        `Your ${goalName} savings goal passed its target date (${payload.targetDate || 'target date'}) with ${remainingDisplay} still remaining.`,
      ],
      metrics: [
        { label: 'Target Date', value: payload.targetDate || 'Passed' },
        { label: 'Target', value: targetDisplay },
        { label: 'Saved', value: savedDisplay },
        { label: 'Remaining', value: remainingDisplay },
      ],
      closingText:
        'Open Smart Expense Manager to review your goal, add a contribution, or adjust the target date.',
      ctaLabel: 'View Savings Goal',
      ctaUrl,
      settingsUrl,
    };
    return {
      subject,
      html: buildHtmlEmail(content),
      text: buildTextEmail(content),
    };
  }

  if (notificationType === NOTIFICATION_TYPES.SAVING_OPPORTUNITY_HIGH_IMPACT) {
    const titleText = payload.title || 'New Saving Opportunity Identified';
    const monthlyDisplay = formatMoneyDisplay(payload.estimatedMonthlySavings, currency);
    const annualDisplay = formatMoneyDisplay(payload.estimatedAnnualSavings, currency);
    const ctaPath = safeAppUrl(appUrl, '/opportunities');
    const subject = 'New High-Impact Money-Saving Opportunity';
    const content = {
      badgeLabel: 'Important · Saving Opportunity',
      badgeTone: 'success',
      title: subject,
      greetingName: recipientName,
      introLines: [payload.message || `We identified a new high-impact opportunity: ${titleText}.`],
      metrics: [
        ...(payload.categoryName ? [{ label: 'Category', value: payload.categoryName }] : []),
        { label: 'Est. Monthly Savings', value: monthlyDisplay },
        { label: 'Est. Annual Savings', value: annualDisplay },
      ],
      closingText:
        'These figures are estimated opportunities based on your spending history, not guaranteed savings.',
      ctaLabel: 'View Opportunities',
      ctaUrl: ctaPath,
      settingsUrl,
    };
    return {
      subject,
      html: buildHtmlEmail(content),
      text: buildTextEmail(content),
    };
  }

  if (notificationType === NOTIFICATION_TYPES.SAVING_OPPORTUNITY_ACHIEVED) {
    const achievedDisplay = formatMoneyDisplay(payload.achievedSavings, currency);
    const ctaPath = safeAppUrl(appUrl, '/opportunities');
    const subject = 'You Achieved a Money-Saving Goal';
    const content = {
      badgeLabel: 'Progress · Savings Achieved',
      badgeTone: 'success',
      title: subject,
      greetingName: recipientName,
      introLines: [
        payload.message ||
          `You achieved a verified spending reduction for "${payload.title || 'your saving opportunity'}".`,
      ],
      metrics: [{ label: 'Observed Reduction', value: achievedDisplay }],
      closingText:
        'Keep up the momentum! Open Smart Expense Manager to review your progress and explore more opportunities.',
      ctaLabel: 'View Progress',
      ctaUrl: ctaPath,
      settingsUrl,
    };
    return {
      subject,
      html: buildHtmlEmail(content),
      text: buildTextEmail(content),
    };
  }

  // Fallback for any unexpected eligible notification type.
  const subject = 'New Financial Alert on Smart Expense Manager';
  const content = {
    badgeLabel: 'Alert',
    badgeTone: 'info',
    title: subject,
    greetingName: recipientName,
    introLines: [payload.message || 'You have a new important alert in Smart Expense Manager.'],
    metrics: [],
    closingText: 'Open Smart Expense Manager to view the full details.',
    ctaLabel: 'View Notifications',
    ctaUrl: safeAppUrl(appUrl, '/notifications'),
    settingsUrl,
  };
  return {
    subject,
    html: buildHtmlEmail(content),
    text: buildTextEmail(content),
  };
}
