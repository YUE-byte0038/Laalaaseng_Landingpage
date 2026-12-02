const RESERVATION_CONFIG = {
  apiViewedUrl: 'https://api.laalaaseng.com/api/viewed',
  // 填入你的 Stripe Payment Link 或 Checkout 链接（暂未填时会在状态栏提示占位状态）
  stripeCheckoutUrl: '',
  storageKey: 'laalaaseng_funnel_ctx',
  utmKeys: ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'],
  requestTimeoutMs: 6000,
};

const reserveButton = document.querySelector('.reserve-button');
const statusEl = document.querySelector('.reserve-status');

function setStatus(message) {
  if (!statusEl) return;
  statusEl.textContent = message;
  statusEl.hidden = !message;
}

function getContext() {
  const params = new URLSearchParams(location.search);
  let stored = {};
  try {
    stored = JSON.parse(sessionStorage.getItem(RESERVATION_CONFIG.storageKey) || '{}') || {};
  } catch (_) {}

  const email = (params.get('email') || stored.email || '').trim().toLowerCase();
  const utm = {};
  for (const key of RESERVATION_CONFIG.utmKeys) {
    utm[key] = (params.get(key) || stored.utm?.[key] || '').trim();
  }
  return { email, utm, paidFlag: params.get('paid') === '1' };
}

async function postJson(url, payload) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), RESERVATION_CONFIG.requestTimeoutMs);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
      keepalive: true,
    });
    return res.ok;
  } catch (_) {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

async function reportViewed(ctx) {
  if (!ctx.email) {
    setStatus('Viewing launch reservation details.');
    return;
  }
  const ok = await postJson(RESERVATION_CONFIG.apiViewedUrl, {
    email: ctx.email,
    source: ctx.utm.utm_source || '',
    campaign: ctx.utm.utm_campaign || '',
    utm: ctx.utm,
    page_url: location.href,
    viewed_at: new Date().toISOString(),
  });
  if (ctx.paidFlag) {
    setStatus(`Reservation confirmed for ${ctx.email}.`);
  } else if (ok) {
    setStatus(`Launch alert active for ${ctx.email}. Ready to lock in $5 reservation.`);
  } else {
    setStatus(`Launch alert active for ${ctx.email}.`);
  }
}

const ctx = getContext();
void reportViewed(ctx);

reserveButton?.addEventListener('click', () => {
  const checkoutBase = (RESERVATION_CONFIG.stripeCheckoutUrl || '').trim();
  if (!checkoutBase) {
    setStatus('Stripe checkout link is not configured yet. Please add stripeCheckoutUrl in reservation.js.');
    return;
  }
  const url = new URL(checkoutBase, location.href);
  if (ctx.email) url.searchParams.set('prefilled_email', ctx.email);
  for (const key of RESERVATION_CONFIG.utmKeys) {
    if (ctx.utm[key]) url.searchParams.set(key, ctx.utm[key]);
  }
  setStatus('Redirecting to Stripe checkout...');
  window.location.assign(url.toString());
});
