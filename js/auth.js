/* -------------------------------------------------
   auth.js – Session handling & role‑based UI
   ------------------------------------------------- */
const Auth = (() => {
  const SESSION_KEY = 'anasSession';

  function login(username, password) {
    const user = Store.verifyUser(username, password);
    if (user) {
      const session = {
        username: user.username,
        role: user.role,
        loginAt: Date.now()
      };
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
      return session;
    }
    return null;
  }

  function logout() {
    sessionStorage.removeItem(SESSION_KEY);
  }

  function getSession() {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  function isLoggedIn() {
    return !!getSession();
  }

  function hasPermission(action) {
    const session = getSession();
    if (!session) return false;
    const role = session.role;
    const perms = {
      admin: ['all'],
      manager: ['allExceptDelete'],
      cashier: ['billing'],
      waiter: ['order']
    };
    if (perms[role].includes('all')) return true;
    if (perms[role].includes(action)) return true;
    if (perms[role].includes('allExceptDelete') && action !== 'delete') return true;
    return false;
  }

  return {
    login,
    logout,
    getSession,
    isLoggedIn,
    hasPermission
  };
})();