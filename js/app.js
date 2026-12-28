/**
 * Core application logic.
 * Handles routing, UI rendering, and page loading.
 */
document.addEventListener("DOMContentLoaded", () => {
  const loginScreen = document.getElementById("login-screen");
  const appShell = document.getElementById("app");
  const loginForm = document.getElementById("login-form");
  const loginErr = document.getElementById("login-err");
  const logoutBtn = document.getElementById("logout-btn");
  const userChip = document.getElementById("user-chip");
  const navList = document.getElementById("nav-list");
  const pageContainer = document.getElementById("page");

  // Navigation items
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "dashboard" },
    { id: "tables", label: "Tables", icon: "table_chart" },
    { id: "pos", label: "Order / POS", icon: "receipt_long" },
    { id: "kitchen", label: "Kitchen Board", icon: "kitchen" },
    { id: "menu", label: "Menu Management", icon: "menu_book" },
    { id: "delivery", label: "Home Delivery", icon: "delivery_dining" },
    { id: "customers", label: "Customers", icon: "people" },
    { id: "stock", label: "Stock", icon: "inventory_2" },
    { id: "employees", label: "Employees", icon: "assignment_ind" },
    { id: "reports", label: "Reports", icon: "bar_chart" },
    { id: "settings", label: "Settings", icon: "settings" }
  ];

  const renderNav = () => {
    navList.innerHTML = "";
    navItems.forEach(item => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = "#" + item.id;
      a.textContent = item.label;
      a.dataset.id = item.id;
      a.addEventListener("click", (e) => {
        e.preventDefault();
        loadPage(item.id);
      });
      li.appendChild(a);
      navList.appendChild(li);
    });
  };

  const loadPage = (pageId) => {
    if (!Auth.isAuthenticated()) return;
    pageContainer.innerHTML = "";
    const script = document.createElement("script");
    script.src = `js/pages/${pageId}.js`;
    script.onload = () => {
      if (typeof window[pageId] === "function") {
        window[pageId]();
      }
    };
    document.body.appendChild(script);
  };

  const updateUserChip = () => {
    const user = Auth.current();
    if (!user) { userChip.textContent = ""; return; }
    userChip.textContent = `${user.username} (${user.role})`;
  };

  // Login flow
  loginForm.addEventListener("submit", e => {
    e.preventDefault();
    const username = loginForm.username.value.trim();
    const password = loginForm.password.value.trim();
    if (Auth.login(username, password)) {
      loginScreen.hidden = true;
      appShell.hidden = false;
      updateUserChip();
      renderNav();
      loadPage("dashboard");
    } else {
      loginErr.hidden = false;
    }
  });

  // Logout
  logoutBtn.addEventListener("click", () => {
    Auth.logout();
    appShell.hidden = true;
    loginScreen.hidden = false;
    pageContainer.innerHTML = "";
  });

  // Initial state
  if (Auth.isAuthenticated()) {
    loginScreen.hidden = true;
    appShell.hidden = false;
    updateUserChip();
    renderNav();
    loadPage("dashboard");
  } else {
    loginScreen.hidden = false;
    appShell.hidden = true;
  }
});