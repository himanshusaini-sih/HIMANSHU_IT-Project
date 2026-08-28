(function () {
  const page = location.pathname.split('/').pop() || 'dashboard.html';
  const links = [
    { href: 'dashboard.html', label: 'Dashboard', icon: '⌂' },
    { href: 'preview.html', label: 'Create Invoice', icon: '＋' },
    { href: 'customers.html', label: 'Customers', icon: '♙' },
    { href: 'products.html', label: 'Products', icon: '▣' },
    { href: 'settings.html', label: 'Settings', icon: '⚙' }
  ];

  const sidebar = document.querySelector('.sidebar');
  const topbar = document.querySelector('.topbar');
  if (!sidebar || !topbar) return;

  sidebar.innerHTML = `
    <button class="sidebar-close" onclick="closeSidebar()" aria-label="Close navigation">×</button>
    <a class="brand" href="dashboard.html" aria-label="Vinvoice dashboard">
      <img class="brand-logo" src="vinvoice-logo-dark.svg" alt="Vinvoice" style="display:block;width:152px;height:34px;object-fit:contain;object-position:left center">
    </a>
    <nav class="nav" aria-label="Main navigation">
      ${links.map(link => `<a href="${link.href}" class="${page === link.href ? 'active' : ''}"><span class="icon">${link.icon}</span>${link.label}</a>`).join('')}
    </nav>
    <div class="upgrade">
      <div class="rocket">🚀</div>
      <p>Unlock more features and manage your business smarter.</p>
      <button onclick="toast('Upgrade plans coming soon')">Upgrade Now</button>
    </div>
    <div class="profile"><div class="avatar">HS</div><div><strong>Himanshu Saini</strong><small>Business Owner</small></div></div>
    <a class="logout" href="login.html"><span>↪</span> Logout</a>
  `;

  topbar.innerHTML = `
    <button class="mobile-toggle" onclick="toggleSidebar()" aria-label="Open navigation">☰</button>
    <div class="greeting">Hi Himanshu 👋</div>
    <label class="search"><input id="globalSearch" type="search" placeholder="Search invoice, customer..." aria-label="Search"><span class="search-icon">⌕</span></label>
    <div class="top-actions">
      <a class="primary-btn" href="preview.html">＋ Create Invoice</a>
      <button class="top-icon" type="button" title="Notifications" aria-label="Notifications">♧<span class="badge-dot">3</span></button>
      <a class="top-icon" href="settings.html" title="Settings" aria-label="Settings">⚙</a>
      <div class="user-circle" aria-label="Himanshu Saini">HS</div>
    </div>
  `;
})();
