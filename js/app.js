/* -------------------------------------------------
   app.js – Core UI flow (login → app shell)
   ------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  const loginScreen = document.getElementById('login-screen');
  const appShell = document.getElementById('app');
  const loginForm = document.getElementById('login-form');
  const loginErr = document.getElementById('login-err');
  const userChip = document.getElementById('user-chip');
  const logoutBtn = document.getElementById('logout-btn');
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('backdrop');
  const menuBtn = document.getElementById('menu-btn');
  const navList = document.getElementById('nav-list');
  const pageContainer = document.getElementById('page');

  // Navigation definition (order matters)
  const routes = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', page: 'dashboard' },
    { id: 'tables', label: 'Tables', icon: '🪑', page: 'tables' },
    { id: 'pos', label: 'POS', icon: '💰', page: 'pos' },
    { id: 'kitchen', label: 'Kitchen Board', icon: '👨‍🍳', page: 'kitchen' },
    { id: 'menu', label: 'Menu Management', icon: '📋', page: 'menu' },
    { id: 'delivery', label: 'Home Delivery', icon: '🚚', page: 'delivery' },
    { id: 'customers', label: 'Customers', icon: '👥', page: 'customers' },
    { id: 'stock', label: 'Stock', icon: '📦', page: 'stock' },
    { id: 'employees', label: 'Employees', icon: '🧑‍💼', page: 'employees' },
    { id: 'reports', label: 'Reports', icon: '📈', page: 'reports' },
    { id: 'settings', label: 'Settings', icon: '⚙️', page: 'settings' }
  ];

  function renderNav() {
    navList.innerHTML = '';
    routes.forEach(r => {
      const li = document.createElement('li');
      li.innerHTML = `<button class="nav-btn" data-page="${r.page}" aria-label="${r.label}">
                        <span class="nav-icon">${r.icon}</span>
                        <span class="nav-label">${r.label}</span>
                      </button>`;
      navList.appendChild(li);
    });
  }

  function loadPage(pageName) {
    pageContainer.innerHTML = ''; // clear previous
    const script = document.createElement('script');
    script.type = 'module';
    script.src = `js/pages/${pageName}.js`;
    script.onload = () => {
      // each page script registers itself via `Page.render(pageContainer)`
    };
    document.body.appendChild(script);
  }

  function showApp(session) {
    loginScreen.hidden = true;
    appShell.hidden = false;
    userChip.textContent = `${session.username} (${session.role})`;
    renderNav();
    // default page
    loadPage('dashboard');
  }

  function hideApp() {
    loginScreen.hidden = false;
    appShell.hidden = true;
    loginForm.reset();
    loginErr.hidden = true;
  }

  // ---------- Event listeners ----------
  loginForm.addEventListener('submit', e => {
    e.preventDefault();
    const username = loginForm.username.value.trim();
    const password = loginForm.password.value;
    const session = Auth.login(username, password);
    if (session) {
      loginErr.hidden = true;
      showApp(session);
    } else {
      loginErr.hidden = false;
    }
  });

  logoutBtn.addEventListener('click', () => {
    Auth.logout();
    hideApp();
  });

  menuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    backdrop.toggleAttribute('hidden');
  });
  backdrop.addEventListener('click', () => {
    sidebar.classList.remove('open');
    backdrop.setAttribute('hidden', '');
  });

  navList.addEventListener('click', e => {
    const btn = e.target.closest('button[data-page]');
    if (!btn) return;
    const page = btn.getAttribute('data-page');
    loadPage(page);
    sidebar.classList.remove('open');
    backdrop.setAttribute('hidden', '');
  });

  // ---------- Init ----------
  if (Auth.isLoggedIn()) {
    showApp(Auth.getSession());
  } else {
    hideApp();
  }
});