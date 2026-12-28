/**
 * Simple in‑browser storage abstraction.
 * Uses localStorage for persistent demo data
 * and sessionStorage for the current session.
 */
const Store = (() => {
  const LS = window.localStorage;
  const SS = window.sessionStorage;

  // Default demo data
  const defaults = {
    users: [
      { id: 1, username: "admin", password: "admin123", role: "admin" },
      { id: 2, username: "manager", password: "manager123", role: "manager" },
      { id: 3, username: "cashier", password: "cashier123", role: "cashier" },
      { id: 4, username: "waiter", password: "waiter123", role: "waiter" }
    ],
    menu: [
      { id: 1, name: "Naan", category: "Breads", price: 20, photo: "", available: true },
      { id: 2, name: "Biryani", category: "Main Course", price: 150, photo: "", available: true },
      { id: 3, name: "Kheer", category: "Dessert", price: 80, photo: "", available: true }
    ],
    tables: Array.from({ length: 12 }, (_, i) => ({
      id: i + 1,
      status: "free" // free, occupied
    })),
    orders: [], // array of order objects
    deliveries: [], // delivery orders
    stock: [
      { id: 1, name: "Atta", qty: 1000, unit: "kg" },
      { id: 2, name: "Chawal", qty: 800, unit: "kg" },
      { id: 3, name: "Chicken", qty: 200, unit: "kg" },
      { id: 4, name: "Masalay", qty: 500, unit: "kg" }
    ],
    employees: [
      { id: 1, name: "Ali", role: "waiter", salary: 20000, advance: 0, attendance: [] },
      { id: 2, name: "Sara", role: "cook", salary: 25000, advance: 0, attendance: [] },
      { id: 3, name: "Mohsin", role: "rider", salary: 18000, advance: 0, attendance: [] }
    ],
    settings: {
      restaurantName: "Anas Restaurant Pro",
      taxRate: 18,
      deliveryCharges: 50
    }
  };

  const get = key => {
    const data = LS.getItem(key);
    return data ? JSON.parse(data) : null;
  };

  const set = (key, value) => LS.setItem(key, JSON.stringify(value));

  const init = () => {
    Object.keys(defaults).forEach(key => {
      if (!get(key)) set(key, defaults[key]);
    });
  };

  return { init, get, set, LS, SS };
})();

Store.init();