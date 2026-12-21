// X榜单 - 首页逻辑
let users = [];

async function loadUsers() {
  try {
    const res = await fetch('users.json');
    const data = await res.json();
    users = data.users || [];
  } catch (e) {
    users = [];
  }
  render();
}

function render(filter = '') {
  const grid = document.getElementById('userGrid');
  if (!grid) return;

  let list = [...users];
  if (filter) {
    list = list.filter(u => u.category === filter);
  }

  // 按浏览量排序
  list.sort((a, b) => (b.views || 0) - (a.views || 0));

  if (!list.length) {
    grid.innerHTML = '<p style="color:#888; text-align:center; grid-column:1/-1;">暂无用户</p>';
    return;
  }

  grid.innerHTML = list.map(u => {
    const avatar = u.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=1d9bf0&color=fff&size=128`;
    return `
      <a href="profile.html?id=${encodeURIComponent(u.id)}" class="user-card" style="text-decoration:none; color:inherit;">
        <img src="${avatar}" alt="${escapeHtml(u.name)}" onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=333&color=fff&size=128'">
        <div class="name">${escapeHtml(u.name)}</div>
        <div class="username">@${escapeHtml(u.username)}</div>
        <div class="category">${escapeHtml(u.category || '其他')}</div>
        <div class="views">👀 ${formatNum(u.views || 0)} 浏览</div>
      </a>
    `;
  }).join('');
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str).replace(/&/g,'&').replace(/</g,'<').replace(/>/g,'>').replace(/"/g,'"');
}

function formatNum(n) {
  if (n >= 10000) return (n / 10000).toFixed(1) + '万';
  return n.toLocaleString();
}

// 分类筛选
document.getElementById('filters')?.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;
  document.querySelectorAll('#filters button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  render(btn.dataset.cat);
});

loadUsers();
