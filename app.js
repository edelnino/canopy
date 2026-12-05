/* ============================================
   CANOPY MEMBRANE - APP.JS
   Interactive Portfolio + Full Functionality
   ============================================ */

'use strict';

// ─── DEFAULT PORTFOLIO DATA ───────────────────────────────────────────────────
const DEFAULT_PORTFOLIO = [
  {
    id: 1, title: 'Kanopi Awning Merah Gedung Klasik',
    category: 'komersial', location: 'Jakarta', year: 2023,
    area: '350 m²', desc: 'Pemasangan kanopi awning merah maroon pada fasad gedung komersial bergaya klasik, memberikan perlindungan dari panas dan hujan.',
    image: 'assets/proyek/IMG20221112080850_Original.jpeg', visible: true, featured: true,
    tags: ['Awning', 'Komersial', 'Fasad']
  },
  {
    id: 2, title: 'Canopy Membrane Puncak Raya Hotel',
    category: 'hospitality', location: 'Puncak, Bogor', year: 2023,
    area: '420 m²', desc: 'Struktur kanopi membran lengkung putih di area balkon dan lobi Puncak Raya Hotel dengan rangka baja kokoh dan desain elegan.',
    image: 'assets/proyek/IMG20230223144321_Original.jpeg', visible: true, featured: true,
    tags: ['Hotel', 'Membran Putih', 'Hospitality']
  },
  {
    id: 3, title: 'Shade Sail Kolam Renang',
    category: 'olahraga', location: 'Jabodetabek', year: 2023,
    area: '280 m²', desc: 'Pemasangan shade sail / kanopi membran di atas area kolam renang untuk mengurangi paparan sinar UV secara optimal.',
    image: 'assets/proyek/20190826_120817_Original.jpeg', visible: true, featured: true,
    tags: ['Kolam Renang', 'Shade Sail', 'UV Protection']
  },
  {
    id: 4, title: 'Kanopi Membran Restoran & Balkon',
    category: 'hospitality', location: 'Jakarta', year: 2024,
    area: '310 m²', desc: 'Kanopi membran putih bersih untuk area makan outdoor dan selasar restoran, nyaman digunakan di segala cuaca.',
    image: 'assets/proyek/20190826_164815_Original.jpeg', visible: true, featured: false,
    tags: ['Restoran', 'Outdoor', 'Membran']
  },
  {
    id: 5, title: 'Shelter Membran Taman Kota & Plaza',
    category: 'komersial', location: 'Jakarta Pusat', year: 2023,
    area: '180 m²', desc: 'Kanopi membran tarik (tensile membrane) untuk area duduk dan taman publik kota dengan desain modern ikonik.',
    image: 'assets/proyek/DSC01959_Original.jpeg', visible: true, featured: false,
    tags: ['Taman Kota', 'Tensile', 'Publik']
  },
  {
    id: 6, title: 'Atap Membran Lengkung Gedung',
    category: 'komersial', location: 'Tangerang', year: 2024,
    area: '450 m²', desc: 'Konstruksi atap membran lengkung pada bangunan komersial bertingkat dengan struktur rangka pipa baja presisi.',
    image: 'assets/proyek/IMG20230223144334_Original.jpeg', visible: true, featured: false,
    tags: ['Komersial', 'Bentang Lebar', 'Baja']
  },
  {
    id: 7, title: 'Kanopi Membran Lapangan Olahraga',
    category: 'olahraga', location: 'Bekasi', year: 2023,
    area: '520 m²', desc: 'Atap membran multi-peak untuk area lapangan olahraga outdoor, tahan angin kencang dan cuaca ekstrem.',
    image: 'assets/proyek/C360_2014-01-15-18-06-57-875_Original.jpeg', visible: true, featured: false,
    tags: ['Olahraga', 'Lapangan', 'Multi-Peak']
  },
  {
    id: 8, title: 'Kanopi Teras & Cafe Awning',
    category: 'residensial', location: 'Jakarta Selatan', year: 2024,
    area: '140 m²', desc: 'Pemasangan kanopi awning rangka besi untuk area teras dan kafe agar tetap teduh dan estetis.',
    image: 'assets/proyek/IMG20221112080906_Original.jpeg', visible: true, featured: false,
    tags: ['Teras', 'Awning', 'Kafe']
  },
  {
    id: 9, title: 'Gazebo Membran Area Publik',
    category: 'komersial', location: 'Jakarta', year: 2023,
    area: '160 m²', desc: 'Struktur gazebo membran 4 titik tarik untuk area pejalan kaki dan ruang terbuka hijau.',
    image: 'assets/proyek/C360_2014-01-30-17-33-21-224_Original.jpeg', visible: true, featured: false,
    tags: ['Gazebo', 'Publik', 'Tensile']
  }
];

