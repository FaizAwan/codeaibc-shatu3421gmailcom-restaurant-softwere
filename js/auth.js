/**
 * Simple authentication module that uses localStorage to persist demo session.
 * Passwords are stored in plain text for demo purposes; in a real app you would hash them.
 */
const Auth = (() => {
  const USER_KEY = "ars_demo_user";

  // Demo users
  const users = {
    admin: { username: "admin", password: "admin123", role: "Admin" },
    manager: { username: "manager", password: "manager123", role: "Manager" },
    cashier: { username: "cashier", password: "cashier123", role: "Cashier" },
    waiter: { username: "waiter", password: "waiter123", role: "Waiter" }
  };

  const getCurrent = () => {
    const json = localStorage.getItem(USER_KEY);
    return json ? JSON.parse(json) : null;
  };

  const isAuthenticated = () => !!getCurrent();

  const login = (username, password) => {
    const user = Object.values(users).find(
      u => u.username === username && u.password === password
    );
    if (user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem(USER_KEY);
  };

  const current = () => getCurrent();

  return {
    isAuthenticated,
    login,
    logout,
    current
  };
})();