// ============================================================
// Humiint Demo — Utility Functions
// ============================================================

function formatUSD(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', minimumFractionDigits: 0,
  }).format(amount);
}

function formatDate(isoString) {
  if (!isoString) return '—';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  }).format(new Date(isoString));
}

function formatDateShort(isoString) {
  if (!isoString) return '—';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short', day: 'numeric',
  }).format(new Date(isoString));
}

function timeAgo(isoString) {
  if (!isoString) return '';
  const secs = Math.floor((Date.now() - new Date(isoString)) / 1000);
  if (secs < 60)    return 'Just now';
  if (secs < 3600)  return `${Math.floor(secs / 60)}m ago`;
  if (secs < 86400) return `${Math.floor(secs / 3600)}h ago`;
  if (secs < 604800) return `${Math.floor(secs / 86400)}d ago`;
  return formatDateShort(isoString);
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function debounce(fn, ms = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

function initials(name) {
  if (!name) return '?';
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

function truncate(str, max = 120) {
  if (!str) return '';
  return str.length <= max ? str : str.slice(0, max).trimEnd() + '…';
}

function matchClass(score) {
  if (score >= 70) return 'high';
  if (score >= 50) return 'mid';
  return 'low';
}

function tierLabel(tier) {
  const map = { guru: 'Guru', senior: 'Senior', professional: 'Professional', rising_star: 'Rising Star' };
  return map[tier] || tier;
}

function tierClass(tier) {
  const map = { guru: 'guru', senior: 'senior', professional: 'professional', rising_star: 'rising' };
  return map[tier] || '';
}

function availabilityLabel(mode) {
  const map = {
    actively_available: 'Actively Available',
    open_to_right:      'Open to Right Opportunities',
    fully_booked:       'Fully Booked',
    available_from:     'Available from Date',
    hidden:             'Hidden',
  };
  return map[mode] || mode;
}

function availabilityClass(mode) {
  if (mode === 'actively_available') return 'available';
  if (mode === 'fully_booked')       return 'busy';
  if (mode === 'open_to_right')      return 'open';
  return 'open';
}

function durationLabel(d) {
  const map = { short: 'Short-term (<1 mo)', medium: '2–4 months', long: '6+ months', ongoing: 'Ongoing' };
  return map[d] || d;
}

function budgetDisplay(job) {
  if (!job) return '—';
  if (job.budgetType === 'fixed') return formatUSD(job.budgetAmount);
  if (job.budgetType === 'hourly') return `${formatUSD(job.hourlyRateMin)}–${formatUSD(job.hourlyRateMax)}/hr`;
  return '—';
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  let html = '';
  for (let i = 0; i < full; i++) html += '★';
  if (half) html += '½';
  return `<span style="color:var(--gold);font-size:13px;">${html}</span> <span style="font-family:var(--font-mono);font-size:12px;color:var(--text-secondary);">${rating.toFixed(1)}</span>`;
}

function renderMatchBadge(score) {
  const cls = matchClass(score);
  return `<span class="badge-match ${cls}">${score}% match</span>`;
}

function renderMatchTooltip(signals) {
  if (!signals) return '';
  const rows = [
    ['Skill overlap',  signals.skillOverlap],
    ['Experience',     signals.experience],
    ['Budget fit',     signals.pricingFit],
    ['Availability',   signals.availability],
    ['Rating',         signals.rating],
    ['Location',       signals.location],
    ['Profile completeness', signals.completeness],
  ];
  const rowsHtml = rows.map(([label, val]) => {
    const pct = Math.round((val || 0) * 100);
    return `
      <div class="match-row">
        <span>${label}</span>
        <div style="display:flex;align-items:center;gap:8px;">
          <div class="match-bar" style="width:80px;"><div class="match-bar-fill" style="width:${pct}%;"></div></div>
          <span>${pct}%</span>
        </div>
      </div>`;
  }).join('');
  return `<div class="match-tooltip">${rowsHtml}</div>`;
}

function pipelineStatusLabel(status) {
  const map = {
    submitted:   'Submitted',
    viewed:      'Viewed',
    shortlisted: 'Shortlisted',
    interviewing:'Interviewing',
    offered:     'Offered',
    rejected:    'Rejected',
    withdrawn:   'Withdrawn',
  };
  return map[status] || status;
}

// Show toast notification
function showToast(message, type = 'info', duration = 3000) {
  const container = document.getElementById('toast-container') || createToastContainer();
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  const iconMap = { success: 'check-circle', error: 'alert-circle', info: 'info', warning: 'alert-triangle' };
  const colorMap = { success: 'var(--success)', error: 'var(--danger)', info: 'var(--cta)', warning: 'var(--warning)' };

  toast.innerHTML = `
    <i data-lucide="${iconMap[type]}" style="width:16px;height:16px;color:${colorMap[type]};flex-shrink:0;"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  lucide.createIcons({ nodes: [toast] });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

function createToastContainer() {
  const el = document.createElement('div');
  el.id = 'toast-container';
  el.className = 'toast-container';
  document.body.appendChild(el);
  return el;
}

// Skeleton placeholder HTML
function skeletonCard() {
  return `
    <div class="card">
      <div style="display:flex;gap:12px;align-items:center;margin-bottom:12px;">
        <div class="skeleton skeleton-avatar" style="width:48px;height:48px;"></div>
        <div style="flex:1;">
          <div class="skeleton skeleton-text" style="width:60%;margin-bottom:8px;"></div>
          <div class="skeleton skeleton-text" style="width:40%;"></div>
        </div>
      </div>
      <div class="skeleton skeleton-text" style="width:100%;margin-bottom:6px;"></div>
      <div class="skeleton skeleton-text" style="width:80%;"></div>
    </div>
  `;
}

// ── Notification trigger helper ──────────────────────────────
// Call this from any page to fire a notification for a user.
// type: 'new_application' | 'application_status' | 'new_message' |
//       'booking_confirmed' | 'contract_started' | 'milestone_submitted' |
//       'connection_request' | 'connection_accepted' | 'job_match' | 'payment_received'
async function createNotification(opts) {
  // opts: { userId, type, title, body, link }
  if (!opts || !opts.userId) return;
  try {
    await window.dbPut('notifications', {
      id:        'notif' + Date.now() + Math.random().toString(36).slice(2,6),
      userId:    opts.userId,
      type:      opts.type || 'info',
      title:     opts.title || 'Notification',
      body:      opts.body  || '',
      link:      opts.link  || '',
      isRead:    false,
      createdAt: new Date().toISOString(),
    });
    // Refresh navbar badge if visible
    if (typeof _hydrateNavbar === 'function') _hydrateNavbar();
  } catch(e) {
    // Silently fail — notifications are non-critical
  }
}

window.formatUSD         = formatUSD;
window.formatDate        = formatDate;
window.formatDateShort   = formatDateShort;
window.timeAgo           = timeAgo;
window.uid               = uid;
window.debounce          = debounce;
window.initials          = initials;
window.truncate          = truncate;
window.matchClass        = matchClass;
window.tierLabel         = tierLabel;
window.tierClass         = tierClass;
window.availabilityLabel = availabilityLabel;
window.availabilityClass = availabilityClass;
window.durationLabel     = durationLabel;
window.budgetDisplay     = budgetDisplay;
window.renderStars       = renderStars;
window.renderMatchBadge  = renderMatchBadge;
window.renderMatchTooltip= renderMatchTooltip;
window.pipelineStatusLabel = pipelineStatusLabel;
window.showToast              = showToast;
window.createNotification     = createNotification;
window.skeletonCard      = skeletonCard;