// ─── STATE ────────────────────────────────────────────────────────────────────
let state = {
  portfolio: [],
  settings: { columns: 3, itemsPerPage: 6 },
  filter: 'all',
  shownCount: 0,
  editingId: null,
  currentTags: [],
  currentImageData: null,
  lightboxIndex: 0,
  filteredItems: [],
  testimonialIndex: 0
};

// ─── SUPABASE CONFIGURATION ──────────────────────────────────────────────────
// Ganti dengan URL dan Anon Key dari Project Settings -> API di Supabase Anda
const SUPABASE_URL = 'https://jchpgqghenxqjnxmfast.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_sm-9Z6IoyG2qCC6K9GwKbA_rACRc7DR';
const supabaseClient = (typeof window !== 'undefined' && window.supabase && SUPABASE_URL !== 'YOUR_SUPABASE_URL')
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

// Load from Supabase (if configured), or localStorage / default
async function loadData() {
  if (supabaseClient) {
    try {
      const { data, error } = await supabaseClient
        .from('portfolio')
        .select('*')
        .order('sort_order', { ascending: true });
      if (!error && data && data.length > 0) {
        state.portfolio = data.map(row => ({
          id: row.id,
          title: row.title,
          category: row.category,
          location: row.location || '',
          year: row.year || '',
          area: row.area || '',
          desc: row.description || '',
          image: row.image || 'assets/portfolio_1.png',
          featured: !!row.featured,
          visible: row.visible !== false,
          tags: Array.isArray(row.tags) ? row.tags : []
        }));
        return;
      }
    } catch (err) {
      console.warn('Supabase load fallback:', err);
    }
  }
  try {
    const saved = localStorage.getItem('cm_portfolio');
    const savedSettings = localStorage.getItem('cm_settings');
    state.portfolio = saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO));
    if (savedSettings) state.settings = { ...state.settings, ...JSON.parse(savedSettings) };
  } catch { state.portfolio = JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO)); }
}

async function saveData() {
  localStorage.setItem('cm_portfolio', JSON.stringify(state.portfolio));
  localStorage.setItem('cm_settings', JSON.stringify(state.settings));

  if (!supabaseClient) return;
  try {
    const { data: { session } } = await supabaseClient.auth.getSession();
    if (!session) return;

    const rows = state.portfolio.map((item, idx) => ({
      id: item.id,
      title: item.title,
      category: item.category,
      location: item.location || '',
      year: item.year || '',
      area: item.area || '',
      description: item.desc || '',
      image: item.image || 'assets/portfolio_1.png',
      featured: !!item.featured,
      visible: item.visible !== false,
      tags: Array.isArray(item.tags) ? item.tags : [],
      sort_order: idx
    }));

    const { data: existing } = await supabaseClient.from('portfolio').select('id');
    const currentIds = new Set(rows.map(r => r.id));
    const toDelete = (existing || []).map(r => r.id).filter(id => !currentIds.has(id));
    if (toDelete.length > 0) {
      await supabaseClient.from('portfolio').delete().in('id', toDelete);
    }
    if (rows.length > 0) {
      const { error } = await supabaseClient.from('portfolio').upsert(rows, { onConflict: 'id' });
      if (error) console.error('Supabase save error:', error);
    }
  } catch (err) {
    console.error('Supabase sync failed:', err);
  }
}

// ─── PHOTO SIMILARITY DETECTOR (Perceptual Average Hash) ─────────────────────
function computeImageHash(src) {
  return new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const size = 8;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, size, size);
        const data = ctx.getImageData(0, 0, size, size).data;
        const grays = [];
        let sum = 0;
        for (let i = 0; i < data.length; i += 4) {
          const g = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
          grays.push(g);
          sum += g;
        }
        const avg = sum / grays.length;
        resolve(grays.map(g => (g >= avg ? '1' : '0')).join(''));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function hashSimilarity(h1, h2) {
  if (!h1 || !h2 || h1.length !== h2.length) return 0;
  let same = 0;
  for (let i = 0; i < h1.length; i++) {
    if (h1[i] === h2[i]) same++;
  }
  return Math.round((same / h1.length) * 100);
}

