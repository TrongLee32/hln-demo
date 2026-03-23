// ============================================================
// Humiint Demo — SPA Hash Router
// ============================================================

const ROUTES = {

  // Expert
  '#/expert/dashboard':        'pages/expert/dashboard.html',
  '#/expert/profile-edit':     'pages/expert/profile-edit.html',
  '#/expert/listings':         'pages/expert/listings.html',
  '#/expert/listing-create':   'pages/expert/listing-create.html',
  '#/expert/jobs':             'pages/expert/jobs-browse.html',
  '#/expert/proposals':        'pages/expert/proposals.html',
  '#/expert/workspace':        'pages/expert/workspace.html',
  '#/expert/courses':          'pages/expert/courses-manage.html',
  '#/expert/course-create':    'pages/expert/course-create.html',
  '#/expert/earnings':         'pages/expert/earnings.html',
  '#/expert/bookings':         'pages/expert/bookings.html',
  '#/expert/boost':            'pages/expert/boost.html',
  '#/expert/settings':         'pages/expert/settings.html',

  // Client
  '#/client/dashboard':        'pages/client/dashboard.html',
  '#/client/search':           'pages/client/search.html',
  '#/client/favorites':        'pages/client/favorites.html',
  '#/client/jobs':             'pages/client/jobs.html',
  '#/client/job-create':       'pages/client/job-create.html',
  '#/client/workspace':        'pages/client/workspace.html',
  '#/client/courses':          'pages/client/courses-browse.html',
  '#/client/wallet':           'pages/client/wallet.html',
  '#/client/settings':         'pages/client/settings.html',

  // Admin
  '#/admin/dashboard':         'pages/admin/dashboard.html',
  '#/admin/users':             'pages/admin/users.html',
  '#/admin/content':           'pages/admin/content.html',
  '#/admin/courses':           'pages/admin/content.html',
  '#/admin/fees':              'pages/admin/fees.html',
  '#/admin/featured':          'pages/admin/featured.html',

  // Humiint Social
  '#/social/feed':             'pages/social/feed.html',
  '#/social/mypage':           'pages/social/mypage.html',
  '#/social/network':          'pages/social/network.html',
  '#/social/discover':         'pages/social/discover.html',

  // Shared
  '#/messages':                'pages/shared/messages.html',
  '#/contacts':                'pages/shared/contacts.html',
  '#/business-card':           'pages/shared/business-card.html',
  '#/notifications':           'pages/shared/notifications.html',

  // CMS / Static
  '#/forum':                   'pages/shared/forum.html',
  '#/projects':                'pages/shared/projects.html',
  '#/about':                   'pages/shared/about.html',
  '#/faq':                     'pages/shared/faq.html',
  '#/tos':                     'pages/shared/tos.html',
  '#/privacy':                 'pages/shared/privacy.html',
  '#/cancellation':            'pages/shared/cancellation.html',
  '#/resources':               'pages/shared/resources.html',
  '#/expert/cvs':              'pages/expert/cvs.html',

  // Auth flows
  '#/intro':                   'pages/auth/intro.html',
  '#/signup':                  'pages/auth/signup.html',
};

