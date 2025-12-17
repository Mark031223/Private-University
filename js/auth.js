// ==================== AUTHENTICATION UTILITIES ====================

function checkAuth(requiredRole = null) {
  const authKey = getAuthKey();
  const isAuthenticated = sessionStorage.getItem(authKey) || sessionStorage.getItem('loggedIn');
  
  if (!isAuthenticated) {
    return false;
  }
  
  if (requiredRole) {
    const userRole = sessionStorage.getItem(`${authKey}_role`);
    return userRole === requiredRole;
  }
  
  return true;
}

function getAuthKey() {
  const href = window.location.pathname.toLowerCase();
  
  if (href.includes('registrar')) return 'registrarLoggedIn';
  if (href.includes('instructor')) return 'instructorLoggedIn';
  if (href.includes('student') || href.includes('lms')) return 'studentLoggedIn';
  if (href.includes('alumni-office')) return 'alumniOfficeLoggedIn';
  if (href.includes('alumni')) return 'alumniLoggedIn';
  
  return 'loggedIn';
}

function logout() {
  const authKey = getAuthKey();
  if (confirm('Are you sure you want to logout?')) {
    sessionStorage.removeItem(authKey);
    sessionStorage.removeItem(`${authKey}_role`);
    sessionStorage.removeItem(`${authKey}_name`);
    sessionStorage.removeItem(`${authKey}_email`);
    sessionStorage.clear();
    window.location.href = 'index.html';
  }
}

function requireAuth(redirectUrl = 'index.html') {
  if (!checkAuth()) {
    window.location.href = redirectUrl;
    return false;
  }
  return true;
}

function getUserInfo() {
  const authKey = getAuthKey();
  return {
    authenticated: checkAuth(),
    name: sessionStorage.getItem(`${authKey}_name`) || 'User',
    email: sessionStorage.getItem(`${authKey}_email`) || '',
    role: sessionStorage.getItem(`${authKey}_role`) || '',
    authKey: authKey
  };
}