async function scanAndGroupPortfolioPhotos() {
  const report = document.getElementById('similarity-report');
  if (!report) return;
  report.style.display = 'block';
  report.innerHTML = '⏳ Memindai kemiripan foto proyek...';

  const items = state.portfolio;
  const hashes = await Promise.all(items.map(it => computeImageHash(it.image)));
  const groups = [];
  const visited = new Set();

  for (let i = 0; i < items.length; i++) {
    if (visited.has(i) || !hashes[i]) continue;
    const group = [{ item: items[i], sim: 100 }];
    for (let j = i + 1; j < items.length; j++) {
      if (visited.has(j) || !hashes[j]) continue;
      const sim = hashSimilarity(hashes[i], hashes[j]);
      if (sim >= 78) {
        group.push({ item: items[j], sim });
        visited.add(j);
      }
    }
    if (group.length > 1) {
      visited.add(i);
      groups.push(group);
    }
  }

  if (groups.length === 0) {
    report.innerHTML = '✅ <strong>Semua foto unik!</strong> Tidak ditemukan foto yang sama/duplikat antar proyek.';
    return;
  }

  report.innerHTML = `<strong>🔍 Ditemukan ${groups.length} kelompok foto mirip/sama:</strong>` +
    groups.map((g, idx) => `
      <div style="margin-top:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.1);">
        <div><strong>Kelompok ${idx + 1}:</strong></div>
        ${g.map(x => `<div style="margin-left:10px;">• ${escapeHtml(x.item.title)} <span style="color:var(--accent-orange);">(${x.sim}% mirip)</span></div>`).join('')}
      </div>
    `).join('');
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function categoryLabel(cat) {
  return { komersial: 'Komersial', residensial: 'Residensial', olahraga: 'Olahraga', hospitality: 'Hospitality' }[cat] || cat;
}

function toast(msg, type = 'success') {
  const c = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  c.appendChild(el);
  setTimeout(() => {
    el.classList.add('hiding');
    setTimeout(() => el.remove(), 300);
  }, 2800);
}

function generateId() { return Date.now() + Math.floor(Math.random() * 1000); }

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

// ─── HERO STATS COUNTER ───────────────────────────────────────────────────────
function initCounters() {
  const nums = document.querySelectorAll('.stat-num[data-target]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.target;
      const duration = 1800;
      const start = performance.now();
      function step(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(ease * target);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target;
      }
      requestAnimationFrame(step);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });
  nums.forEach(n => observer.observe(n));
}

// ─── SCROLL REVEAL ────────────────────────────────────────────────────────────
function initReveal() {
  const revealEls = document.querySelectorAll(
    '.feature-card, .service-card, .about-feat, .process-step, .testimonial-card, .section-header'
  );
  revealEls.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => observer.observe(el));
}

// ─── PORTFOLIO ────────────────────────────────────────────────────────────────
function getVisible() {
  return state.portfolio.filter(p => {
    if (!p.visible) return false;
    if (state.filter === 'all') return true;
    return p.category === state.filter;
  });
}

function renderPortfolio() {
  const grid = document.getElementById('portfolio-grid');
  const loadMore = document.getElementById('btn-load-more');
  grid.style.gridTemplateColumns = `repeat(${state.settings.columns}, 1fr)`;

  state.filteredItems = getVisible();
  const perPage = state.settings.itemsPerPage || state.filteredItems.length;
  state.shownCount = Math.min(perPage, state.filteredItems.length);

  grid.innerHTML = '';
  state.filteredItems.forEach((item, idx) => {
    const card = createPortfolioCard(item, idx);
    card.classList.toggle('hidden', idx >= state.shownCount);
    grid.appendChild(card);
  });

  loadMore.style.display = state.shownCount < state.filteredItems.length ? 'inline-flex' : 'none';
}

const OWNER_KEY = 'canopy2026';

