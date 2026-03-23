// ============================================================
// Humiint — Auth & Session Management
// ============================================================

const ROLE_REDIRECT = {
  expert: '#/expert/dashboard',
  client: '#/client/dashboard',
  admin:  '#/admin/dashboard',
};

function getCurrentUser() {
  const stored = sessionStorage.getItem('humiint_user');
  return stored ? JSON.parse(stored) : null;
}

function isAuthenticated() {
  return getCurrentUser() !== null;
}

function logout() {
  sessionStorage.removeItem('humiint_user');
  if (typeof setState === 'function') setState('currentUser', null);
  window.location.href = 'login.html';
}

// Full login — checks against seeded users in IndexedDB
async function loginWithCredentials(email, password) {
  const users = await dbGetAll('users');
  const user = users.find(u => u.email === email);
  if (!user) throw new Error('No account found with that email address.');
  if (user.passwordHash !== password) throw new Error('Incorrect password.');

  let displayName = user.email;
  let userInitials = '?';

  if (user.role === 'expert') {
    const expert = await dbGet('experts', user.id);
    displayName  = expert?.displayName || user.email;
    userInitials = initials(displayName);
  } else if (user.role === 'client') {
    const client = await dbGet('clients', user.id);
    displayName  = client?.companyName || user.email;
    userInitials = initials(displayName);
  } else if (user.role === 'admin') {
    displayName  = 'Admin';
    userInitials = 'AD';
  }

  const sessionUser = {
    id:       user.id,
    name:     displayName,
    role:     user.role,
    initials: userInitials,
    email:    user.email,
  };

  sessionStorage.setItem('humiint_user', JSON.stringify(sessionUser));
  if (typeof setState === 'function') setState('currentUser', sessionUser);
  // Navigate to the SPA shell with the correct dashboard hash
  const dest = ROLE_REDIRECT[user.role] || '#/expert/dashboard';
  window.location.href = 'index.html' + dest;
}

window.getCurrentUser       = getCurrentUser;
window.isAuthenticated      = isAuthenticated;
window.logout               = logout;
window.loginWithCredentials = loginWithCredentials;
