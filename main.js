function renderNavbar() {
  const nav = $("#navbar");
  const mobileNav = $("#mobileNav");
  if (!nav) return;

  const isDark = getTheme() === 'dark';
  const themeBtn = `<button id="themeBtn" title="Toggle dark mode" class="navlink text-lg leading-none">${isDark ? '☀️' : '🌙'}</button>`;

  const links = isLoggedIn()
    ? [["Home","#home"],["Chat","#chat"],["Resources","#resources"],["Lost & Found","#lostandfound"],["Profile","#profile"]]
    : [];

  const authLinks = isLoggedIn()
    ? `<button id="logoutBtn" class="navlink text-red-500 text-sm">Logout</button>`
    : `<a href="#login" class="navlink text-sm">Login</a><a href="#register" class="navlink text-sm">Register</a>`;

  const linkHtml = links.map(l => `<a href="${l[1]}" class="navlink text-sm">${l[0]}</a>`).join("");

  nav.innerHTML = linkHtml + authLinks + themeBtn;
  if (mobileNav) mobileNav.innerHTML = linkHtml + authLinks + themeBtn;

  document.querySelectorAll("#logoutBtn").forEach(btn => btn.addEventListener("click", logout));
  document.querySelectorAll("#themeBtn").forEach(btn => btn.addEventListener("click", () => { toggleTheme(); renderNavbar(); }));

  const currentHash = location.hash || "#home";
  document.querySelectorAll(".navlink[href]").forEach(link => {
    link.getAttribute("href") === currentHash
      ? link.classList.add("active")
      : link.classList.remove("active");
  });
}

function setupMobileMenu() {
  const menuBtn = $("#menuBtn");
  const mobileNav = $("#mobileNav");
  if (menuBtn && mobileNav) {
    menuBtn.onclick = () => mobileNav.classList.toggle("hidden");
  }
}

function router() {
  renderNavbar();

  // Cleanup chat listeners safely
  try { if (typeof cleanupChat === 'function') cleanupChat(); } catch(e) {}

  const mobileNav = $("#mobileNav");
  if (mobileNav) mobileNav.classList.add("hidden");

  const hash = location.hash.replace("#", "").trim();

  // Pages that don't need login
  if (hash === "login")    { renderLogin();    return; }
  if (hash === "register") { renderRegister(); return; }

  // All other pages need login
  if (!isLoggedIn()) { renderLogin(); return; }

  if (hash === "chat")         renderChat();
  else if (hash === "profile") renderProfile();
  else if (hash === "resources") renderResources();
  else if (hash === "lostandfound") renderLostFound();
  else renderHome(); // default: home
}

window.addEventListener("hashchange", router);

window.addEventListener("DOMContentLoaded", () => {
  initializeFirebase();
  applyTheme();
  setupAuthListener();
  setupMobileMenu();
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  router();
});