function isOwnerMode() {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path.endsWith('/admin')) {
    sessionStorage.setItem('cm_owner', '1');
    return true;
  }
  const params = new URLSearchParams(window.location.search);
  if (params.get('admin') === OWNER_KEY) {
    sessionStorage.setItem('cm_owner', '1');
    return true;
  }
  return sessionStorage.getItem('cm_owner') === '1';
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeImageUrl(url) {
  if (!url || typeof url !== 'string') return 'assets/portfolio_1.png';
  const trimmed = url.trim();
  if (trimmed.startsWith('assets/') || trimmed.startsWith('data:image/') || trimmed.startsWith('https://')) {
    return escapeHtml(trimmed);
  }
  return 'assets/portfolio_1.png';
}

function createPortfolioCard(item, idx) {
  const div = document.createElement('div');
  div.className = 'portfolio-card';
  div.dataset.id = item.id;
  div.dataset.idx = idx;

  const safeTitle = escapeHtml(item.title);
  const safeImage = sanitizeImageUrl(item.image);
  const safeId = escapeHtml(item.id);
  const safeLoc = escapeHtml(item.location);
  const safeYear = escapeHtml(item.year);
  const safeArea = escapeHtml(item.area);

  div.innerHTML = `
    <div class="portfolio-img-wrap">
      <img src="${safeImage}" alt="${safeTitle}" loading="lazy" onerror="this.src='assets/portfolio_1.png'">
      <div class="portfolio-cat-badge">${escapeHtml(categoryLabel(item.category))}</div>
      ${item.featured ? '<div class="portfolio-featured-badge">⭐ Unggulan</div>' : ''}
      <div class="portfolio-overlay">
        <div class="portfolio-overlay-actions">
          <button class="portfolio-action-btn view-btn" data-id="${safeId}">🔍 Lihat</button>
          ${isOwnerMode() ? `<button class="portfolio-action-btn edit btn-edit-item" data-id="${safeId}">✏ Edit</button>` : ''}
        </div>
      </div>
    </div>
    <div class="portfolio-info">
      <h3>${safeTitle}</h3>
      <div class="portfolio-meta">
        ${item.location ? `<span class="portfolio-meta-item">📍 ${safeLoc}</span>` : ''}
        ${item.year ? `<span class="portfolio-meta-item">📅 ${safeYear}</span>` : ''}
        ${item.area ? `<span class="portfolio-meta-item">📐 ${safeArea}</span>` : ''}
      </div>
    </div>
  `;

  // view lightbox
  div.querySelector('.view-btn').addEventListener('click', e => {
    e.stopPropagation();
    openLightbox(idx);
  });

  // edit
  const editBtn = div.querySelector('.btn-edit-item');
  if (editBtn) {
    editBtn.addEventListener('click', e => {
      e.stopPropagation();
      openEditModal(item.id);
    });
  }

  // click card = lightbox
  div.addEventListener('click', () => openLightbox(idx));

  return div;
}

function initFilterTabs() {
  document.getElementById('filter-tabs').addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.filter = btn.dataset.filter;
    renderPortfolio();
  });
}

function initLoadMore() {
  document.getElementById('btn-load-more').addEventListener('click', () => {
    const perPage = state.settings.itemsPerPage || 6;
    state.shownCount = Math.min(state.shownCount + perPage, state.filteredItems.length);
    const cards = document.querySelectorAll('#portfolio-grid .portfolio-card');
    cards.forEach((c, i) => c.classList.toggle('hidden', i >= state.shownCount));
    if (state.shownCount >= state.filteredItems.length) {
      document.getElementById('btn-load-more').style.display = 'none';
    }
  });
}

// ─── LIGHTBOX ─────────────────────────────────────────────────────────────────
function openLightbox(idx) {
  state.lightboxIndex = idx;
  updateLightbox();
  const lb = document.getElementById('lightbox');
  if (lb) {
    lb.style.display = 'flex';
    lb.classList.add('open');
  }
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (lb) {
    lb.classList.remove('open');
    lb.style.display = '';
  }
  document.body.style.overflow = '';
}

