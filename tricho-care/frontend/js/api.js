// ====== TRICHO CARE – API LAYER ======
// api.js — Backend calls with localStorage fallback

const API_BASE = 'http://localhost:5000/api';
let USE_BACKEND = false; // Auto-detected

// Test backend connectivity
async function checkBackend() {
  try {
    const res = await fetch(`${API_BASE}/health`, { method: 'GET', signal: AbortSignal.timeout(2000) });
    USE_BACKEND = res.ok;
  } catch {
    USE_BACKEND = false;
    console.log('Backend not available – using localStorage fallback');
  }
}

// ==============================
// AUTH STORAGE HELPERS
// ==============================
function getCurrentUser() {
  const raw = localStorage.getItem('tc_user');
  return raw ? JSON.parse(raw) : null;
}

function setCurrentUser(user) {
  localStorage.setItem('tc_user', JSON.stringify(user));
}

function clearCurrentUser() {
  localStorage.removeItem('tc_user');
}

function getAuthToken() {
  return localStorage.getItem('tc_token');
}

function setAuthToken(token) {
  localStorage.setItem('tc_token', token);
}

function clearAuthToken() {
  localStorage.removeItem('tc_token');
}

// ==============================
// AUTH APIs
// ==============================
async function apiRegister(name, email, password) {
  if (USE_BACKEND) {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Registration failed');
    setCurrentUser(data.user);
    setAuthToken(data.token);
    return data;
  }

  // LOCAL FALLBACK
  const users = JSON.parse(localStorage.getItem('tc_users') || '[]');
  if (users.find(u => u.email === email)) {
    throw new Error('Email already registered');
  }
  const user = {
    id: 'u_' + Date.now(),
    name, email,
    isAdmin: email.includes('admin'),
    createdAt: new Date().toISOString()
  };
  users.push({ ...user, password });
  localStorage.setItem('tc_users', JSON.stringify(users));
  setCurrentUser(user);
  setAuthToken('local_token_' + user.id);
  return { user, token: getAuthToken() };
}

async function apiLogin(email, password) {
  if (USE_BACKEND) {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Login failed');
    setCurrentUser(data.user);
    setAuthToken(data.token);
    return data;
  }

  // LOCAL FALLBACK
  const users = JSON.parse(localStorage.getItem('tc_users') || '[]');
  const match = users.find(u => u.email === email && u.password === password);
  if (!match) throw new Error('Invalid email or password');
  const { password: _, ...user } = match;
  setCurrentUser(user);
  setAuthToken('local_token_' + user.id);
  return { user, token: getAuthToken() };
}

function apiLogout() {
  clearCurrentUser();
  clearAuthToken();
}

// ==============================
// QUIZ APIS
// ==============================
async function apiSaveQuiz(type, answers, result) {
  const user = getCurrentUser();

  if (USE_BACKEND && user) {
    const res = await fetch(`${API_BASE}/quiz/save`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      },
      body: JSON.stringify({ type, answers, result })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Save failed');
    return data;
  }

  // LOCAL FALLBACK
  const record = {
    id: 'q_' + Date.now(),
    userId: user?.id || 'anonymous',
    type, answers, result,
    score: result.score,
    severity: result.severity,
    createdAt: new Date().toISOString()
  };

  const key = user ? `tc_history_${user.id}` : 'tc_history_anon';
  const history = JSON.parse(localStorage.getItem(key) || '[]');
  history.unshift(record);
  localStorage.setItem(key, JSON.stringify(history));

  // Admin stats
  const stats = JSON.parse(localStorage.getItem('tc_admin_stats') || '{"total":0,"hair":0,"skin":0,"issues":{}}');
  stats.total += 1;
  stats[type] = (stats[type] || 0) + 1;
  result.keyIssues.forEach(issue => {
    const key_i = issue.substring(0, 40);
    stats.issues[key_i] = (stats.issues[key_i] || 0) + 1;
  });
  localStorage.setItem('tc_admin_stats', JSON.stringify(stats));

  return record;
}

async function apiGetHistory() {
  const user = getCurrentUser();
  if (!user) return [];

  if (USE_BACKEND) {
    const res = await fetch(`${API_BASE}/quiz/history`, {
      headers: { 'Authorization': `Bearer ${getAuthToken()}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Fetch failed');
    return data.history || [];
  }

  // LOCAL FALLBACK
  const key = `tc_history_${user.id}`;
  return JSON.parse(localStorage.getItem(key) || '[]');
}

async function apiGetProfile() {
  const user = getCurrentUser();
  if (!user) return null;

  if (USE_BACKEND) {
    const res = await fetch(`${API_BASE}/user/profile`, {
      headers: { 'Authorization': `Bearer ${getAuthToken()}` }
    });
    const data = await res.json();
    return data.user;
  }

  return user;
}

// ==============================
// ADMIN APIs
// ==============================
async function apiGetAdminStats() {
  if (USE_BACKEND) {
    const res = await fetch(`${API_BASE}/admin/stats`, {
      headers: { 'Authorization': `Bearer ${getAuthToken()}` }
    });
    return await res.json();
  }

  // LOCAL FALLBACK
  const users = JSON.parse(localStorage.getItem('tc_users') || '[]');
  const stats = JSON.parse(localStorage.getItem('tc_admin_stats') || '{"total":0,"hair":0,"skin":0,"issues":{}}');
  return { users: users.length, ...stats };
}

async function apiGetAdminUsers() {
  if (USE_BACKEND) {
    const res = await fetch(`${API_BASE}/admin/users`, {
      headers: { 'Authorization': `Bearer ${getAuthToken()}` }
    });
    const data = await res.json();
    return data.users || [];
  }

  const users = JSON.parse(localStorage.getItem('tc_users') || '[]');
  return users.map(u => ({ ...u, password: undefined }));
}

async function apiAddProduct(product) {
  if (USE_BACKEND) {
    const res = await fetch(`${API_BASE}/admin/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      },
      body: JSON.stringify(product)
    });
    return await res.json();
  }

  // LOCAL FALLBACK – add to PRODUCTS_DB
  const newProduct = { ...product, id: 'custom_' + Date.now(), emoji: '📦' };
  const cat = product.tags.includes('skin') ? 'skin' : 'hair';
  PRODUCTS_DB[cat].push(newProduct);
  const customProducts = JSON.parse(localStorage.getItem('tc_custom_products') || '[]');
  customProducts.push(newProduct);
  localStorage.setItem('tc_custom_products', JSON.stringify(customProducts));
  return newProduct;
}

// Initialize
checkBackend();
