// ============================================================
// Humiint Demo — Route Guard
// ============================================================

function guardRoute() {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

function guardRole(requiredRole) {
  const user = getCurrentUser();
  if (!user) { window.location.href = 'login.html'; return false; }
  if (user.role !== requiredRole) {
    window.location.hash = ROLE_REDIRECT[user.role] || '#/expert/dashboard';
    return false;
  }
  return true;
}

window.guardRoute = guardRoute;
window.guardRole  = guardRole;