function updateLightbox() {
  const item = state.filteredItems[state.lightboxIndex];
  if (!item) return;
  document.getElementById('lightbox-img').src = item.image;
  document.getElementById('lightbox-title').textContent = item.title;
  document.getElementById('lightbox-meta').textContent =
    [item.location ? `📍 ${item.location}` : '', item.year ? `📅 ${item.year}` : '', item.area ? `📐 ${item.area}` : ''].filter(Boolean).join('  ·  ');

  const catEl = document.getElementById('lightbox-category');
  if (catEl) catEl.textContent = categoryLabel(item.category);

  const descEl = document.getElementById('lightbox-desc');
  if (descEl) descEl.textContent = item.desc || 'Pemasangan kanopi membran berkualitas tinggi dengan struktur rangka baja kokoh dan desain presisi.';

  const tagsEl = document.getElementById('lightbox-tags');
  if (tagsEl) {
    tagsEl.innerHTML = (item.tags || []).map(t =>
      `<span style="padding:4px 10px;border-radius:999px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.14);font-size:0.75rem;color:#fff;">${escapeHtml(t)}</span>`
    ).join('');
  }

  const waEl = document.getElementById('lightbox-wa');
  if (waEl) {
    const msg = encodeURIComponent(`Hallo Admin, saya tertarik dengan proyek "${item.title}" (${item.area || ''}). Mohon info spesifikasinya!`);
    waEl.href = `https://wa.me/6281280497710?text=${msg}`;
  }
}

function initLightbox() {
  document.getElementById('lightbox-overlay').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);

  document.getElementById('lightbox-prev').addEventListener('click', () => {
    state.lightboxIndex = (state.lightboxIndex - 1 + state.filteredItems.length) % state.filteredItems.length;
    updateLightbox();
  });
  document.getElementById('lightbox-next').addEventListener('click', () => {
    state.lightboxIndex = (state.lightboxIndex + 1) % state.filteredItems.length;
    updateLightbox();
  });

  document.addEventListener('keydown', e => {
    const lb = document.getElementById('lightbox');
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') document.getElementById('lightbox-prev').click();
    if (e.key === 'ArrowRight') document.getElementById('lightbox-next').click();
  });
}

// ─── MODAL ────────────────────────────────────────────────────────────────────
async function updateOwnerAuthUI() {
  const loginBox = document.getElementById('owner-login-box');
  const adminContent = document.getElementById('owner-admin-content');
  const logoutBtn = document.getElementById('btn-owner-logout');
  if (!loginBox || !adminContent) return;

  if (!supabaseClient) {
    loginBox.style.display = 'none';
    adminContent.style.display = 'block';
    if (logoutBtn) logoutBtn.style.display = 'none';
    return;
  }

  const { data: { session } } = await supabaseClient.auth.getSession();
  if (session) {
    loginBox.style.display = 'none';
    adminContent.style.display = 'block';
    if (logoutBtn) logoutBtn.style.display = 'inline-flex';
  } else {
    loginBox.style.display = 'block';
    adminContent.style.display = 'none';
    if (logoutBtn) logoutBtn.style.display = 'none';
  }
}

