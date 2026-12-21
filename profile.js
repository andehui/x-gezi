// X榜单 - 个人页逻辑
async function loadProfile() {
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const container = document.getElementById('profile');

  if (!id) {
    container.innerHTML = '<p>未指定用户</p>';
    return;
  }

  let users = [];
  try {
    const res = await fetch('users.json');
    const data = await res.json();
    users = data.users || [];
  } catch (e) {}

  const user = users.find(u => u.id === id || u.username.toLowerCase() === id.toLowerCase());

  if (!user) {
    container.innerHTML = '<p>未找到该用户</p><p style="margin-top:1rem;"><a href="index.html">返回榜单</a></p>';
    return;
  }

  // 浏览计数（CountAPI）
  let views = user.views || 0;
  try {
    const countRes = await fetch(`https://api.countapi.xyz/hit/xrank-site/${user.id}`);
    const countData = await countRes.json();
    if (countData.value) views = countData.value;
  } catch (e) {}

  const avatar = user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=1d9bf0&color=fff&size=256`;

  container.innerHTML = `
    <img src="${avatar}" alt="${escapeHtml(user.name)}" onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=333&color=fff&size=256'">
    <h2>${escapeHtml(user.name)}</h2>
    <div class="username">@${escapeHtml(user.username)}</div>
    <div class="bio">${escapeHtml(user.bio || '暂无简介')}</div>
    <div class="meta">
      <span class="category">${escapeHtml(user.category || '其他')}</span>
      · 👀 ${formatNum(views)} 次浏览
    </div>
    <a href="https://x.com/${encodeURIComponent(user.username)}" target="_blank" rel="noopener" class="btn">前往 X 主页</a>
    <a href="index.html" class="btn btn-secondary">返回榜单</a>
  `;

  document.title = `${user.name} · X榜单`;
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str).replace(/&/g,'&').replace(/</g,'<').replace(/>/g,'>').replace(/"/g,'"');
}

function formatNum(n) {
  if (n >= 10000) return (n / 10000).toFixed(1) + '万';
  return n.toLocaleString();
}

loadProfile();
