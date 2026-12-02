/* OMNI-NEXUS APEX OS v6.5 — Hyper-Glass Shell, 3-Pillar Roles, Mobile APK Bottom Dock & API Client */
(function () {
  const IS_STANDALONE = (
    location.protocol === 'file:' ||
    location.protocol === 'capacitor:' ||
    (location.protocol === 'https:' && location.hostname === 'localhost' && !location.port)
  );

  const DEFAULT_ROLES = [
    {
      id: 'autonomous_commander', category: 'otonom', category_label: '⚡ Otonom',
      name: 'Otonom Baş Komutan', icon: '👑', badge: '14 Araç • Tam Yetki', accent: '#38bdf8',
      tagline: 'PC, Terminal, Web, GitHub ve Bulut üzerinde çok-adımlı tam otonom icra.',
      preferred_tools: ['fs_list_dir', 'shell_exec', 'github_ops', 'web_search'],
      quick_missions: [
        { title: '📂 PC Çalışma Alanını Tara', prompt: 'C:\\OtonomAsistan ve scratch çalışma klasörlerimdeki projeleri listele, sağlığını değerlendir ve özet çıkar.' },
        { title: '🚀 Tam Sistem & GitHub Raporu', prompt: 'GitHub repolarımın son durumunu, yerel donanım telemetrisini ve siber port duruşumu kontrol edip tek raporda özetle.' },
        { title: '⚡ Çoklu-Araç Sağlık Denetimi', prompt: 'Hem açık portları hem zamanlanmış otomasyonları hem de aktif bulut hesaplarını tarayıp eksikleri raporla.' },
      ],
    },
    {
      id: 'autonomous_coder', category: 'otonom', category_label: '⚡ Otonom',
      name: 'Otonom Yazılım & Refactor Mimarı', icon: '🛠️', badge: 'OpenHands / Cline Modu', accent: '#06b6d4',
      tagline: 'Kod tabanını tarar, SHA-256 yedekli yazar/düzenler, test koşar ve GitHub\'a pushlar.',
      preferred_tools: ['fs_search_text', 'fs_read_file', 'fs_edit_file', 'shell_exec'],
      quick_missions: [
        { title: '🧪 Tüm Testleri Koş & Raporla', prompt: 'C:\\OtonomAsistan\\Antigravity_V4_Ultra içindeki birim testlerini shell_exec ile çalıştır ve hata varsa analiz et.' },
        { title: '🔍 Kod Tabanı TODO/Hata Taraması', prompt: 'Antigravity_V4_Ultra projesinde TODO, FIXME veya yarım kalmış fonksiyonları fs_search_text ile ara.' },
        { title: '🧩 Git Değişiklik Özeti', prompt: 'Antigravity_V4_Ultra yerel git durumunu incele, gizli anahtar sızıntısı yoksa commit ve push hazırlığını kontrol et.' },
      ],
    },
    {
      id: 'autonomous_cyber', category: 'otonom', category_label: '⚡ Otonom',
      name: 'Otonom Siber RBP & OSINT Avcısı', icon: '🛡️', badge: 'Red/Blue/Purple • OSINT', accent: '#f43f5e',
      tagline: 'Açık port/PID, 6-çerçeveli duruş, gizli anahtar SAST, domain TLS/DMARC ve 45+ platform OSINT.',
      preferred_tools: ['cyber_security_audit', 'hardware_system_probe', 'web_fetch_page'],
      quick_missions: [
        { title: '🛡️ 6-Çerçeveli Duruş & Portlar', prompt: 'Bilgisayarımın 6-çerçeveli siber güvenlik duruşunu, dinlenen açık port/PID listesini ve firewall profillerini denetle.' },
        { title: '🔑 SAST Gizli Anahtar Taraması', prompt: 'Proje kodlarında kazara kalmış token veya gizli anahtar olup olmadığını cyber_security_audit(secret_scan) ile tara.' },
        { title: '🕵️ GitHub & OSINT İstihbaratı', prompt: 'GitHub üzerinde Fariqo geliştirici profilini ve güvenlik açıklarını cyber_security_audit ile incele.' },
      ],
    },
    {
      id: 'automation_architect', category: 'otomasyon', category_label: '🤖 Otomasyon',
      name: 'Otomasyon & Zamanlayıcı Mimarı', icon: '⚙️', badge: '30sn Döngü • Cron/Watch', accent: '#10b981',
      tagline: 'Arka planda periyodik çalışan görevler, web değişim bekçisi ve otonom öz-onarım akışları kurar.',
      preferred_tools: ['automation_manage', 'web_fetch_page', 'comms_and_storage'],
      quick_missions: [
        { title: '📋 Aktif Otomasyonları Listele', prompt: 'Mevcut tüm zamanlanmış otomasyonları, son çalışma durumlarını ve kurulu hazır şablonları listele.' },
        { title: '🌐 Web Değişim Bekçisi Kur', prompt: 'https://github.com/Fariqo/omni-studio-apk/releases sayfasını her 30 dakikada bir kontrol edip değişiklikte Telegram\'a bildiren bir web_monitor otomasyonu ekle.' },
        { title: '🛡️ Saatlik Sağlık Raporu Kur', prompt: 'Her 60 dakikada bir PC CPU/RAM ve güvenlik özetini Telegram\'a atan health_telegram_report otomasyonunu başlat.' },
      ],
    },
    {
      id: 'automation_github_ci', category: 'otomasyon', category_label: '🤖 Otomasyon',
      name: 'GitHub CI/CD & APK Fabrika Şefi', icon: '🐙', badge: 'Actions • Release • Sync', accent: '#22c55e',
      tagline: 'İş/Ev repolarını ve çoklu-platform APK/EXE derleme fabrikasını otonom yönetir.',
      preferred_tools: ['github_ops', 'shell_exec', 'automation_manage'],
      quick_missions: [
        { title: '📱 APK & EXE Build Durumu', prompt: 'Fariqo/omni-studio-apk reposunun son GitHub Actions derleme durumlarını ve artifactlarını github_ops ile kontrol et.' },
        { title: '🔄 İş & Ev Repoları Durumu', prompt: 'Fariqo/Antigravity-boot-work ve Fariqo/Antigravity-boot-home repolarının son workflow koşularını kontrol et.' },
        { title: '📦 Monorepo Eşitleme Kontrolü', prompt: 'Antigravity_V4_Ultra ile scratch\\omni-apex-studio arasındaki APK/Electron senkronizasyon topolojisini doğrula.' },
      ],
    },
    {
      id: 'automation_cloud_ops', category: 'otomasyon', category_label: '🤖 Otomasyon',
      name: 'Çoklu-Bulut & Donanım Otomasyonu', icon: '☁️', badge: 'Drive • Yandex • WoL', accent: '#14b8a6',
      tagline: 'Google Drive, Yandex Disk yedeklemelerini, USB/COM/ARP donanım taramasını ve Wake-on-LAN\'ı otomatikleştirir.',
      preferred_tools: ['comms_and_storage', 'hardware_system_probe', 'automation_manage'],
      quick_missions: [
        { title: '☁️ Bağlı Bulut Hesapları Özeti', prompt: 'Bağlı tüm Google Drive ve Yandex Disk hesaplarını listele ve yedekleme senkron durumunu kontrol et.' },
        { title: '🔌 Tam Donanım & Port Sayımı', prompt: 'USB aygıtları, COM seri portları, GPU, bağlı ADB cihazları ve yerel ARP ağ komşularını hardware_system_probe ile tara.' },
        { title: '💾 Otomatik Bulut Yedeği', prompt: 'Her 360 dakikada bir tüm bulut hesaplarına otomatik yedek alan cloud_backup otomasyonunu kontrol et veya kur.' },
      ],
    },
    {
      id: 'assistant_chief', category: 'asistan', category_label: '🧠 Asistan',
      name: 'Özel Kalem & İletişim Asistanı', icon: '🎩', badge: 'Mail • Telegram • Telefon', accent: '#a855f7',
      tagline: 'Çoklu e-posta, 7/24 Telegram, sesli telefon köprüsü ve zamansal hafıza (GraphRAG) yöneticisi.',
      preferred_tools: ['comms_and_storage', 'memory_recall_or_save'],
      quick_missions: [
        { title: '📬 İletişim & Bot Özeti', prompt: 'Kayıtlı e-posta hesaplarımı, Telegram bot durumunu ve gelen kutusu erişimini kontrol edip özetle.' },
        { title: '🧠 Hafızamdan Son Notlar', prompt: 'GraphRAG ve zamansal hafızamdan proje ve sistem hedeflerimle ilgili en güncel olguları getir.' },
        { title: '✉️ Günlük Yönetici Brifingi', prompt: 'Bugünkü sistem, GitHub ve otomasyon durumumu özetleyen profesyonel Türkçe yönetici brifing taslağı hazırla.' },
      ],
    },
    {
      id: 'assistant_researcher', category: 'asistan', category_label: '🧠 Asistan',
      name: 'Canlı Web & İstihbarat Asistanı', icon: '🌐', badge: 'Deep Search • Headless JS', accent: '#8b5cf6',
      tagline: 'Canlı web araması, JS-destekli makale/doküman çıkarma ve GitHub teknoloji radarı.',
      preferred_tools: ['web_search', 'web_fetch_page', 'memory_recall_or_save'],
      quick_missions: [
        { title: '🚀 2026 GitHub AI Ajan UI\'ları', prompt: 'Canlı web ve GitHub aramasıyla 2026 yılındaki en popüler açık kaynak AI ajan ve mobil asistan projelerini araştır.' },
        { title: '📡 MCP & Function Calling', prompt: 'Model Context Protocol (MCP) ve Gemini Function Calling için en güncel açık kaynak araçları ara ve 5 öneri sun.' },
        { title: '📄 OpenHands Mimari Özeti', prompt: 'https://github.com/All-Hands-AI/OpenHands sayfasını web_fetch_page ile çekip UI ve mimari özelliklerini özetle.' },
      ],
    },
    {
      id: 'assistant_strategist', category: 'asistan', category_label: '🧠 Asistan',
      name: 'Bağlam Simyacısı & Stratejist', icon: '💡', badge: 'TRIZ • İlk İlkeler', accent: '#ec4899',
      tagline: 'Fikirleri 10x mimariye yükseltir, proje sağlığını denetler ve yol haritası çıkarır.',
      preferred_tools: ['memory_recall_or_save', 'fs_list_dir', 'web_search'],
      quick_missions: [
        { title: '💎 Bu Uygulama İçin 5 Radikal Fikir', prompt: 'C:\\OtonomAsistan\\Antigravity_V4_Ultra yapısını incele; benzer GitHub projelerinden ayrışacak 5 niş ve vizyoner özellik öner.' },
        { title: '🗺️ Scratch Sinerji Analizi', prompt: 'Scratch klasöründeki tüm projeleri listele ve hangilerinin tek platformda birleştirilebileceğini analiz et.' },
        { title: '⚖️ Mimari Karar Kaydet', prompt: 'Hafızaya OMNI-NEXUS v6.5 3-Katmanlı Rol Mimarisi kararını zamansal olgu olarak kaydet.' },
      ],
    },
  ];

  const NAV_ITEMS = [
    { href: '/', file: 'index.html', label: '⚡ Ajan', mobLabel: 'Ajan', mobIco: '⚡', key: 'agent', shortcut: '1' },
    { href: '/ide', file: 'ide.html', label: '📂 IDE & PC', mobLabel: 'IDE', mobIco: '📂', key: 'ide', shortcut: '2' },
    { href: '/auto', file: 'auto.html', label: '🤖 Otomasyon', mobLabel: 'Otomasyon', mobIco: '🤖', key: 'auto', shortcut: '3' },
    { href: '/ops', file: 'ops.html', label: '🛡️ Ops & Bulut', mobLabel: 'Ops', mobIco: '🛡️', key: 'ops', shortcut: '4' },
    { href: '/mobile', file: 'mobile.html', label: '🎙️ Sesli', mobLabel: 'Sesli', mobIco: '🎙️', key: 'mobile' },
    { href: '/settings', file: 'settings.html', label: '⚙️ Ayarlar', mobLabel: 'Ayarlar', mobIco: '⚙️', key: 'settings', shortcut: '5' },
    { href: '/classic', file: 'classic.html', label: '🧩 Klasik', mobLabel: 'Klasik', mobIco: '🧩', key: 'classic' },
  ];

  const MOBILE_DOCK_KEYS = ['agent', 'ide', 'auto', 'ops', 'settings'];

  function resolvePageHref(key, query = '') {
    const item = NAV_ITEMS.find(n => n.key === key) || NAV_ITEMS[0];
    return (IS_STANDALONE ? item.file : item.href) + query;
  }

  function getApiBase() {
    const saved = (localStorage.getItem('omni_v6_api_base') || '').trim().replace(/\/+$/, '');
    if (saved) return saved;
    if (IS_STANDALONE) return 'http://127.0.0.1:8765';
    return '';
  }

  function buildUrl(path) {
    if (/^https?:\/\//i.test(path)) return path;
    const base = getApiBase();
    return base ? `${base}${path.startsWith('/') ? path : '/' + path}` : path;
  }

  function buildHeaders(extra = {}) {
    const h = Object.assign({}, extra);
    const tok = (localStorage.getItem('omni_v6_token') || '').trim();
    if (tok) h['X-Commander-Token'] = tok;
    return h;
  }

  let _rolesCache = DEFAULT_ROLES.slice();

  window.OmniV6 = {
    EDGE_URL: 'https://omni-nexus-cloud-worker.omni-nexus-fariqo.workers.dev',
    isStandalone: IS_STANDALONE,
    pageHref: resolvePageHref,
    getApiBase,

    async callEdgeAI(prompt, roleCategory = 'otonom') {
      const tok = (localStorage.getItem('omni_v6_token') || '').trim();
      if (!tok) throw new Error('Bulut Edge AI için COMMANDER_TOKEN tanımlı değil (🔌 Sunucu menüsünden girin).');
      const r = await fetch(`${this.EDGE_URL}/api/ai`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Admin-Secret': tok },
        body: JSON.stringify({ prompt, role: roleCategory || 'otonom' }),
      });
      const d = await r.json();
      if (!r.ok || !d.ok) throw new Error(d.error || d.diagError || `Edge HTTP ${r.status}`);
      return d;
    },

    async discoverTunnelFromEdge() {
      const tokInput = document.getElementById('srvTokenInput');
      const tok = (tokInput ? tokInput.value : localStorage.getItem('omni_v6_token') || '').trim();
      const st = document.getElementById('srvTestStatus');
      if (!tok) {
        if (st) st.textContent = '⚠️ Önce COMMANDER_TOKEN alanını girin.';
        return;
      }
      if (st) st.textContent = '🛰️ Cloudflare Edge üzerinden canlı PC tüneli aranıyor...';
      try {
        const r = await fetch(`${this.EDGE_URL}/tunnel`, { headers: { 'X-Admin-Secret': tok } });
        const d = await r.json();
        if (!r.ok || !d.ok) throw new Error(d.error || `HTTP ${r.status}`);
        if (d.active && d.tunnel_url) {
          const inp = document.getElementById('srvBaseInput');
          if (inp) inp.value = d.tunnel_url;
          localStorage.setItem('omni_v6_api_base', d.tunnel_url);
          localStorage.setItem('omni_v6_token', tok);
          if (st) st.textContent = `✅ Canlı PC tüneli bulundu (${d.tunnel_url})! Test ediliyor...`;
          await this.saveAndTestServer();
        } else {
          if (st) st.textContent = '☁️ PC şu an kapalı/tünel yok — Token kaydedildi; APK sorularını 0ms Cloudflare Edge AI yanıtlayacak!';
          localStorage.setItem('omni_v6_token', tok);
        }
      } catch (e) {
        if (st) st.textContent = `❌ Edge keşif hatası: ${e.message}`;
      }
    },

    go(key, query = '') {
      location.href = resolvePageHref(key, query);
    },

    getRoles() {
      return _rolesCache;
    },

    setRoles(list) {
      if (Array.isArray(list) && list.length) _rolesCache = list;
    },

    getActiveRole() {
      const rid = localStorage.getItem('omni_v6_role') || 'autonomous_commander';
      return _rolesCache.find(r => r.id === rid) || _rolesCache[0];
    },

    setActiveRole(roleId) {
      const role = _rolesCache.find(r => r.id === roleId) || _rolesCache[0];
      localStorage.setItem('omni_v6_role', role.id);
      document.documentElement.style.setProperty('--role-accent', role.accent || '#38bdf8');
      const topPill = document.getElementById('topRolePill');
      if (topPill) topPill.textContent = `${role.icon} ${role.name}`;
      window.dispatchEvent(new CustomEvent('omni:role-changed', { detail: role }));
      return role;
    },

    toggleSidebar(force) {
      const sb = document.querySelector('.sidebar');
      const bd = document.getElementById('drawerBackdrop');
      if (!sb) return;
      const open = typeof force === 'boolean' ? force : !sb.classList.contains('open');
      sb.classList.toggle('open', open);
      if (bd) bd.classList.toggle('open', open);
    },

    async apiGet(path) {
      const r = await fetch(buildUrl(path), {
        credentials: getApiBase() ? 'omit' : 'same-origin',
        headers: buildHeaders(),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || `HTTP ${r.status}`);
      return d;
    },

    async apiPost(path, body = {}) {
      const r = await fetch(buildUrl(path), {
        method: 'POST',
        credentials: getApiBase() ? 'omit' : 'same-origin',
        headers: buildHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(body),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || `HTTP ${r.status}`);
      return d;
    },

    esc(s) {
      return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    },

    toast(msg, timeout = 3200) {
      let el = document.getElementById('omniToast');
      if (!el) {
        el = document.createElement('div');
        el.id = 'omniToast';
        document.body.appendChild(el);
      }
      el.textContent = msg;
      el.style.display = 'block';
      clearTimeout(el._t);
      el._t = setTimeout(() => { el.style.display = 'none'; }, timeout);
    },

    applyTheme(theme) {
      document.body.classList.remove('theme-aurora', 'theme-oled', 'theme-crt', 'theme-light');
      if (theme && theme !== 'dark') document.body.classList.add('theme-' + theme);
      localStorage.setItem('omni_v6_theme', theme || 'dark');
    },

    renderMarkdown(text) {
      const raw = String(text || '');
      const parts = raw.split(/(```[\s\S]*?```)/g);
      return parts.map(part => {
        if (part.startsWith('```') && part.endsWith('```')) {
          const inner = part.slice(3, -3);
          const nl = inner.indexOf('\n');
          const lang = nl > -1 ? (inner.slice(0, nl).trim() || 'code') : 'code';
          const code = nl > -1 ? inner.slice(nl + 1) : inner;
          const b64 = btoa(unescape(encodeURIComponent(code)));
          return `<div class="code-block"><div class="code-block-head"><span>${this.esc(lang)}</span><button class="btn btn-sm" onclick="OmniV6.copyB64('${b64}')">📋 Kopyala</button></div><pre>${this.esc(code)}</pre></div>`;
        }
        let h = this.esc(part);
        h = h.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        h = h.replace(/`([^`]+)`/g, '<code>$1</code>');
        return `<div>${h}</div>`;
      }).join('');
    },

    copyB64(b64) {
      const txt = decodeURIComponent(escape(atob(b64)));
      navigator.clipboard.writeText(txt).then(() => this.toast('✅ Kod kopyalandı.'));
    },

    openServerModal() {
      const m = document.getElementById('serverModal');
      if (!m) return;
      document.getElementById('srvBaseInput').value = localStorage.getItem('omni_v6_api_base') || (IS_STANDALONE ? 'http://127.0.0.1:8765' : '');
      document.getElementById('srvTokenInput').value = localStorage.getItem('omni_v6_token') || '';
      document.getElementById('srvTestStatus').textContent = IS_STANDALONE
        ? 'Mobil APK / Çevrimdışı mod: PC veya bulut sunucunuzun :8765 adresini girin.'
        : 'Yerel sunucu aktif — boş bırakırsanız aynı sunucu (:8765) kullanılır.';
      m.classList.add('open');
    },

    closeServerModal() {
      document.getElementById('serverModal')?.classList.remove('open');
    },

    async saveAndTestServer() {
      const base = (document.getElementById('srvBaseInput').value || '').trim().replace(/\/+$/, '');
      const tok = (document.getElementById('srvTokenInput').value || '').trim();
      if (base) localStorage.setItem('omni_v6_api_base', base);
      else localStorage.removeItem('omni_v6_api_base');
      if (tok) localStorage.setItem('omni_v6_token', tok);
      else localStorage.removeItem('omni_v6_token');

      const st = document.getElementById('srvTestStatus');
      st.textContent = '⏳ Sunucu test ediliyor...';
      try {
        const res = await this.apiGet('/api/ping');
        st.textContent = `✅ Bağlandı! (${res.engine || 'v6.5'}) Sayfa yenileniyor...`;
        this.toast('✅ Sunucu bağlantısı doğrulandı.');
        setTimeout(() => location.reload(), 650);
      } catch (e) {
        st.textContent = `❌ Bağlanılamadı: ${e.message}`;
      }
    },

    mountShell(activeKey) {
      // Support deep-link ?role=... on load
      try {
        const qp = new URLSearchParams(location.search);
        const qRole = qp.get('role');
        if (qRole && _rolesCache.some(r => r.id === qRole)) {
          localStorage.setItem('omni_v6_role', qRole);
        }
      } catch (_) {}

      const curTheme = localStorage.getItem('omni_v6_theme') || 'dark';
      this.applyTheme(curTheme);
      const activeRole = this.getActiveRole();
      document.documentElement.style.setProperty('--role-accent', activeRole.accent || '#38bdf8');

      const hasSidebar = !!document.querySelector('.sidebar');
      const header = document.createElement('header');
      header.className = 'topbar';
      header.innerHTML = `
        <div class="brand-group">
          ${hasSidebar ? `<button class="mobile-menu-btn" onclick="OmniV6.toggleSidebar()" title="Menü / Oturumlar">☰</button>` : ''}
          <div class="brand">
            <span class="brand-dot"></span>
            <span class="brand-title">OMNI-NEXUS APEX</span>
            <span class="brand-ver">v6.5</span>
          </div>
        </div>
        <nav class="nav-links">
          ${NAV_ITEMS.map(n => `<a class="nav-link ${n.key === activeKey ? 'active' : ''}" href="${resolvePageHref(n.key)}">${n.label}</a>`).join('')}
        </nav>
        <div class="top-right">
          <button id="topRolePill" class="pill role-top-pill" onclick="OmniV6.openPalette()" title="Aktif Ajan Rolünü Değiştir (Ctrl+K)">${this.esc(activeRole.icon + ' ' + activeRole.name)}</button>
          <span id="topTelemetry" class="pill" style="cursor:pointer;" onclick="OmniV6.openServerModal()" title="Sunucu Bağlantısı / Durum">💻 ...</span>
          ${IS_STANDALONE ? `<button class="btn btn-sm" onclick="OmniV6.openServerModal()" title="PC Sunucusuna Bağlan">🔌</button>` : ''}
          <button class="btn btn-sm" onclick="OmniV6.openPalette()" title="Komut & Rol Paleti">⌘ Ctrl+K</button>
          <select class="select" style="width:auto;padding:4px 8px;font-size:12px;" onchange="OmniV6.applyTheme(this.value)">
            <option value="dark" ${curTheme === 'dark' ? 'selected' : ''}>🌌 Obsidian</option>
            <option value="aurora" ${curTheme === 'aurora' ? 'selected' : ''}>🔮 Aurora</option>
            <option value="oled" ${curTheme === 'oled' ? 'selected' : ''}>🖤 OLED</option>
            <option value="crt" ${curTheme === 'crt' ? 'selected' : ''}>📟 CRT</option>
            <option value="light" ${curTheme === 'light' ? 'selected' : ''}>☀️ Açık</option>
          </select>
        </div>
      `;
      document.body.prepend(header);

      // Drawer Backdrop for mobile slide-over sidebars
      if (hasSidebar && !document.getElementById('drawerBackdrop')) {
        const bd = document.createElement('div');
        bd.id = 'drawerBackdrop';
        bd.className = 'drawer-backdrop';
        bd.onclick = () => this.toggleSidebar(false);
        document.body.appendChild(bd);
      }

      // Floating Glass Bottom Dock for Android APK & Mobile viewports
      const dock = document.createElement('nav');
      dock.className = 'mobile-bottom-nav';
      dock.innerHTML = MOBILE_DOCK_KEYS.map(k => {
        const it = NAV_ITEMS.find(n => n.key === k);
        return `<a class="mb-item ${it.key === activeKey ? 'active' : ''}" href="${resolvePageHref(it.key)}">
          <span class="mb-item-ico">${it.mobIco}</span>
          <span>${it.mobLabel}</span>
        </a>`;
      }).join('');
      document.body.appendChild(dock);

      // Command + Role Palette DOM
      const pal = document.createElement('div');
      pal.id = 'cmdPalette';
      pal.className = 'cmd-backdrop';
      pal.innerHTML = `
        <div class="cmd-box" onclick="event.stopPropagation()">
          <div style="padding:10px 12px;">
            <input id="cmdSearchInput" class="input" placeholder="Arayüz, Ajan Rolü (Otonom/Otomasyon/Asistan) veya komut ara..." oninput="OmniV6.filterPalette(this.value)" />
          </div>
          <div id="cmdList" style="max-height:60vh;overflow-y:auto;"></div>
        </div>
      `;
      pal.onclick = () => this.closePalette();
      document.body.appendChild(pal);

      // Server Connection Modal DOM (Mobile APK / Remote PC)
      const sm = document.createElement('div');
      sm.id = 'serverModal';
      sm.className = 'cmd-backdrop';
      sm.innerHTML = `
        <div class="cmd-box" style="padding:18px;max-width:480px;" onclick="event.stopPropagation()">
          <div style="font-weight:800;font-size:15px;margin-bottom:10px;">🔌 Sunucu Bağlantısı (PC :8765 / Mobil APK)</div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <label style="font-size:12px;color:var(--muted);">Sunucu Adresi (Örn: http://192.168.1.25:8765 veya boş = yerel)
              <input id="srvBaseInput" class="input" style="margin-top:4px;" placeholder="http://127.0.0.1:8765" />
            </label>
            <label style="font-size:12px;color:var(--muted);">COMMANDER_TOKEN (LAN / Uzak erişim için zorunlu)
              <input id="srvTokenInput" class="input" type="password" style="margin-top:4px;" placeholder="Yerel PC için boş bırakabilirsiniz" />
            </label>
            <div id="srvTestStatus" style="font-size:12px;color:var(--muted);"></div>
            <div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:4px;">
              <button class="btn btn-sm btn-ok" onclick="OmniV6.discoverTunnelFromEdge()" title="Cloudflare Edge'den açık PC tünelini otomatik çek">⚡ PC Tünelini Otomatik Bul</button>
              <button class="btn btn-sm" onclick="OmniV6.closeServerModal()">Kapat</button>
              <button class="btn btn-primary btn-sm" onclick="OmniV6.saveAndTestServer()">Kaydet & Test Et</button>
            </div>
          </div>
        </div>
      `;
      sm.onclick = () => this.closeServerModal();
      document.body.appendChild(sm);

      document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          this.openPalette();
        } else if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && ['1', '2', '3', '4', '5'].includes(e.key)) {
          const target = NAV_ITEMS.find(n => n.shortcut === e.key);
          if (target) {
            e.preventDefault();
            location.href = resolvePageHref(target.key);
          }
        } else if (e.key === 'Escape') {
          this.closePalette();
          this.closeServerModal();
          this.toggleSidebar(false);
        }
      });

      this.refreshTelemetry();
      setInterval(() => this.refreshTelemetry(), 15000);
    },

    openPalette() {
      const p = document.getElementById('cmdPalette');
      if (!p) return;
      p.classList.add('open');
      this.filterPalette('');
      setTimeout(() => document.getElementById('cmdSearchInput')?.focus(), 30);
    },

    closePalette() {
      document.getElementById('cmdPalette')?.classList.remove('open');
    },

    filterPalette(q) {
      const list = document.getElementById('cmdList');
      if (!list) return;
      const pageItems = [
        { title: '⚡ Otonom Ajan Merkezi (Ana Sayfa)', sub: '3-Katmanlı Rol Matrisi & Gerçek Araçlar (Ctrl+1)', action: () => location.href = resolvePageHref('agent') },
        { title: '📂 PC Dosya & Kod Editörü + Terminal', sub: 'Klasör gezgini, kod editörü, Git ve yedekler (Ctrl+2)', action: () => location.href = resolvePageHref('ide') },
        { title: '🤖 Otomasyon & Zamanlayıcı Stüdyosu', sub: 'Periyodik görevler ve tek-tık şablonlar (Ctrl+3)', action: () => location.href = resolvePageHref('auto') },
        { title: '🛡️ Siber, Donanım, İletişim & Bulut Kokpiti', sub: 'Portlar, OSINT, Tarayıcı, Mail, Drive/Yandisk (Ctrl+4)', action: () => location.href = resolvePageHref('ops') },
        { title: '⚙️ Otonomi Politikaları & API Ayarları', sub: 'Çalışma klasörü izinleri, onaylar, sistem kalkanı (Ctrl+5)', action: () => location.href = resolvePageHref('settings') },
        { title: '🎙️ Sesli Mobil Kokpit', sub: 'Tek elle sesli komutlar ve mikrofon kontrolü', action: () => location.href = resolvePageHref('mobile') },
        { title: '🧩 Eski Stüdyo (Klasik v5)', sub: 'APK/HTML Canvas stüdyosu', action: () => location.href = resolvePageHref('classic') },
        { title: '🔌 Sunucu Bağlantı Ayarları (PC / Mobil APK)', sub: 'Uzak PC (:8765) adresi ve X-Commander-Token tanımla', action: () => this.openServerModal() },
      ];
      const roleItems = _rolesCache.map(r => ({
        title: `${r.icon} Rol: ${r.name}`,
        sub: `${r.category_label} • ${r.badge} — ${r.tagline}`,
        action: () => {
          this.setActiveRole(r.id);
          if (!document.getElementById('roleStrip')) location.href = resolvePageHref('agent', '?role=' + encodeURIComponent(r.id));
          else this.toast(`${r.icon} Rol aktif: ${r.name}`);
        },
      }));
      const allItems = [...roleItems, ...pageItems];
      const ql = (q || '').toLowerCase();
      const filtered = allItems.filter(i => (i.title + ' ' + i.sub).toLowerCase().includes(ql));
      list.innerHTML = filtered.map((it, idx) => `
        <div class="cmd-item" data-idx="${idx}">
          <div style="min-width:0;"><div style="font-weight:700;font-size:13px;">${this.esc(it.title)}</div><div style="font-size:11.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${this.esc(it.sub)}</div></div>
          <span style="color:var(--muted);font-size:11px;">↵</span>
        </div>
      `).join('');
      list.querySelectorAll('.cmd-item').forEach((el, i) => {
        el.onclick = () => { this.closePalette(); filtered[i].action(); };
      });
    },

    async refreshTelemetry() {
      const el = document.getElementById('topTelemetry');
      if (!el) return;
      try {
        const t = await this.apiGet('/api/telemetry');
        el.textContent = `💻 CPU %${t.cpu_pct} • RAM %${t.ram_pct} • ${t.disk_free_gb}GB`;
        el.className = 'pill pill-ok';
      } catch (_) {
        el.textContent = IS_STANDALONE ? '🔌 PC Sunucusuna Bağlan' : '⚠️ Sunucu Bekleniyor';
        el.className = 'pill pill-warn';
      }
    }
  };
})();