function initOwnerAuth() {
  const loginBtn = document.getElementById('btn-owner-login');
  const logoutBtn = document.getElementById('btn-owner-logout');

  if (loginBtn) {
    loginBtn.addEventListener('click', async () => {
      if (!supabaseClient) return;
      const email = document.getElementById('owner-email').value.trim();
      const password = document.getElementById('owner-password').value;
      if (!email || !password) { toast('Email dan password wajib diisi', 'error'); return; }
      loginBtn.disabled = true;
      loginBtn.textContent = 'Memeriksa...';
      const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
      loginBtn.disabled = false;
      loginBtn.textContent = 'Masuk';
      if (error) {
        toast('Login gagal: ' + error.message, 'error');
      } else {
        toast('Login berhasil!', 'success');
        await updateOwnerAuthUI();
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      if (!supabaseClient) return;
      await supabaseClient.auth.signOut();
      toast('Anda telah keluar', 'success');
      await updateOwnerAuthUI();
    });
  }
}

function openModal() {
  updateOwnerAuthUI();
  document.getElementById('edit-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
  renderModalList();
  activateTab('list');
}

function closeModal() {
  document.getElementById('edit-modal').classList.remove('open');
  document.body.style.overflow = '';
  resetForm();
}

function activateTab(name) {
  document.querySelectorAll('.modal-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
  document.querySelectorAll('.modal-tab-content').forEach(c => {
    c.classList.toggle('active', c.id === `tab-content-${name}`);
  });
  if (name === 'list') renderModalList();
}

function initModal() {
  const btnEditPortfolio = document.getElementById('btn-edit-portfolio');
  if (btnEditPortfolio) {
    if (isOwnerMode()) {
      btnEditPortfolio.style.display = 'inline-flex';
      btnEditPortfolio.addEventListener('click', openModal);
    } else {
      btnEditPortfolio.remove();
    }
  }
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('edit-modal').addEventListener('click', e => {
    if (e.target === document.getElementById('edit-modal')) closeModal();
  });

  document.querySelectorAll('.modal-tab').forEach(tab => {
    tab.addEventListener('click', () => activateTab(tab.dataset.tab));
  });

  document.getElementById('btn-cancel-form').addEventListener('click', () => {
    resetForm();
    activateTab('list');
  });
}

// --- Render list ---
function renderModalList() {
  const list = document.getElementById('portfolio-list');
  if (!state.portfolio.length) {
    list.innerHTML = '<p style="text-align:center;color:var(--text-muted);padding:40px">Belum ada item portofolio. Tambah yang pertama!</p>';
    return;
  }
  list.innerHTML = state.portfolio.map(item => `
    <div class="list-item" data-id="${escapeHtml(item.id)}">
      <img class="list-item-img" src="${sanitizeImageUrl(item.image)}" alt="${escapeHtml(item.title)}" onerror="this.src='assets/portfolio_1.png'">
      <div class="list-item-info">
        <div class="list-item-title">${escapeHtml(item.title)}</div>
        <div class="list-item-meta">
          <span class="cat-chip">${escapeHtml(categoryLabel(item.category))}</span>
          ${item.location ? `<span>📍 ${escapeHtml(item.location)}</span>` : ''}
          ${item.year ? `<span>📅 ${escapeHtml(item.year)}</span>` : ''}
          ${!item.visible ? '<span style="color:#ef4444">Tersembunyi</span>' : ''}
          ${item.featured ? '<span style="color:#FFD700">⭐ Unggulan</span>' : ''}
        </div>
      </div>
      <div class="list-item-actions">
        <button class="list-action-btn move-up-btn" title="Pindah Atas" data-id="${item.id}">
          <svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z"/></svg>
        </button>
        <button class="list-action-btn move-down-btn" title="Pindah Bawah" data-id="${item.id}">
          <svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/></svg>
        </button>
        <button class="list-action-btn edit-list-btn" title="Edit" data-id="${item.id}">
          <svg viewBox="0 0 20 20" fill="currentColor"><path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"/></svg>
        </button>
        <button class="list-action-btn toggle-vis-btn" title="${item.visible ? 'Sembunyikan' : 'Tampilkan'}" data-id="${item.id}">
          ${item.visible
            ? '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/><path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"/></svg>'
            : '<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z"/><path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.064 7 9.542 7 .847 0 1.669-.105 2.454-.303z"/></svg>'
          }
        </button>
        <button class="list-action-btn danger delete-btn" title="Hapus" data-id="${item.id}">
          <svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"/></svg>
        </button>
      </div>
    </div>
  `).join('');

  // Events
  list.querySelectorAll('.edit-list-btn').forEach(btn => {
    btn.addEventListener('click', () => openEditModal(+btn.dataset.id));
  });
  list.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', () => deleteItem(+btn.dataset.id));
  });
  list.querySelectorAll('.toggle-vis-btn').forEach(btn => {
    btn.addEventListener('click', () => toggleVisibility(+btn.dataset.id));
  });
  list.querySelectorAll('.move-up-btn').forEach(btn => {
    btn.addEventListener('click', () => moveItem(+btn.dataset.id, -1));
  });
  list.querySelectorAll('.move-down-btn').forEach(btn => {
    btn.addEventListener('click', () => moveItem(+btn.dataset.id, 1));
  });
}

function deleteItem(id) {
  if (!confirm('Hapus item ini dari portofolio?')) return;
  state.portfolio = state.portfolio.filter(p => p.id !== id);
  saveData();
  renderModalList();
  renderPortfolio();
  toast('Item dihapus', 'success');
}

function toggleVisibility(id) {
  const item = state.portfolio.find(p => p.id === id);
  if (!item) return;
  item.visible = !item.visible;
  saveData();
  renderModalList();
  renderPortfolio();
  toast(item.visible ? 'Item ditampilkan' : 'Item disembunyikan');
}

function moveItem(id, dir) {
  const idx = state.portfolio.findIndex(p => p.id === id);
  if (idx < 0) return;
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= state.portfolio.length) return;
  [state.portfolio[idx], state.portfolio[newIdx]] = [state.portfolio[newIdx], state.portfolio[idx]];
  saveData();
  renderModalList();
  renderPortfolio();
}

