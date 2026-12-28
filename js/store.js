/* -------------------------------------------------
   store.js – Simple localStorage wrapper & demo data
   ------------------------------------------------- */
const Store = (() => {
  const KEY = 'anasRestaurantPro';

  // Default demo data (clearly labelled)
  const demoData = {
    users: [
      { role: 'admin', username: 'admin', passwordHash: btoa('admin123') },
      { role: 'manager', username: 'manager', passwordHash: btoa('manager123') },
      { role: 'cashier', username: 'cashier', passwordHash: btoa('cashier123') },
      { role: 'waiter', username: 'waiter', passwordHash: btoa('waiter123') }
    ],
    settings: {
      restaurantName: 'Anas Restaurant Pro',
      taxRate: 0.13,
      deliveryCharge: 30,
      currency: 'PKR'
    },
    menu: [
      { id: 1, name: 'Chicken Biryani', category: 'Main', price: 550, photo: '', available: true },
      { id: 2, name: 'Seekh Kabab', category: 'Starter', price: 300, photo: '', available: true },
      { id: 3, name: 'Gulab Jamun', category: 'Dessert', price: 150, photo: '', available: true }
    ],
    tables: Array.from({ length: 12 }, (_, i) => ({
      id: i + 1,
      name: `Table ${i + 1}`,
      status: 'free' // free | occupied
    })),
    orders: [],        // each order: {id, tableId, items[], total, status, createdAt}
    deliveries: [],   // each delivery: {id, customer, address, rider, status}
    customers: [],    // each customer: {id, name, mobile, credit}
    stock: [],        // each material: {id, name, qty, unit, lowAlert}
    employees: [],    // each employee: {id, name, role, salary, attendance, advances}
    reports: []       // generated reports cache
  };

  // Initialise storage if empty
  function init() {
    if (!localStorage.getItem(KEY)) {
      localStorage.setItem(KEY, JSON.stringify(demoData));
    }
  }

  function getData() {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : {};
  }

  function setData(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
  }

  // Public API
  return {
    init,
    get: getData,
    set: setData,
    // Helper to fetch specific collections
    getCollection: (name) => {
      const data = getData();
      return data[name] || [];
    },
    setCollection: (name, collection) => {
      const data = getData();
      data[name] = collection;
      setData(data);
    },
    // Simple password verification (hash via btoa for demo only)
    verifyUser: (username, password) => {
      const users = Store.getCollection('users');
      const user = users.find(u => u.username === username);
      if (!user) return null;
      return user.passwordHash === btoa(password) ? user : null;
    },
    // Update user password (used in Settings)
    updatePassword: (username, newPassword) => {
      const users = Store.getCollection('users');
      const idx = users.findIndex(u => u.username === username);
      if (idx >= 0) {
        users[idx].passwordHash = btoa(newPassword);
        Store.setCollection('users', users);
        return true;
      }
      return false;
    },
    // Backup & restore (JSON string)
    backup: () => JSON.stringify(Store.get()),
    restore: (json) => {
      try {
        const obj = JSON.parse(json);
        Store.set(obj);
        return true;
      } catch (e) {
        return false;
      }
    }
  };
})();

Store.init();