// Dynamic route patterns (with params)
const DYNAMIC_ROUTES = [
  { pattern: /^#\/social\/profile\/(.+)$/,  file: 'pages/social/profile.html',            param: 'id' },
  { pattern: /^#\/expert\/job\/(.+)$/,      file: 'pages/expert/job-detail.html',         param: 'id' },
  { pattern: /^#\/client\/job\/(.+)$/,      file: 'pages/client/job-detail-client.html',  param: 'id' },
  { pattern: /^#\/client\/applicant\/(.+)$/,file: 'pages/client/applicant-detail.html',   param: 'id' },
  { pattern: /^#\/client\/expert\/(.+)$/,   file: 'pages/shared/profile-public.html',     param: 'id' },
  { pattern: /^#\/profile\/(.+)$/,          file: 'pages/shared/profile-public.html',     param: 'username' },
  { pattern: /^#\/expert\/course-edit\/(.+)$/,     file: 'pages/expert/course-create.html',      param: 'id' },
  { pattern: /^#\/expert\/course-preview\/(.+)$/, file: 'pages/expert/course-preview.html',     param: 'id' },
  { pattern: /^#\/expert\/course-students\/(.+)$/,file: 'pages/expert/course-students.html',    param: 'id' },
  { pattern: /^#\/client\/course\/([^\/]+)\/resume$/, file: 'pages/client/course-learn.html',   param: 'id' },
  { pattern: /^#\/client\/course\/(.+)$/,         file: 'pages/client/course-detail.html',      param: 'id' },
  { pattern: /^#\/messages\/(.+)$/,         file: 'pages/shared/messages.html',           param: 'id' },
  { pattern: /^#\/client-profile\/(.+)$/,   file: 'pages/shared/client-profile.html',     param: 'id' },
];

let currentRouteParams = {};
let _navigating = false; // guard to prevent hashchange re-entry

function getRouteParam(key) {
  return currentRouteParams[key] || null;
}

async function navigate(hash) {
  const app = document.getElementById('app');
  if (!app) return;

  const h = hash || window.location.hash || '';

  // Check static routes
  if (ROUTES[h]) {
    currentRouteParams = {};
    // Keep URL hash in sync without triggering a second navigate call
    if (window.location.hash !== h) {
      _navigating = true;
      window.location.hash = h;
      // hashchange fires async, reset flag after current call stack clears
      setTimeout(() => { _navigating = false; }, 0);
    }
    await loadPage(app, ROUTES[h]);
    return;
  }

  // Check dynamic routes
  for (const route of DYNAMIC_ROUTES) {
    const match = h.match(route.pattern);
    if (match) {
      currentRouteParams = { [route.param]: match[1] };
      if (window.location.hash !== h) {
        _navigating = true;
        window.location.hash = h;
        setTimeout(() => { _navigating = false; }, 0);
      }
      await loadPage(app, route.file);
      return;
    }
  }

  // Default: redirect based on auth
  const user = getCurrentUser();
  if (!user) {
    window.location.href = 'login.html';
  } else {
    window.location.hash = ROLE_REDIRECT[user.role] || '#/expert/dashboard';
  }
}

async function loadPage(container, filePath) {
  try {
    const res  = await fetch(filePath + '?v=' + Date.now());
    if (!res.ok) throw new Error(`${res.status} ${filePath}`);
    const html = await res.text();

    // Strip full-page wrappers (DOCTYPE, html, head, body tags) that
    // pages include for standalone preview; keep <style> and <script>.
    // Also drop duplicate CSS <link> tags already loaded by index.html.
    const clean = html
      .replace(/<!DOCTYPE[^>]*>/gi, '')
      .replace(/<\/?html[^>]*>/gi, '')
      .replace(/<\/?head[^>]*>/gi, '')
      .replace(/<\/?body[^>]*>/gi, '')
      .replace(/<meta[^>]*>/gi, '')
      .replace(/<title>[^<]*<\/title>/gi, '')
      .replace(/<link[^>]+(stylesheet|fonts\.googleapis|unpkg\.com)[^>]*>/gi, '');

    container.innerHTML = clean;

    // Re-execute scripts (innerHTML doesn't run them per HTML5 spec).
    // Wrap inline scripts in an IIFE so const/let don't leak into global
    // scope and cause "already declared" errors on repeat navigation.
    container.querySelectorAll('script').forEach(oldScript => {
      const newScript = document.createElement('script');
      Array.from(oldScript.attributes).forEach(a => newScript.setAttribute(a.name, a.value));
      if (!oldScript.src && oldScript.textContent.trim()) {
        // Replace const/let with var so re-navigating to the same page
        // doesn't throw "already declared" — var re-declaration is a no-op.
        newScript.textContent = oldScript.textContent
          .replace(/\bconst\s+/g, 'var ')
          .replace(/\blet\s+/g, 'var ');
      } else {
        newScript.textContent = oldScript.textContent;
      }
      oldScript.parentNode.replaceChild(newScript, oldScript);
    });

    // Re-initialize Lucide icons
    if (window.lucide) lucide.createIcons();

    // Run page init if defined
    if (typeof window.__pageInit === 'function') {
      await window.__pageInit();
      window.__pageInit = null;
    }

    // Populate navbar after every page load.
    // loadShell() injects navbar via innerHTML — scripts inside don't run,
    // so we hydrate the navbar here instead, centrally.
    _hydrateNavbar();

    // Scroll to top
    container.scrollTop = 0;
    window.scrollTo(0, 0);

    // Page entrance animation
    const main = container.querySelector('.main-content') || container.firstElementChild;
    if (main) { main.classList.remove('page-enter'); void main.offsetWidth; main.classList.add('page-enter'); }

  } catch (err) {
    console.error('[Router] Failed to load page:', err);
    const user = getCurrentUser();
    const dashHash = user ? (ROLE_REDIRECT[user.role] || '#/expert/dashboard') : '#/expert/dashboard';
    container.innerHTML = `
      <div class="app-layout">
        <div class="main-area" style="width:100%;">
          <main class="main-content" style="display:flex;align-items:center;justify-content:center;min-height:80vh;">
            <div style="text-align:center;max-width:480px;padding:3rem;">
              <div style="font-family:'Roboto Mono',monospace;font-size:6rem;font-weight:700;color:var(--border-mid);line-height:1;margin-bottom:1rem;">ERR</div>
              <h2 style="font-family:'Roboto',sans-serif;font-size:1.75rem;font-weight:700;margin-bottom:0.75rem;">Page Error</h2>
              <p style="color:#d32f2f;margin-bottom:2rem;line-height:1.6;font-family:monospace;white-space:pre-wrap;text-align:left;">${err.stack || err}</p>
              <div style="display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap;">
                <button class="btn btn-ghost" onclick="history.back()">← Go Back</button>
                <button class="btn btn-gold" onclick="navigate('${dashHash}')">Go to Dashboard</button>
              </div>
            </div>
          </main>
        </div>
      </div>`;
    if (window.lucide) lucide.createIcons();
  }
}

// ── Navbar hydration ────────────────────────────────────────
// Called after every page load (loadShell injects navbar via innerHTML
// which doesn't execute scripts). Populates user info and wires links.
function _hydrateNavbar() {
  const user = getCurrentUser();
  const $ = id => document.getElementById(id);

  // Avatar initials (small icon + big dropdown)
  const initials = user?.initials || (user?.name ? user.name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2) : '?');
  const initEl = $('nav-initials');
  const bigEl  = $('nav-avatar-big');
  if (initEl) initEl.textContent = initials;
  if (bigEl)  bigEl.textContent  = initials;

  // Dropdown name + email
  const nameEl  = $('nav-name');
  const emailEl = $('nav-email');
  if (nameEl)  nameEl.textContent  = user?.name  || user?.email || 'Account';
  if (emailEl) emailEl.textContent = user?.email || '';

  // My Profile link
  const pl = $('nav-profile-link');
  if (pl && user) {
    pl.onclick = null;
    if (user.role === 'expert') {
      pl.onclick = () => { closeAvatarMenu(); navigate('#/profile/' + user.id); };
    } else if (user.role === 'client') {
      pl.onclick = () => { closeAvatarMenu(); navigate('#/client-profile/' + user.id); };
    } else {
      pl.style.display = 'none';
    }
  }

  // Settings link
  const sl = $('nav-settings-link');
  if (sl && user) {
    sl.onclick = null;
    if (user.role === 'expert')      sl.onclick = () => { closeAvatarMenu(); navigate('#/expert/settings'); };
    else if (user.role === 'client') sl.onclick = () => { closeAvatarMenu(); navigate('#/client/settings'); };
    else sl.style.display = 'none';
  }

  // Sign-out button
  const lo = $('nav-signout');
  if (lo) lo.onclick = () => logout();

  // Notification badge
  if (user && typeof dbGetByIndex === 'function') {
    dbGetByIndex('notifications', 'userId', user.id).then(notifs => {
      const unread = notifs.filter(n => !n.isRead).length;
      const badge = $('notif-badge');
      if (badge) {
        badge.textContent = unread > 9 ? '9+' : String(unread);
        badge.style.display = unread > 0 ? 'flex' : 'none';
      }
    }).catch(() => {});
  }

  // Lucide icons in the navbar
  if (window.lucide) lucide.createIcons();
}

function closeAvatarMenu() {
  const m = document.getElementById('avatar-menu');
  if (m) m.style.display = 'none';
}

function initRouter() {
  window.addEventListener('hashchange', () => {
    if (!_navigating) navigate(window.location.hash);
  });
  navigate(window.location.hash);
}

window.navigate        = navigate;
window.getRouteParam   = getRouteParam;
window.initRouter      = initRouter;
window.closeAvatarMenu = closeAvatarMenu;
window.toggleAvatarMenu = function() {
  const m = document.getElementById('avatar-menu');
  if (m) m.style.display = m.style.display === 'none' ? 'block' : 'none';
};
window.ROLE_REDIRECT  = { expert: '#/expert/dashboard', client: '#/client/dashboard', admin: '#/admin/dashboard' };