// ─── EDIT FORM ────────────────────────────────────────────────────────────────
function openEditModal(id) {
  const item = state.portfolio.find(p => p.id === id);
  if (item) {
    state.editingId = id;
    fillForm(item);
  } else {
    state.editingId = null;
    resetForm();
  }
  openModal();
  activateTab('add');
}

function fillForm(item) {
  document.getElementById('form-id').value = item.id;
  document.getElementById('form-title').value = item.title || '';
  document.getElementById('form-category').value = item.category || '';
  document.getElementById('form-location').value = item.location || '';
  document.getElementById('form-year').value = item.year || '';
  document.getElementById('form-area').value = item.area || '';
  document.getElementById('form-desc').value = item.desc || '';
  document.getElementById('form-visible').checked = item.visible !== false;
  document.getElementById('form-featured').checked = !!item.featured;

  // Image
  if (item.image) {
    state.currentImageData = item.image;
    showPreview(item.image);
  } else {
    state.currentImageData = null;
    hidePreview();
  }

  // Tags
  state.currentTags = [...(item.tags || [])];
  renderTagsUI();
}

function resetForm() {
  state.editingId = null;
  state.currentTags = [];
  state.currentImageData = null;
  document.getElementById('edit-form').reset();
  document.getElementById('form-visible').checked = true;
  renderTagsUI();
  hidePreview();
}

function showPreview(src) {
  document.getElementById('upload-zone').style.display = 'none';
  document.getElementById('upload-preview').style.display = 'block';
  document.getElementById('preview-img').src = src;
}
function hidePreview() {
  document.getElementById('upload-zone').style.display = '';
  document.getElementById('upload-preview').style.display = 'none';
  document.getElementById('preview-img').src = '';
}

function renderTagsUI() {
  const list = document.getElementById('tags-list');
  list.innerHTML = state.currentTags.map(t => `
    <span class="tag-chip">${escapeHtml(t)}<button class="tag-remove" data-tag="${escapeHtml(t)}">×</button></span>
  `).join('');
  list.querySelectorAll('.tag-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      state.currentTags = state.currentTags.filter(t => t !== btn.dataset.tag);
      renderTagsUI();
    });
  });
}

function initForm() {
  // Upload zone
  const zone = document.getElementById('upload-zone');
  const fileInput = document.getElementById('form-image');

  zone.addEventListener('click', () => fileInput.click());
  zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('dragover'); });
  zone.addEventListener('dragleave', () => zone.classList.remove('dragover'));
  zone.addEventListener('drop', e => {
    e.preventDefault(); zone.classList.remove('dragover');
    const file = e.dataTransfer.files[0];
    if (file) handleImageFile(file);
  });
  fileInput.addEventListener('change', e => {
    if (e.target.files[0]) handleImageFile(e.target.files[0]);
  });

  document.getElementById('remove-img').addEventListener('click', () => {
    state.currentImageData = null;
    fileInput.value = '';
    hidePreview();
  });

  // Tags input
  document.getElementById('tags-input').addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const val = e.target.value.trim().replace(',', '');
      if (val && !state.currentTags.includes(val)) {
        state.currentTags.push(val);
        renderTagsUI();
      }
      e.target.value = '';
    }
  });

  // Form submit
  document.getElementById('edit-form').addEventListener('submit', e => {
    e.preventDefault();
    saveFormItem();
  });
}

function handleImageFile(file) {
  if (file.size > 5 * 1024 * 1024) { toast('File terlalu besar (maks 5MB)', 'error'); return; }
  const reader = new FileReader();
  reader.onload = ev => {
    state.currentImageData = ev.target.result;
    showPreview(ev.target.result);
  };
  reader.readAsDataURL(file);
}

function saveFormItem() {
  const title = document.getElementById('form-title').value.trim();
  const category = document.getElementById('form-category').value;
  if (!title) { toast('Judul proyek wajib diisi', 'error'); return; }
  if (!category) { toast('Pilih kategori', 'error'); return; }

  const data = {
    id: state.editingId || generateId(),
    title,
    category,
    location: document.getElementById('form-location').value.trim(),
    year: +document.getElementById('form-year').value || null,
    area: document.getElementById('form-area').value.trim(),
    desc: document.getElementById('form-desc').value.trim(),
    image: state.currentImageData || 'assets/portfolio_1.png',
    visible: document.getElementById('form-visible').checked,
    featured: document.getElementById('form-featured').checked,
    tags: [...state.currentTags]
  };

  if (state.editingId) {
    const idx = state.portfolio.findIndex(p => p.id === state.editingId);
    if (idx >= 0) state.portfolio[idx] = data;
    toast('Proyek berhasil diperbarui ✅');
  } else {
    state.portfolio.unshift(data);
    toast('Proyek baru ditambahkan ✅');
  }

  saveData();
  renderPortfolio();
  resetForm();
  activateTab('list');
}

