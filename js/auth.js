/**
 * Authentication utilities.
 * Stores session in sessionStorage and validates credentials
 * against demo users stored in localStorage.
 */
const Auth = (() => {
  const SESSION_KEY = "auth-session";

  const login = (username, password) => {
    const users = Store.get("users") || [];
    const user = users.find(u => u.username === username && u.password === password);
    if (!user) return false;
    Store.SS.setItem(SESSION_KEY, JSON.stringify({
      id: user.id,
      username: user.username,
      role: user.role
    }));
    return true;
  };

  const logout = () => Store.SS.removeItem(SESSION_KEY);

  const current = () => {
    const data = Store.SS.getItem(SESSION_KEY);
    return data ? JSON.parse(data) : null;
  };

  const isAuthenticated = () => !!current();

  const hasPermission = (action, resource) => {
    const user = current();
    if (!user) return false;
    // Simple role matrix
    const perms = {
      admin: { delete: true, edit: true, view: true, billing: true, order: true, kitchen: true },
      manager: { delete: false, edit: true, view: true, billing: true, order: true, kitchen: true },
      cashier: { delete: false, edit: false, view: true, billing: true, order: false, kitchen: false },
      waiter: { delete: false, edit: false, view: true, billing: false, order: true, kitchen: false }
    };
    const rolePerms = perms[user.role] || {};
    if (action === "delete") return rolePerms.delete;
    if (action === "edit") return rolePerms.edit;
    if (action === "view") return rolePerms.view;
    if (action === "billing") return rolePerms.billing;
    if (action === "order") return rolePerms.order;
    if (action === "kitchen") return rolePerms.kitchen;
    return false;
  };

  return { login, logout, current, isAuthenticated, hasPermission };
})();
