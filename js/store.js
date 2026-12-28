/**
 * Simple in-memory store for demo data.
 * Uses localStorage to persist between page loads.
 */
const Store = (() => {
  const PREFIX = "ars_demo_";

  const get = key => {
    const val = localStorage.getItem(PREFIX + key);
    return val ? JSON.parse(val) : null;
  };

  const set = (key, value) => {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  };

  const remove = key => {
    localStorage.removeItem(PREFIX + key);
  };

  const initDemoData = () => {
    if (!get("tables")) {
      set("tables", [
        { id: 1, name: "Table 1", status: "available" },
        { id: 2, name: "Table 2", status: "occupied" }
      ]);
    }
    if (!get("orders")) {
      set("orders", []);
    }
  };

  return {
    get,
    set,
    remove,
    initDemoData
  };
})();