// ─── SETTINGS ─────────────────────────────────────────────────────────────────
function initSettings() {
  // Set initial radio
  const colRadio = document.querySelector(`input[name="columns"][value="${state.settings.columns}"]`);
  if (colRadio) colRadio.checked = true;

  document.querySelectorAll('input[name="columns"]').forEach(r => {
    r.addEventListener('change', () => {
      state.settings.columns = +r.value;
      saveData();
      renderPortfolio();
      toast(`Grid diubah ke ${r.value} kolom`);
    });
  });

  const ipp = document.getElementById('items-per-page');
  ipp.value = state.settings.itemsPerPage;
  ipp.addEventListener('change', () => {
    state.settings.itemsPerPage = +ipp.value;
    saveData();
    renderPortfolio();
    toast('Pengaturan disimpan');
  });

  document.getElementById('btn-export').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state.portfolio, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'portofolio-canopy.json';
    a.click();
    toast('Data berhasil di-export');
  });

  document.getElementById('btn-reset').addEventListener('click', () => {
    if (!confirm('Reset semua data ke default? Perubahan akan hilang.')) return;
    state.portfolio = JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO));
    saveData();
    renderPortfolio();
    renderModalList();
    toast('Data direset ke default');
  });
}

// ─── TESTIMONIAL SLIDER ───────────────────────────────────────────────────────
function initTestimonial() {
  const track = document.getElementById('testimonial-track');
  const dotsContainer = document.getElementById('slider-dots');
  const cards = track.querySelectorAll('.testimonial-card');
  const total = cards.length;

  // Create dots
  dotsContainer.innerHTML = '';
  for (let i = 0; i < total; i++) {
    const dot = document.createElement('button');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  }

  function goTo(idx) {
    state.testimonialIndex = (idx + total) % total;
    track.style.transform = `translateX(-${state.testimonialIndex * 100}%)`;
    dotsContainer.querySelectorAll('.slider-dot').forEach((d, i) => d.classList.toggle('active', i === state.testimonialIndex));
  }

  document.getElementById('slide-prev').addEventListener('click', () => goTo(state.testimonialIndex - 1));
  document.getElementById('slide-next').addEventListener('click', () => goTo(state.testimonialIndex + 1));

  // Auto-slide
  let autoSlide = setInterval(() => goTo(state.testimonialIndex + 1), 5000);
  track.parentElement.addEventListener('mouseenter', () => clearInterval(autoSlide));
  track.parentElement.addEventListener('mouseleave', () => {
    clearInterval(autoSlide);
    autoSlide = setInterval(() => goTo(state.testimonialIndex + 1), 5000);
  });
}

// ─── SMOOTH SCROLL FOR NAV ────────────────────────────────────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// ─── ACTIVE NAV LINK ──────────────────────────────────────────────────────────
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(a => {
          a.style.fontWeight = a.getAttribute('href') === '#' + e.target.id ? '700' : '';
          a.style.color = a.getAttribute('href') === '#' + e.target.id ? '#fff' : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
}

// ─── INIT ALL ─────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
  await loadData();
  initOwnerAuth();
  initNavbar();
  initCounters();
  initReveal();
  initFilterTabs();
  initLoadMore();
  renderPortfolio();
  initLightbox();
  initModal();
  initForm();
  initSettings();
  initTestimonial();
  initSmoothScroll();
  initActiveNav();

  const detectBtn = document.getElementById('btn-detect-similar');
  if (detectBtn) {
    detectBtn.addEventListener('click', scanAndGroupPortfolioPhotos);
  }

  if (isOwnerMode() && supabaseClient) {
    const { data: { session } } = await supabaseClient.auth.getSession();
    if (!session) {
      openModal();
    }
  }

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeModal();
      closeLightbox();
    }
  });
});
