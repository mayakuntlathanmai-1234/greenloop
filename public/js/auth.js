function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'index.html';
}

function getAuthToken() {
  return localStorage.getItem('token');
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem('user'));
}

function isAuthenticated() {
  return !!getAuthToken();
}

function redirectIfNotAuth() {
  if (!isAuthenticated()) {
    window.location.href = 'login.html';
  }
}
