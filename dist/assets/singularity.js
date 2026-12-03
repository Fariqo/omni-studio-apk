/* ==========================================================================
   OMNI-NEXUS APEX OS v7.0 — SINGULARITY ENGINE (Zero-Reload SPA + Voice Orb + MCP Hub + Flow Builder + Vault)
   ========================================================================== */
(function () {
  'use strict';

  const EDGE_URL = 'https://omni-nexus-cloud-worker.omni-nexus-fariqo.workers.dev';
  const IS_STANDALONE = (
    location.protocol === 'file:' ||
    location.protocol === 'capacitor:' ||
    (location.protocol === 'https:' && location.hostname === 'localhost' && !location.port)
  );

  const FALLBACK_ROLES = [
    {
      id: 'autonomous_commander', category: 'otonom', category_label: '⚡ Otonom',
      name: 'Otonom Baş Komutan', icon: '👑', badge: '17 Araç • Tam Yetki', accent: '#38bdf8',
      tagline: 'PC, Terminal, Web, GitHub, MCP ve Bulut üzerinde çok-adımlı tam otonom icra.',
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
      quick_missions: [
        { title: '🧪 Tüm Testleri Koş & Raporla', prompt: 'C:\\OtonomAsistan\\Antigravity_V4_Ultra içindeki birim testlerini shell_exec ile çalıştır ve hata varsa analiz et.' },
        { title: '🔍 Kod Tabanı TODO Taraması', prompt: 'Antigravity_V4_Ultra projesinde TODO, FIXME veya yarım kalmış fonksiyonları fs_search_text ile ara.' },
        { title: '🧩 Git Değişiklik Özeti', prompt: 'Antigravity_V4_Ultra yerel git durumunu incele, gizli anahtar sızıntısı yoksa özet çıkar.' },
      ],
    },
    {
      id: 'autonomous_cyber', category: 'otonom', category_label: '⚡ Otonom',
      name: 'Otonom Siber RBP & OSINT Avcısı', icon: '🛡️', badge: 'Red/Blue/Purple • OSINT', accent: '#f43f5e',
      tagline: 'Açık port/PID, 6-çerçeveli duruş, gizli anahtar SAST ve OSINT.',
      quick_missions: [
        { title: '🛡️ 6-Çerçeveli Duruş & Portlar', prompt: 'Bilgisayarımın 6-çerçeveli siber güvenlik duruşunu, dinlenen açık port/PID listesini ve firewall profillerini denetle.' },
        { title: '🔑 SAST Gizli Anahtar Taraması', prompt: 'Proje kodlarında kazara kalmış token veya gizli anahtar olup olmadığını cyber_security_audit(secret_scan) ile tara.' },
        { title: '🕵️ GitHub & OSINT İstihbaratı', prompt: 'GitHub üzerinde Fariqo geliştirici profilini ve güvenlik durumunu cyber_security_audit ile incele.' },
      ],
    },
    {
      id: 'autonomous_mcp', category: 'otonom', category_label: '⚡ Otonom',
      name: 'MCP & Protokol Orkestratörü', icon: '🔌', badge: 'Smithery • JSON-RPC 2.0', accent: '#6366f1',
      tagline: 'Stdio & Remote HTTP MCP sunucularını bağlar, araç keşfeder ve zincirleme çağırır.',
      quick_missions: [
        { title: '🔌 Aktif MCP Sunucuları', prompt: 'mcp_bridge_ops ile kayıtlı tüm MCP sunucularını ve mevcut araç kataloğunu listele.' },
        { title: '🧠 GraphRAG Araç Testi', prompt: 'antigravity-continuity-nexus MCP sunucusundaki tools/list araçlarını sorgula ve ne işe yaradıklarını özetle.' },
        { title: '📦 Katalog Şablonları Öner', prompt: 'Katalogda kurulu olmayan en faydalı 3 MCP sunucusunu runtime kullanılabilirliğine göre değerlendir.' },
      ],
    },
    {
      id: 'automation_architect', category: 'otomasyon', category_label: '🤖 Otomasyon',
      name: 'Otomasyon & Zamanlayıcı Mimarı', icon: '⚙️', badge: '30sn Döngü • Zincir', accent: '#10b981',
      tagline: 'Arka planda periyodik çalışan çok-adımlı iş akışı zincirleri kurar.',
      quick_missions: [
        { title: '📋 Aktif Otomasyonları Listele', prompt: 'Mevcut tüm zamanlanmış otomasyonları, son çalışma durumlarını ve kurulu hazır şablonları listele.' },
        { title: '🌐 Web Değişim Bekçisi Kur', prompt: 'https://github.com/Fariqo/omni-studio-apk/releases sayfasını kontrol edip özetleyen bir web_monitor otomasyonu kontrol et.' },
        { title: '🛡️ Saatlik Sağlık Raporu Kur', prompt: 'PC CPU/RAM ve güvenlik özetini hazırlayan health_telegram_report otomasyonunu kontrol et.' },
      ],
    },
    {
      id: 'automation_github_ci', category: 'otomasyon', category_label: '🤖 Otomasyon',
      name: 'GitHub CI/CD & APK Fabrika Şefi', icon: '🐙', badge: 'Actions • Release • Sync', accent: '#22c55e',
      tagline: 'İş/Ev repolarını ve çoklu-platform APK/EXE derleme fabrikasını otonom yönetir.',
      quick_missions: [
        { title: '📱 APK & EXE Build Durumu', prompt: 'Fariqo/omni-studio-apk reposunun son GitHub Actions derleme durumlarını github_ops ile kontrol et.' },
        { title: '🔄 İş & Ev Repoları Durumu', prompt: 'Fariqo/Antigravity-boot-work ve Fariqo/Antigravity-boot-home repolarının son workflow koşularını kontrol et.' },
        { title: '📦 Monorepo Eşitleme Kontrolü', prompt: 'Antigravity_V4_Ultra ile scratch\\omni-apex-studio arasındaki APK/Electron senkronizasyon topolojisini doğrula.' },
      ],
    },
    {
      id: 'automation_cloud_ops', category: 'otomasyon', category_label: '🤖 Otomasyon',
      name: 'Çoklu-Bulut & Donanım Otomasyonu', icon: '☁️', badge: 'Drive • Yandex • WoL', accent: '#14b8a6',
      tagline: 'Google Drive, Yandex Disk yedeklemelerini, USB/COM/ARP donanım taramasını yönetir.',
      quick_missions: [
        { title: '☁️ Bağlı Bulut Hesapları Özeti', prompt: 'Bağlı tüm Google Drive ve Yandex Disk hesaplarını listele.' },
        { title: '🔌 Tam Donanım & Port Sayımı', prompt: 'USB aygıtları, COM seri portları, GPU ve yerel ARP ağ komşularını hardware_system_probe ile tara.' },
        { title: '💾 Bulut Yedeği Kontrolü', prompt: 'cloud_backup otomasyonunu ve bağlı hesapların yedekleme hazırlığını kontrol et.' },
      ],
    },
    {
      id: 'automation_edge_ops', category: 'otomasyon', category_label: '🤖 Otomasyon',
      name: 'Edge 7/24 & Telegram Tetikleyici', icon: '🛰️', badge: 'Cloudflare D1 • 0 GitHub dk', accent: '#0ea5e9',
      tagline: 'PC kapalıyken bile çalışan Cloudflare D1/KV Edge Worker, tünel ve Telegram botlarını yönetir.',
      quick_missions: [
        { title: '🛰️ Edge Gateway Sağlık & Tünel', prompt: 'edge_cloud_ops(status) ve edge_cloud_ops(tunnel) ile 7/24 Cloudflare Worker ve tünel durumunu kontrol et.' },
        { title: '📥 Çevrimdışı D1 Mesajlarını Çek', prompt: 'PC kapalıyken Telegrama düşmüş D1 Edge mesajlarını edge_cloud_ops(drain_inbox) ile çek.' },
        { title: '⚡ Çok-Adımlı Zincirleri Denetle', prompt: 'automation_manage ile hazır iş akışı zincirlerinden hangilerinin kurulu olduğunu denetle.' },
      ],
    },
    {
      id: 'assistant_chief', category: 'asistan', category_label: '🧠 Asistan',
      name: 'Özel Kalem & İletişim Asistanı', icon: '🎩', badge: 'Mail • Telegram • Telefon', accent: '#a855f7',
      tagline: 'Çoklu e-posta, 7/24 Telegram, sesli telefon köprüsü ve zamansal hafıza yöneticisi.',
      quick_missions: [
        { title: '📬 İletişim & Bot Özeti', prompt: 'Kayıtlı e-posta hesaplarımı ve Telegram bot durumunu kontrol edip özetle.' },
        { title: '🧠 Hafızamdan Son Notlar', prompt: 'GraphRAG ve zamansal hafızamdan proje ve sistem hedeflerimle ilgili en güncel olguları getir.' },
        { title: '✉️ Günlük Yönetici Brifingi', prompt: 'Bugünkü sistem, GitHub ve otomasyon durumumu özetleyen Türkçe yönetici brifingi hazırla.' },
      ],
    },
    {
      id: 'assistant_researcher', category: 'asistan', category_label: '🧠 Asistan',
      name: 'Canlı Web & İstihbarat Asistanı', icon: '🌐', badge: 'Deep Search • Headless JS', accent: '#8b5cf6',
      tagline: 'Canlı web araması, JS-destekli makale çıkarma ve GitHub teknoloji radarı.',
      quick_missions: [
        { title: '🚀 2026 GitHub AI Ajan UI\'ları', prompt: 'Canlı web aramasıyla 2026 yılındaki en popüler açık kaynak AI ajan ve mobil asistan projelerini özetle.' },
        { title: '📡 MCP Yenilikleri', prompt: 'Model Context Protocol (MCP) ve Gemini Function Calling için güncel açık kaynak araçları ara ve 5 öneri sun.' },
        { title: '📄 OpenHands Analizi', prompt: 'https://github.com/All-Hands-AI/OpenHands sayfasını web_fetch_page ile çekip özelliklerini özetle.' },
      ],
    },
    {
      id: 'assistant_strategist', category: 'asistan', category_label: '🧠 Asistan',
      name: 'Bağlam Simyacısı & Stratejist', icon: '💡', badge: 'TRIZ • İlk İlkeler', accent: '#ec4899',
      tagline: 'Fikirleri 10x mimariye yükseltir, proje sağlığını denetler ve yol haritası çıkarır.',
      quick_missions: [
        { title: '💎 Bu Uygulama İçin 5 Fikir', prompt: 'Antigravity_V4_Ultra yapısını incele; benzer projelerden ayrışacak 5 niş özellik öner.' },
        { title: '🗺️ Scratch Sinerji Analizi', prompt: 'Scratch klasöründeki tüm projeleri listele ve sinerji analizi yap.' },
        { title: '⚖️ Mimari Karar Kaydet', prompt: 'Hafızaya OMNI-NEXUS v7.0 Singularity Mimarisi kararını zamansal olgu olarak kaydet.' },
      ],
    },
    {
      id: 'assistant_vault_captain', category: 'asistan', category_label: '🧠 Asistan',
      name: 'Görev, Not & Hafıza Kaptanı', icon: '📝', badge: 'Linear • Notion • Vault', accent: '#f59e0b',
      tagline: 'Asistan Kasası görevlerini, hızlı notları, mobil makroları ve GraphRAG hafızasını düzenler.',
      quick_missions: [
        { title: '📋 Açık Görev & Not Özeti', prompt: 'assistant_vault_ops(list) ile Asistan Kasasındaki açık görevleri, notları ve mobil makroları listele.' },
        { title: '✅ Öncelikli Görev Ekle', prompt: 'Asistan Kasasına "v7.0 APK mobil arayüz testini tamamla" başlıklı high öncelikli görev ekle.' },
        { title: '🧠 Hafıza + Not Taraması', prompt: 'Son alınan notları ve zamansal olguları tarayarak yapılacaklar öner.' },
      ],
    },
  ];

  const STEP_TYPES = [
    { type: 'hardware_probe', label: '💻 Donanım Sayımı (CPU/RAM)', placeholder: '' },
    { type: 'cyber_posture', label: '🛡️ Siber Port & Firewall Denetimi', placeholder: '' },
    { type: 'github_runs', label: '🐙 GitHub Actions Son Koşu', placeholder: 'Fariqo/omni-studio-apk' },
    { type: 'web_fetch', label: '🌐 Web Sayfası Çek & Tara', placeholder: 'https://github.com/Fariqo/omni-studio-apk/releases' },
    { type: 'edge_drain', label: '📥 Edge D1 Gelen Kutusunu Çek', placeholder: '' },
    { type: 'shell_command', label: '⚡ PowerShell Komutu Çalıştır', placeholder: 'git status -sb' },
    { type: 'ai_analyze', label: '🧠 AI Analiz & Özet ({{prev}})', placeholder: 'Önceki çıktıyı özetle: {{prev}}' },
    { type: 'save_memory', label: '🗄️ Zamansal Hafızaya Kaydet', placeholder: '{{prev}}' },
    { type: 'telegram_notify', label: '✈️ Telegram Bildirimi Yolla', placeholder: '🤖 Rapor:\n{{prev}}' },
    { type: 'edge_trigger', label: '🛰️ Edge Worker Telegram Tetikle', placeholder: '{{prev}}' },
  ];

  const NAV_DEFS = [
    { key: 'pulse', label: 'Komuta', mobLabel: 'Komuta', svg: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="none" stroke="currentColor" stroke-linejoin="round"/>' },
    { key: 'flow', label: 'Akış & Zincir', mobLabel: 'Akış', svg: '<circle cx="6" cy="6" r="3" fill="none" stroke="currentColor"/><circle cx="18" cy="18" r="3" fill="none" stroke="currentColor"/><path d="M8.6 7.4L15.4 16.6M18 6v4a2 2 0 0 1-2 2h-4" fill="none" stroke="currentColor" stroke-linecap="round"/>' },
    { key: 'mcp', label: 'MCP & Araçlar', mobLabel: 'MCP', svg: '<rect x="3" y="3" width="7" height="7" rx="2" fill="none" stroke="currentColor"/><rect x="14" y="3" width="7" height="7" rx="2" fill="none" stroke="currentColor"/><rect x="3" y="14" width="7" height="7" rx="2" fill="none" stroke="currentColor"/><path d="M14 17.5h7M17.5 14v7" fill="none" stroke="currentColor" stroke-linecap="round"/>' },
    { key: 'mission', label: 'Radar & Edge', mobLabel: 'Radar', svg: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor"/><path d="M12 12l4-4M12 3v2M21 12h-2M12 21v-2M3 12h2" fill="none" stroke="currentColor" stroke-linecap="round"/>' },
    { key: 'vault', label: 'Kasa & Ayar', mobLabel: 'Kasa', svg: '<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6z" fill="none" stroke="currentColor"/><path d="M9 10h6M9 14h4" fill="none" stroke="currentColor" stroke-linecap="round"/>' },
  ];

  const S = {
    view: 'pulse',
    sub: { flow: 'active', mcp: 'hub', mission: 'overview', vault: 'tasks' },
    roles: FALLBACK_ROLES.slice(),
    roleId: localStorage.getItem('omni_v6_role') || 'autonomous_commander',
    pillar: 'otonom',
    sessionId: localStorage.getItem('omni_v6_session') || 'main',
    sessions: [],
    activeMsgs: [],
    models: ['gemini-3.8-flash', 'gemini-4-carbon', 'gemini-4-argon', 'gemini-4-hydrogen', 'gemini-3.1-pro-preview'],
    model: localStorage.getItem('omni_v7_model') || 'gemini-3.8-flash',
    tools: [],
    approvals: [],
    telemetry: null,
    connMode: 'checking',
    busy: false,
    chainDraft: [
      { label: 'Donanım Kontrol', type: 'hardware_probe', target: '' },
      { label: 'Siber Duruş', type: 'cyber_posture', target: '' },
      { label: 'Telegram Özeti', type: 'telegram_notify', target: '🛡️ Sistem Özeti:\n{{prev}}' },
    ],
    mcpServers: {},
    mcpCatalog: [],
    mcpToolsCache: [],
    mcpActiveServer: 'antigravity-continuity-nexus',
    wsDir: '',
    wsData: null,
    wsOpenPath: '',
    automations: { automations: [], presets: [], recent_runs: [] },
    edgeStatus: null,
    posture: null,
    sockets: null,
    hardware: null,
    backups: [],
    tgModes: null,
    policy: null,
    vault: { tasks: [], notes: [], macros: [] },
    memFacts: [],
    voice: { rec: null, listening: false, transcript: '', speakReply: true },
  };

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

  function buildHeaders(extra) {
    const h = Object.assign({}, extra || {});
    const tok = (localStorage.getItem('omni_v6_token') || '').trim();
    if (tok) h['X-Commander-Token'] = tok;
    return h;
  }

  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function vibe(ms) {
    try { if (navigator.vibrate) navigator.vibrate(ms || 8); } catch (_) {}
  }

  function toast(msg, ms) {
    let el = document.getElementById('omniToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'omniToast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.display = 'block';
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.style.display = 'none'; }, ms || 3200);
  }

  async function apiGet(path) {
    const r = await fetch(buildUrl(path), { headers: buildHeaders() });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || `HTTP ${r.status}`);
    return d;
  }

  async function apiPost(path, body) {
    const r = await fetch(buildUrl(path), {
      method: 'POST',
      headers: buildHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(body || {}),
    });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || `HTTP ${r.status}`);
    return d;
  }

  function getWorkerUrl() {
    return (localStorage.getItem('omni_v7_worker_url') || EDGE_URL).trim().replace(/\/+$/, '');
  }

  async function discoverTunnelFromEdge() {
    const tok = (document.getElementById('srvTokenInput')?.value || localStorage.getItem('omni_v6_token') || '').trim();
    if (!tok) { toast('Önce COMMANDER_TOKEN giriniz.'); return; }
    const st = document.getElementById('srvTestStatus');
    if (st) st.textContent = '⏳ Cloudflare Edge üzerinden canlı tünel aranıyor...';
    try {
      const r = await fetch(`${getWorkerUrl()}/tunnel`, { headers: { 'X-Admin-Secret': tok } });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || `HTTP ${r.status}`);
      if (d.active && d.tunnel_url) {
        const inp = document.getElementById('srvBaseInput');
        if (inp) inp.value = d.tunnel_url;
        localStorage.setItem('omni_v6_api_base', d.tunnel_url);
        localStorage.setItem('omni_v6_token', tok);
        if (st) st.textContent = `✅ Canlı PC tüneli bulundu: ${d.tunnel_url}`;
        toast(`✅ Tünel bulundu: ${d.tunnel_url}`);
      } else {
        if (st) st.textContent = 'ℹ️ Açık tünel yok — PC kapalıysa Edge 7/24 yedek zekâ aktiftir.';
      }
    } catch (e) {
      if (st) st.textContent = `❌ Edge tünel sorgu hatası: ${e.message}`;
    }
  }

  async function callEdgeAI(prompt, roleCat) {
    const tok = (localStorage.getItem('omni_v6_token') || '').trim();
    if (!tok) throw new Error('Edge yedek AI için COMMANDER_TOKEN giriniz.');
    const r = await fetch(`${getWorkerUrl()}/api/ai`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Admin-Secret': tok },
      body: JSON.stringify({ prompt, role: roleCat || 'otonom' }),
    });
    const d = await r.json();
    if (!r.ok || !d.ok) throw new Error(d.error || `Edge HTTP ${r.status}`);
    return d;
  }

  async function callDirectGeminiApk(prompt, roleObj) {
    const gKey = (localStorage.getItem('omni_v7_gemini_key') || '').trim();
    if (!gKey) throw new Error('Doğrudan mobil AI için Kasa > 🔑 API & GitHub sekmesinden GEMINI_API_KEY giriniz veya 6 haneli kodla eşleştiriniz.');
    const sys = `Sen OMNI-NEXUS APEX OS v7.1 Mobil Asistanısın. Aktif Rol: ${roleObj.name} (${roleObj.tagline}). Türkçe, net ve uygulanabilir yanıt ver.`;
    const models = ['gemini-3.8-flash', 'gemini-flash-latest'];
    let lastErr = '';
    for (const mdl of models) {
      try {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${mdl}:generateContent?key=${encodeURIComponent(gKey)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: sys }] },
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.35 },
          }),
        });
        const d = await r.json();
        const txt = d?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('').trim();
        if (txt) return { ok: true, model: `apk-direct:${mdl}`, reply: txt };
        lastErr = d?.error?.message || `HTTP ${r.status}`;
      } catch (e) {
        lastErr = e.message;
      }
    }
    throw new Error(lastErr || 'Doğrudan Gemini çağrısı başarısız.');
  }

  function applyTheme(theme) {
    const t = theme || 'dark';
    document.body.classList.remove('theme-aurora', 'theme-oled', 'theme-crt', 'theme-light');
    if (t !== 'dark') document.body.classList.add('theme-' + t);
    localStorage.setItem('omni_v6_theme', t);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.content = t === 'light' ? '#f3f6fb' : t === 'oled' ? '#000000' : t === 'crt' ? '#020903' : '#05070B';
    }
  }

  function getActiveRole() {
    return S.roles.find(r => r.id === S.roleId) || S.roles[0] || FALLBACK_ROLES[0];
  }

  function setActiveRole(id) {
    const found = S.roles.find(r => r.id === id);
    if (!found) return;
    S.roleId = found.id;
    S.pillar = found.category;
    localStorage.setItem('omni_v6_role', found.id);
    document.documentElement.style.setProperty('--role-accent', found.accent || '#38bdf8');
    updateChrome();
    if (S.view === 'pulse') renderPulse();
  }

  function renderMd(rawText) {
    const raw = String(rawText || '');
    const parts = raw.split(/(```[\s\S]*?```)/g);
    return parts.map(part => {
      if (part.startsWith('```') && part.endsWith('```')) {
        const inner = part.slice(3, -3);
        const nl = inner.indexOf('\n');
        const lang = nl > -1 ? (inner.slice(0, nl).trim() || 'code') : 'code';
        const code = nl > -1 ? inner.slice(nl + 1) : inner;
        const b64 = btoa(unescape(encodeURIComponent(code)));
        return `<div class="code-block"><div class="code-head"><span>${esc(lang)}</span><button class="btn btn-sm" onclick="OmniApp.copyB64('${b64}')">Kopyala</button></div><pre>${esc(code)}</pre></div>`;
      }
      let h = esc(part);
      h = h.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      h = h.replace(/`([^`]+)`/g, '<code>$1</code>');
      h = h.replace(/\n/g, '<br>');
      return `<div>${h}</div>`;
    }).join('');
  }

  function copyB64(b64) {
    try {
      const txt = decodeURIComponent(escape(atob(b64)));
      navigator.clipboard.writeText(txt).then(() => toast('📋 Pano kopyalandı.'));
    } catch (_) {}
  }

  /* ========================================================================
     APP SHELL MOUNT & NAVIGATION
     ======================================================================== */
  function mountShell() {
    const root = document.getElementById('omniAppRoot');
    root.innerHTML = `
      <div class="app-shell">
        <aside class="desk-rail" aria-label="Yan Navigasyon">
          <div class="rail-brand">
            <div class="rail-orb"></div>
            <div>
              <div class="rail-title">OMNI-APEX OS</div>
              <div class="rail-sub">v7.1 Singularity</div>
            </div>
          </div>
          <nav class="rail-nav" id="railNav"></nav>
          <div class="rail-card" id="railTelemetry">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;font-weight:700;">
              <span id="railRoleLabel">👑 Otonom Komutan</span>
            </div>
            <div style="font-size:11px;color:var(--muted);" id="railStatsText">Bağlantı kontrol ediliyor...</div>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-sm" style="flex:1;" onclick="OmniApp.goView('vault','keys')">🔑 API & GitHub</button>
              <button class="btn btn-sm" onclick="OmniApp.openServerModal()">🔌</button>
            </div>
          </div>
        </aside>

        <div class="viewport-col">
          <header class="top-strip">
            <button id="roleTriggerBtn" class="role-trigger" onclick="OmniApp.openRoleSheet()" title="Ajan Rolü, Model ve Oturum Değiştir">
              <span id="rtIcon">👑</span>
              <span id="rtName" class="role-trigger-name">Otonom Baş Komutan</span>
              <span id="rtCat" class="role-trigger-cat">Otonom</span>
              <span style="opacity:.55;font-size:10px;">▾</span>
            </button>
            <div class="top-actions">
              <button id="connPill" class="conn-pill" onclick="OmniApp.openServerModal()" title="Bağlantı & Cloudflare Edge Durumu">
                <span class="conn-dot"></span>
                <span id="connShort">Kontrol</span>
                <span id="connLong" class="conn-label-long"></span>
              </button>
              <button class="icon-btn" onclick="OmniApp.goView('vault','keys')" title="API, Token, ID & GitHub Ayarları">🔑</button>
              <button id="bellBtn" class="icon-btn" onclick="OmniApp.goView('mission')" title="Onaylar & Sistem Radarı">
                🔔<span id="approvalCountBadge" class="badge-dot" style="display:none;">0</span>
              </button>
              <button class="icon-btn" onclick="OmniApp.openPalette()" title="Komut & Ajan Başlatıcı (Ctrl+K)">⌘</button>
            </div>
          </header>

          <main class="views-stage">
            <section id="view-pulse" class="view-pane pulse-pane"></section>
            <section id="view-flow" class="view-pane"></section>
            <section id="view-mcp" class="view-pane"></section>
            <section id="view-mission" class="view-pane"></section>
            <section id="view-vault" class="view-pane"></section>
          </main>
        </div>

        <nav class="mobile-dock" id="mobileDock" aria-label="Mobil Alt Navigasyon"></nav>
      </div>

      <!-- Native Bottom Sheet Host -->
      <div id="sheetBackdrop" class="sheet-backdrop" onclick="OmniApp.closeSheet()">
        <div class="sheet-panel" onclick="event.stopPropagation()">
          <div class="sheet-handle"></div>
          <div id="sheetBody" class="sheet-body"></div>
        </div>
      </div>

      <!-- Command Palette (Ctrl+K) -->
      <div id="cmdPalette" class="cmd-backdrop" onclick="OmniApp.closePalette()">
        <div class="cmd-card" onclick="event.stopPropagation()">
          <div style="padding:12px;">
            <input id="cmdSearchInput" class="input" placeholder="Rol, MCP sunucusu, araç, ekran veya komut ara..." oninput="OmniApp.filterPalette(this.value)" />
          </div>
          <div id="cmdList" style="max-height:60vh;overflow-y:auto;"></div>
        </div>
      </div>

      <!-- Server / Tunnel Connection Sheet -->
      <div id="serverModal" class="sheet-backdrop" onclick="OmniApp.closeServerModal()">
        <div class="sheet-panel" onclick="event.stopPropagation()">
          <div class="sheet-handle"></div>
          <div style="font-weight:800;font-size:15px;">🔌 Bağlantı & 7/24 Cloudflare Edge Köprüsü</div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <label style="font-size:12px;color:var(--muted);">PC / Tünel Sunucu Adresi (:8765 veya https://*.trycloudflare.com)
              <input id="srvBaseInput" class="input" style="margin-top:4px;" placeholder="http://127.0.0.1:8765" />
            </label>
            <label style="font-size:12px;color:var(--muted);">COMMANDER_TOKEN (Uzak erişim & Edge yedek AI için)
              <input id="srvTokenInput" class="input" type="password" style="margin-top:4px;" placeholder="Gizli komutan anahtarı" />
            </label>
            <div id="srvTestStatus" style="font-size:12px;color:var(--muted);"></div>
            <div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;">
              <button class="btn btn-sm btn-ok" onclick="OmniApp.discoverTunnelFromEdge()">⚡ PC Tünelini Bul</button>
              <button class="btn btn-sm" onclick="OmniApp.closeServerModal()">Kapat</button>
              <button class="btn btn-sm btn-accent" onclick="OmniApp.saveAndTestServer()">Kaydet & Test Et</button>
            </div>
          </div>
        </div>
      </div>
    `;

    applyTheme(localStorage.getItem('omni_v6_theme') || 'dark');
    document.documentElement.style.setProperty('--role-accent', getActiveRole().accent || '#38bdf8');
    renderNavChrome();
    bindKeys();
    bootData();
  }

  function renderNavChrome() {
    const rail = document.getElementById('railNav');
    const dock = document.getElementById('mobileDock');
    const appCnt = S.approvals.length;

    if (rail) {
      rail.innerHTML = NAV_DEFS.map(n => `
        <button class="rail-item ${S.view === n.key ? 'active' : ''}" onclick="OmniApp.goView('${n.key}')">
          <svg width="18" height="18" viewBox="0 0 24 24">${n.svg}</svg>
          <span>${n.label}</span>
          ${n.key === 'mission' && appCnt ? `<span class="rail-badge">${appCnt}</span>` : ''}
        </button>
      `).join('');
    }
    if (dock) {
      dock.innerHTML = NAV_DEFS.map(n => `
        <button class="dock-btn ${S.view === n.key ? 'active' : ''}" onclick="OmniApp.goView('${n.key}')">
          <svg viewBox="0 0 24 24">${n.svg}</svg>
          <span>${n.mobLabel}</span>
          ${n.key === 'mission' && appCnt ? `<span class="badge-dot">${appCnt}</span>` : ''}
        </button>
      `).join('');
    }
  }

  function updateChrome() {
    const r = getActiveRole();
    const rtI = document.getElementById('rtIcon');
    const rtN = document.getElementById('rtName');
    const rtC = document.getElementById('rtCat');
    const rrL = document.getElementById('railRoleLabel');
    if (rtI) rtI.textContent = r.icon;
    if (rtN) rtN.textContent = r.name;
    if (rtC) rtC.textContent = r.category === 'otonom' ? 'Otonom' : r.category === 'otomasyon' ? 'Otomasyon' : 'Asistan';
    if (rrL) rrL.textContent = `${r.icon} ${r.name}`;

    const badge = document.getElementById('approvalCountBadge');
    if (badge) {
      badge.style.display = S.approvals.length ? 'flex' : 'none';
      badge.textContent = String(S.approvals.length);
    }

    const pill = document.getElementById('connPill');
    const cs = document.getElementById('connShort');
    const cl = document.getElementById('connLong');
    if (pill && cs) {
      const base = getApiBase();
      if (S.connMode === 'pc') {
        pill.className = 'conn-pill ok';
        cs.textContent = base.includes('trycloudflare.com') ? 'Tünel' : 'PC Canlı';
        if (cl && S.telemetry) cl.textContent = `• CPU %${S.telemetry.cpu_pct} RAM %${S.telemetry.ram_pct}`;
      } else if (S.connMode === 'edge') {
        pill.className = 'conn-pill edge';
        cs.textContent = 'Edge 7/24';
        if (cl) cl.textContent = '• PC Kapalı Yedek Mod';
      } else {
        pill.className = 'conn-pill';
        cs.textContent = 'Aranıyor';
        if (cl) cl.textContent = '';
      }
    }
    renderNavChrome();
  }

  function goView(viewKey, subTab) {
    if (!NAV_DEFS.some(n => n.key === viewKey)) viewKey = 'pulse';
    S.view = viewKey;
    if (subTab && S.sub[viewKey] !== undefined) S.sub[viewKey] = subTab;
    vibe(8);

    document.querySelectorAll('.view-pane').forEach(el => {
      el.classList.toggle('active', el.id === `view-${viewKey}`);
    });
    if (location.hash !== `#${viewKey}`) {
      try { history.replaceState(null, '', `#${viewKey}`); } catch (_) {}
    }
    renderNavChrome();

    if (viewKey === 'pulse') renderPulse();
    else if (viewKey === 'flow') { renderFlow(); loadFlowData(); }
    else if (viewKey === 'mcp') { renderMcp(); loadMcpData(); }
    else if (viewKey === 'mission') { renderMission(); loadMissionData(); }
    else if (viewKey === 'vault') { renderVault(); loadVaultData(); }
  }

  function bindKeys() {
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openPalette();
      } else if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && ['1', '2', '3', '4', '5'].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        if (NAV_DEFS[idx]) { e.preventDefault(); goView(NAV_DEFS[idx].key); }
      } else if (e.key === 'Escape') {
        closePalette();
        closeSheet();
        closeServerModal();
      }
    });
  }

  async function bootData() {
    const hashView = (location.hash || '').replace('#', '').trim();
    try {
      const qp = new URLSearchParams(location.search);
      const qRole = qp.get('role');
      if (qRole) S.roleId = qRole;
    } catch (_) {}

    await Promise.allSettled([
      refreshTelemetry(),
      (async () => {
        try {
          const r = await apiGet('/api/agent/roles');
          if (r.roles?.length) S.roles = r.roles;
        } catch (_) {}
      })(),
      (async () => {
        try {
          const t = await apiGet('/api/agent/tools');
          if (t.tools?.length) S.tools = t.tools;
        } catch (_) {}
      })(),
      (async () => {
        try {
          const m = await apiGet('/api/models');
          const list = m.live_models || m.models || [];
          if (list.length) {
            S.models = list.map(x => typeof x === 'string' ? x : (x.id || x.name)).filter(Boolean);
          }
        } catch (_) {}
      })(),
      refreshSessions(),
      refreshApprovals(),
      autoHydrateCredentials(),
    ]);

    setActiveRole(S.roleId);
    goView(NAV_DEFS.some(n => n.key === hashView) ? hashView : 'pulse');
    setInterval(refreshTelemetry, 16000);
    setInterval(refreshApprovals, 12000);
  }

  async function refreshTelemetry() {
    try {
      const t = await apiGet('/api/telemetry');
      S.telemetry = t;
      S.connMode = 'pc';
      const rs = document.getElementById('railStatsText');
      if (rs) rs.textContent = `CPU %${t.cpu_pct} • RAM %${t.ram_pct} • ${t.disk_free_gb}GB boş`;
    } catch (_) {
      S.connMode = 'edge';
      const rs = document.getElementById('railStatsText');
      if (rs) rs.textContent = 'PC çevrimdışı • Cloudflare Edge 7/24 hazır';
    }
    updateChrome();
  }

  async function refreshApprovals() {
    try {
      const d = await apiGet('/api/agent/approvals');
      S.approvals = d.approvals || [];
      updateChrome();
      if (S.view === 'mission' && S.sub.mission === 'overview') renderMission();
    } catch (_) {}
  }

  function normalizeMsg(m) {
    if (!m || typeof m !== 'object') return { role: 'assistant', text: '' };
    const steps = m.steps || (Array.isArray(m.tool_trace) ? m.tool_trace.map(t => ({
      tool: t.tool || 'tool',
      args: t.args || {},
      result: t.result || { ok: t.status === 'OK' || t.status === 'APPROVED_OK', policy_status: t.status, preview: t.preview }
    })) : []);
    return {
      ...m,
      text: m.text ?? m.content ?? '',
      ts: m.ts || m.timestamp || '',
      steps,
      role_badge: m.role_badge || (m.role_name ? `${m.role_icon || '🤖'} ${m.role_name}` : ''),
    };
  }

  function persistLocalMsgs() {
    try {
      localStorage.setItem('omni_v6_msgs_' + S.sessionId, JSON.stringify((S.activeMsgs || []).slice(-60)));
    } catch (_) {}
  }

  async function refreshSessions() {
    let loadedFromServer = false;
    try {
      const d = await apiGet('/api/agent/sessions');
      S.sessions = d.sessions || [];
      if ((!localStorage.getItem('omni_v6_session')) && S.sessions.length > 0) {
        S.sessionId = S.sessions[0].id;
        localStorage.setItem('omni_v6_session', S.sessionId);
      }
      const cur = await apiGet(`/api/agent/session?id=${encodeURIComponent(S.sessionId)}`);
      const srvMsgs = (cur.session?.messages || []).map(normalizeMsg);
      if (srvMsgs.length > 0) {
        S.activeMsgs = srvMsgs;
        persistLocalMsgs();
        loadedFromServer = true;
      }
    } catch (_) {}
    if (!loadedFromServer) {
      try {
        const cached = JSON.parse(localStorage.getItem('omni_v6_msgs_' + S.sessionId) || '[]');
        S.activeMsgs = Array.isArray(cached) ? cached.map(normalizeMsg) : [];
      } catch (_) {
        S.activeMsgs = [];
      }
    }
  }

  /* ========================================================================
     VIEW 1: PULSE — INTENT-FIRST KOMUTA & VOICE ORB
     ======================================================================== */
  function renderPulse() {
    const pane = document.getElementById('view-pulse');
    const role = getActiveRole();
    const msgs = S.activeMsgs || [];

    const needsSetupBanner = (IS_STANDALONE && !localStorage.getItem('omni_v6_token') && !localStorage.getItem('omni_v7_gemini_key')) ? `
      <div class="approval-card" style="max-width:760px;width:100%;text-align:left;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <div>
          <div style="font-weight:800;font-size:13px;color:#fbbf24;">🔑 APK Kurulumu: API, Token, ID & GitHub Henüz Tanımlanmadı</div>
          <div style="font-size:11.5px;color:var(--muted);">6 haneli eşleştirme koduyla 2 saniyede otomatik çekin veya doğrudan manuel girin.</div>
        </div>
        <button class="btn btn-sm btn-accent" onclick="OmniApp.goView('vault','keys')">⚡ Hemen Eşitle / Gir</button>
      </div>
    ` : '';

    const feedHtml = msgs.length === 0 ? `
      <div class="welcome-hero">
        ${needsSetupBanner}
        <div class="welcome-emblem">${role.icon}</div>
        <h2 class="welcome-title">${esc(role.name)}</h2>
        <p class="welcome-sub">${esc(role.tagline)}</p>
        <div class="pillar-pills">
          <button class="pillar-pill ${S.pillar === 'otonom' ? 'active' : ''}" onclick="OmniApp.switchPillar('otonom')">⚡ Otonom (4)</button>
          <button class="pillar-pill ${S.pillar === 'otomasyon' ? 'active' : ''}" onclick="OmniApp.switchPillar('otomasyon')">🤖 Otomasyon (4)</button>
          <button class="pillar-pill ${S.pillar === 'asistan' ? 'active' : ''}" onclick="OmniApp.switchPillar('asistan')">🧠 Asistan (4)</button>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;">
          ${S.roles.filter(r => r.category === S.pillar).map(r => `
            <button class="chip-btn" style="${r.id === role.id ? 'border-color:var(--role-accent);color:var(--text);' : ''}" onclick="OmniApp.setActiveRole('${esc(r.id)}')">${r.icon} ${esc(r.name)}</button>
          `).join('')}
        </div>
        <div class="mission-grid">
          ${(role.quick_missions || []).map((m, idx) => `
            <button class="mission-card" onclick="OmniApp.runMission(${idx})">
              <div class="mission-card-t">${esc(m.title)}</div>
              <div class="mission-card-d">${esc(m.prompt)}</div>
            </button>
          `).join('')}
        </div>
      </div>
    ` : msgs.map((m, idx) => renderMessageBubble(m, idx === msgs.length - 1)).join('');

    pane.innerHTML = `
      <div id="chatScroll" class="chat-scroll">${feedHtml}</div>
      <div class="composer-dock">
        <div class="composer-box">
          <button class="orb-trigger" onclick="OmniApp.openVoiceOrb()" title="Canlı Sesli Küre (Türkçe Konuş)">🎙️</button>
          <textarea id="pulseInput" class="composer-input" rows="1" placeholder="${esc(role.icon + ' ' + role.name + ' için görev veya soru yaz...')}"
            onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();OmniApp.sendPrompt();}"
            oninput="this.style.height='36px';this.style.height=Math.min(124,this.scrollHeight)+'px'"></textarea>
          <button id="pulseSendBtn" class="send-pill" onclick="OmniApp.sendPrompt()" ${S.busy ? 'disabled' : ''}>
            ${S.busy ? '⏳' : 'İcra Et ⚡'}
          </button>
        </div>
      </div>
    `;
    const cs = document.getElementById('chatScroll');
    if (cs) cs.scrollTop = cs.scrollHeight;
  }

  function renderMessageBubble(m, isLast) {
    if (m.role === 'user') {
      return `
        <div class="msg-wrap user">
          <div class="msg-bubble">${renderMd(m.text)}</div>
          <div class="msg-meta">${esc(m.ts || '')}</div>
        </div>
      `;
    }
    const stepsHtml = (m.steps && m.steps.length) ? `
      <div class="step-stack">
        ${m.steps.map(st => {
          const ok = st.result && st.result.ok !== false;
          const bClass = st.result?.policy_status === 'REQUIRE_APPROVAL' ? 'pill-warn' : (ok ? 'pill-ok' : 'pill-danger');
          return `
            <details class="step-item">
              <summary>
                <span>🛠️ ${esc(st.tool)}</span>
                <span class="pill ${bClass}">${esc(st.result?.policy_status || (ok ? 'OK' : 'HATA'))}</span>
              </summary>
              <pre>${esc(JSON.stringify(st.args, null, 2))}\n\n→ ${esc(JSON.stringify(st.result, null, 2))}</pre>
            </details>
          `;
        }).join('')}
      </div>
    ` : '';

    const appHtml = (m.pending_approvals || []).map(ap => `
      <div class="approval-card" id="ap-${esc(ap.id)}">
        <div style="font-weight:800;font-size:12.5px;color:#fbbf24;">🛡️ İnsan Onayı Gerekiyor — ${esc(ap.tool)}</div>
        <div style="font-size:12px;color:var(--muted);margin:4px 0 8px 0;">${esc(ap.reason)}</div>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-sm btn-ok" onclick="OmniApp.resolveApproval('${esc(ap.id)}', true)">✅ Onayla & Yürüt</button>
          <button class="btn btn-sm btn-danger" onclick="OmniApp.resolveApproval('${esc(ap.id)}', false)">✖️ Reddet</button>
        </div>
      </div>
    `).join('');

    const refRow = isLast ? `
      <div class="refine-row">
        <button class="chip-btn" onclick="OmniApp.sendPrompt('Bunu 3 maddede özetle')">✨ Özetle</button>
        <button class="chip-btn" onclick="OmniApp.sendPrompt('Somut çalışma/test adımlarına dök')">🛠️ Adımla</button>
        <button class="chip-btn" onclick="OmniApp.saveNoteFromText()">📝 Kasaya Not Et</button>
        <button class="chip-btn" onclick="OmniApp.speakLast()">🔊 Sesli Oku</button>
      </div>
    ` : '';

    return `
      <div class="msg-wrap assistant">
        <div class="msg-bubble">
          ${stepsHtml}
          <div>${renderMd(m.text)}</div>
          ${appHtml}
          ${refRow}
        </div>
        <div class="msg-meta">
          <span class="pill">${esc(m.role_badge || getActiveRole().name)}</span>
          ${m.model ? `<span class="pill">${esc(m.model)}</span>` : ''}
          <span>${esc(m.ts || '')}</span>
        </div>
      </div>
    `;
  }

  function switchPillar(cat) {
    S.pillar = cat;
    const match = S.roles.find(r => r.category === cat);
    if (match) S.roleId = match.id;
    document.documentElement.style.setProperty('--role-accent', (match || getActiveRole()).accent || '#38bdf8');
    localStorage.setItem('omni_v6_role', S.roleId);
    updateChrome();
    renderPulse();
  }

  function runMission(idx) {
    const r = getActiveRole();
    const m = (r.quick_missions || [])[idx];
    if (m) sendPrompt(m.prompt);
  }

  async function sendPrompt(overrideText) {
    if (S.busy) return;
    const inp = document.getElementById('pulseInput');
    const prompt = String(overrideText !== undefined ? overrideText : (inp?.value || '')).trim();
    if (!prompt) return;
    if (inp && overrideText === undefined) { inp.value = ''; inp.style.height = '36px'; }

    vibe(12);
    S.busy = true;
    const nowStr = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    S.activeMsgs.push({ role: 'user', text: prompt, ts: nowStr });
    renderPulse();

    try {
      const res = await apiPost('/api/agent/run', {
        prompt,
        session_id: S.sessionId,
        model: S.model,
        role_id: S.roleId,
      });
      S.connMode = 'pc';
      S.activeMsgs.push({
        role: 'assistant',
        text: res.reply || res.error || '(Boş yanıt)',
        steps: res.steps || [],
        pending_approvals: res.pending_approvals || [],
        model: res.model || S.model,
        role_badge: `${getActiveRole().icon} ${getActiveRole().name}`,
        ts: nowStr,
      });
      refreshApprovals();
    } catch (err) {
      try {
        const edgeRes = await callEdgeAI(prompt, getActiveRole().category);
        S.connMode = 'edge';
        S.activeMsgs.push({
          role: 'assistant',
          text: `🛰️ **[Cloudflare Edge 7/24 — PC Kapalı Modu]**\n\n${edgeRes.reply}`,
          model: edgeRes.model || 'Cloudflare Edge',
          role_badge: `${getActiveRole().icon} Edge Gateway`,
          ts: nowStr,
        });
      } catch (edgeErr) {
        try {
          const directRes = await callDirectGeminiApk(prompt, getActiveRole());
          S.connMode = 'edge';
          S.activeMsgs.push({
            role: 'assistant',
            text: `📱 **[Doğrudan APK Yerel Gemini Modu]**\n\n${directRes.reply}`,
            model: directRes.model,
            role_badge: `${getActiveRole().icon} Mobil Gemini`,
            ts: nowStr,
          });
        } catch (directErr) {
          S.activeMsgs.push({
            role: 'assistant',
            text: `⚠️ **Bağlantı / Anahtar Gerekli:**\n• PC: ${err.message}\n• Edge: ${edgeErr.message}\n• Mobil Gemini: ${directErr.message}\n\n👉 Sağ üstteki **🔑** butonuna dokunarak **6 Haneli Eşleştirme Kodu** veya manuel API/Token girişi yapabilirsiniz.`,
            role_badge: 'Kurulum Sihirbazı',
            ts: nowStr,
          });
        }
      }
    } finally {
      S.busy = false;
      persistLocalMsgs();
      updateChrome();
      renderPulse();
    }
  }

  async function resolveApproval(approvalId, approved) {
    try {
      const res = await apiPost('/api/agent/approve', { approval_id: approvalId, approved });
      toast(approved ? '✅ Onaylandı ve yürütüldü.' : '✖️ Reddedildi.');
      S.activeMsgs.push({
        role: 'assistant',
        text: `${approved ? '✅ **Onaylanan İşlem Tamamlandı:**' : '✖️ **İşlem Reddedildi:**'}\n\`\`\`json\n${JSON.stringify(res.result || res, null, 2)}\n\`\`\``,
        role_badge: 'Politika Kapısı',
      });
      refreshApprovals();
      renderPulse();
    } catch (e) {
      toast(`Hata: ${e.message}`);
    }
  }

  function saveNoteFromText() {
    const last = [...S.activeMsgs].reverse().find(x => x.role === 'assistant');
    if (!last) return;
    apiPost('/api/vault/note', {
      action: 'add',
      title: `${getActiveRole().icon} ${getActiveRole().name} Çıktısı`,
      body: last.text.slice(0, 1500),
      tags: [getActiveRole().category, 'komuta'],
    }).then(() => toast('📝 Asistan Kasasına kaydedildi.')).catch(e => toast(`Hata: ${e.message}`));
  }

  function speakLast() {
    const last = [...S.activeMsgs].reverse().find(x => x.role === 'assistant');
    if (!last || !window.speechSynthesis) { toast('Tarayıcı sesli okumayı desteklemiyor.'); return; }
    window.speechSynthesis.cancel();
    const clean = last.text.replace(/```[\s\S]*?```/g, ' kod bloğu ').replace(/[*`#]/g, '');
    const u = new SpeechSynthesisUtterance(clean.slice(0, 800));
    u.lang = 'tr-TR';
    window.speechSynthesis.speak(u);
    toast('🔊 Sesli okuma başlatıldı.');
  }

  /* ========================================================================
     NATIVE BOTTOM SHEET: ROLE / MODEL / SESSION SWITCHER
     ======================================================================== */
  function openRoleSheet() {
    const r = getActiveRole();
    const modelOpts = S.models.slice(0, 30).map(m => `<option value="${esc(m)}" ${m === S.model ? 'selected' : ''}>${esc(m)}</option>`).join('');
    openSheet(`
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div style="font-weight:800;font-size:15px;">🎭 Ajan Rolü, Model & Oturum</div>
        <button class="btn btn-sm btn-accent" onclick="OmniApp.newSession()">+ Yeni Sohbet</button>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <select id="sheetModelSel" class="select" style="flex:1;min-width:190px;" onchange="OmniApp.setModel(this.value)">${modelOpts}</select>
        <select id="sheetSessSel" class="select" style="flex:1;min-width:150px;" onchange="OmniApp.loadSession(this.value)">
          ${(S.sessions.length ? S.sessions : [{ id: S.sessionId, title: 'Ana Oturum' }]).map(ss =>
            `<option value="${esc(ss.id)}" ${ss.id === S.sessionId ? 'selected' : ''}>💬 ${esc(ss.title || ss.id)}</option>`
          ).join('')}
        </select>
      </div>
      <div class="seg-bar" style="width:100%;justify-content:space-between;">
        <button class="seg-btn ${S.pillar === 'otonom' ? 'active' : ''}" onclick="OmniApp.switchPillarInSheet('otonom')">⚡ Otonom (4)</button>
        <button class="seg-btn ${S.pillar === 'otomasyon' ? 'active' : ''}" onclick="OmniApp.switchPillarInSheet('otomasyon')">🤖 Otomasyon (4)</button>
        <button class="seg-btn ${S.pillar === 'asistan' ? 'active' : ''}" onclick="OmniApp.switchPillarInSheet('asistan')">🧠 Asistan (4)</button>
      </div>
      <div id="sheetRoleList" style="display:flex;flex-direction:column;gap:8px;">
        ${renderSheetRolesHtml(r.id)}
      </div>
    `);
  }

  function renderSheetRolesHtml(curId) {
    return S.roles.filter(x => x.category === S.pillar).map(x => `
      <button class="mission-card" style="width:100%;${x.id === curId ? `border-color:${esc(x.accent)};background:color-mix(in srgb,${esc(x.accent)} 12%,var(--surface));` : ''}"
        onclick="OmniApp.setActiveRole('${esc(x.id)}');OmniApp.closeSheet();OmniApp.goView('pulse');">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="mission-card-t">${x.icon} ${esc(x.name)}</span>
          <span class="pill">${esc(x.badge)}</span>
        </div>
        <div class="mission-card-d">${esc(x.tagline)}</div>
      </button>
    `).join('');
  }

  function switchPillarInSheet(cat) {
    S.pillar = cat;
    openRoleSheet();
  }

  function setModel(m) {
    S.model = m;
    localStorage.setItem('omni_v7_model', m);
    toast(`✨ Aktif Model: ${m}`);
  }

  async function newSession() {
    S.sessionId = 'sess_' + Date.now();
    S.activeMsgs = [];
    localStorage.setItem('omni_v6_session', S.sessionId);
    closeSheet();
    goView('pulse');
    toast('✨ Yeni görev oturumu açıldı.');
  }

  async function loadSession(id) {
    S.sessionId = id;
    localStorage.setItem('omni_v6_session', id);
    await refreshSessions();
    closeSheet();
    goView('pulse');
  }

  /* ========================================================================
     VOICE ORB OVERLAY (Web Speech API tr-TR)
     ======================================================================== */
  function openVoiceOrb() {
    openSheet(`
      <div class="orb-stage">
        <div style="font-weight:800;font-size:15px;">🎙️ Singularity Sesli Asistan</div>
        <div id="voiceOrbSphere" class="voice-orb" onclick="OmniApp.toggleVoiceListen()"></div>
        <div id="voiceStateText" style="font-size:12.5px;color:var(--muted);">Konuşmak için küreye dokunun (tr-TR)</div>
        <textarea id="voiceTranscriptBox" class="textarea" rows="3" placeholder="Sesiniz burada yazıya dönüşür...">${esc(S.voice.transcript)}</textarea>
        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
          <button class="btn btn-sm" onclick="OmniApp.toggleVoiceListen()">🎙️ Başlat / Durdur</button>
          <button class="btn btn-sm btn-accent" onclick="OmniApp.sendVoiceTranscript()">⚡ Aktif Role Gönder</button>
        </div>
      </div>
    `);
    toggleVoiceListen(true);
  }

  function toggleVoiceListen(forceStart) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const sphere = document.getElementById('voiceOrbSphere');
    const st = document.getElementById('voiceStateText');
    if (!SR) {
      if (st) st.textContent = '⚠️ Bu cihazda Web Speech API desteklenmiyor — metni aşağıya yazabilirsiniz.';
      return;
    }
    if (S.voice.listening && !forceStart) {
      try { S.voice.rec?.stop(); } catch (_) {}
      S.voice.listening = false;
      sphere?.classList.remove('listening');
      if (st) st.textContent = 'Duraklatıldı. Tekrar dokunabilirsiniz.';
      return;
    }
    const rec = new SR();
    rec.lang = 'tr-TR';
    rec.interimResults = true;
    rec.continuous = true;
    rec.onstart = () => {
      S.voice.listening = true;
      sphere?.classList.add('listening');
      if (st) st.textContent = '🟢 Dinliyorum — Türkçe konuşabilirsiniz...';
    };
    rec.onresult = ev => {
      let txt = '';
      for (let i = 0; i < ev.results.length; i++) txt += ev.results[i][0].transcript + ' ';
      S.voice.transcript = txt.trim();
      const box = document.getElementById('voiceTranscriptBox');
      if (box) box.value = S.voice.transcript;
    };
    rec.onerror = ev => {
      S.voice.listening = false;
      sphere?.classList.remove('listening');
      if (st) st.textContent = `Mikrofon uyarısı: ${ev.error}`;
    };
    rec.onend = () => {
      S.voice.listening = false;
      sphere?.classList.remove('listening');
    };
    S.voice.rec = rec;
    try { rec.start(); } catch (_) {}
  }

  function sendVoiceTranscript() {
    const box = document.getElementById('voiceTranscriptBox');
    const txt = (box?.value || S.voice.transcript || '').trim();
    if (!txt) { toast('Gönderilecek sesli metin yok.'); return; }
    try { S.voice.rec?.stop(); } catch (_) {}
    S.voice.listening = false;
    S.voice.transcript = '';
    closeSheet();
    goView('pulse');
    sendPrompt(txt);
  }

  /* ========================================================================
     VIEW 2: FLOW — VISUAL NODE PIPELINE BUILDER & BLUEPRINTS (8)
     ======================================================================== */
  async function loadFlowData() {
    try {
      S.automations = await apiGet('/api/automations');
      if (S.view === 'flow') renderFlow();
    } catch (_) {}
  }

  function renderFlow() {
    const pane = document.getElementById('view-flow');
    const sub = S.sub.flow || 'active';
    const autos = S.automations.automations || [];
    const presets = S.automations.presets || [];
    const runs = S.automations.recent_runs || [];

    let body = '';
    if (sub === 'active') {
      body = `
        <div class="bento-grid">
          <div class="card">
            <div class="card-title"><span>🤖 Aktif Otomasyon & Zincirler (${autos.length})</span><button class="btn btn-sm" onclick="OmniApp.loadFlowData()">↻</button></div>
            ${autos.length === 0 ? `<div style="color:var(--muted);font-size:12.5px;">Henüz kurulu akış yok. <strong>Şablonlar</strong> sekmesinden tek dokunuşla ekleyin.</div>` : autos.map(a => `
              <div style="padding:10px;border:1px solid var(--border);border-radius:12px;margin-bottom:8px;background:var(--surface-input);">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <strong>${esc(a.name)}</strong>
                  <span class="pill ${a.last_status === 'OK' ? 'pill-ok' : a.last_status === 'ERROR' ? 'pill-danger' : ''}">${esc(a.kind)} • ${esc(a.last_status)}</span>
                </div>
                <div style="font-size:11.5px;color:var(--muted);margin:4px 0 8px 0;">Her ${a.interval_minutes} dk • ${esc(a.description || a.target).slice(0, 120)}</div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button class="btn btn-sm btn-accent" onclick="OmniApp.runAutomation('${esc(a.id)}')">▶ Çalıştır</button>
                  <button class="btn btn-sm" onclick="OmniApp.toggleAutomation('${esc(a.id)}', ${!a.enabled})">${a.enabled ? '⏸ Durdur' : '▶ Aç'}</button>
                  <button class="btn btn-sm btn-danger" onclick="OmniApp.deleteAutomation('${esc(a.id)}')">🗑️</button>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="card">
            <div class="card-title"><span>📜 Son Yürütme & Düğüm İzleri</span></div>
            ${runs.length === 0 ? `<div style="color:var(--muted);font-size:12.5px;">Henüz çalışma geçmişi yok.</div>` : runs.slice(0, 8).map(rn => `
              <details class="step-item" style="margin-bottom:7px;">
                <summary>
                  <span>${rn.ok ? '✅' : '❌'} ${esc(rn.name)}</span>
                  <span style="font-size:11px;color:var(--muted);">${rn.duration_sec}s</span>
                </summary>
                <pre>${esc(rn.summary)}${rn.step_traces ? '\n\n--- Düğüm İzleri ---\n' + JSON.stringify(rn.step_traces, null, 2) : ''}</pre>
              </details>
            `).join('')}
          </div>
        </div>
      `;
    } else if (sub === 'presets') {
      body = `
        <div class="bento-grid">
          ${presets.map(p => `
            <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <strong>${esc(p.name)}</strong>
                  <span class="pill">${esc(p.kind)}</span>
                </div>
                <div style="font-size:12px;color:var(--muted);margin-top:6px;">${esc(p.description)}</div>
              </div>
              <button class="btn btn-sm btn-accent" onclick="OmniApp.installPresetAuto('${esc(p.id)}')">➕ Akışı Kur (Her ${p.interval_minutes} dk)</button>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      body = `
        <div class="bento-grid">
          <div class="card">
            <div class="card-title"><span>🔗 Görsel Çok-Adımlı İş Akışı Tasarımcısı (n8n / Shortcuts)</span></div>
            <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;">
              <input id="chainNameInput" class="input" placeholder="Akış Adı (örn. Gece Sistem & APK Gözcüsü)" value="🚀 Çoklu Sistem & Telegram Zinciri" />
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                <label style="font-size:12px;color:var(--muted);">Periyot (dk)
                  <input id="chainIntInput" type="number" class="input" style="width:110px;margin-top:3px;" value="120" min="1" />
                </label>
                <label style="font-size:12px;display:flex;align-items:center;gap:6px;margin-top:14px;">
                  <input id="chainTgChk" type="checkbox" checked /> Telegram'a Bildir
                </label>
              </div>
            </div>
            <div class="node-chain">
              ${S.chainDraft.map((st, idx) => `
                ${idx > 0 ? '<div class="node-wire"></div>' : ''}
                <div class="node-card">
                  <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:5px;">
                    <div style="display:flex;gap:6px;align-items:center;">
                      <span class="pill">#${idx + 1}</span>
                      <select class="select" style="padding:5px 8px;font-size:12px;" onchange="OmniApp.updateChainStep(${idx}, 'type', this.value)">
                        ${STEP_TYPES.map(t => `<option value="${t.type}" ${t.type === st.type ? 'selected' : ''}>${t.label}</option>`).join('')}
                      </select>
                    </div>
                    <input class="input" style="padding:6px 9px;font-size:12px;" placeholder="Hedef / Komut ({{prev}} önceki adımın çıktısıdır)"
                      value="${esc(st.target)}" onchange="OmniApp.updateChainStep(${idx}, 'target', this.value)" />
                  </div>
                  <button class="btn btn-sm btn-danger" onclick="OmniApp.removeChainStep(${idx})">✕</button>
                </div>
              `).join('')}
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
              <button class="btn btn-sm" onclick="OmniApp.addChainStep()">+ Düğüm Ekle</button>
              <button class="btn btn-sm btn-accent" onclick="OmniApp.saveWorkflowChain()">💾 Zinciri Kaydet & Etkinleştir</button>
            </div>
          </div>
        </div>
      `;
    }

    pane.innerHTML = `
      <div class="wrap-inner">
        <div class="seg-bar">
          <button class="seg-btn ${sub === 'active' ? 'active' : ''}" onclick="OmniApp.goView('flow', 'active')">⚡ Aktif & Geçmiş</button>
          <button class="seg-btn ${sub === 'presets' ? 'active' : ''}" onclick="OmniApp.goView('flow', 'presets')">📦 Şablonlar (${presets.length || 8})</button>
          <button class="seg-btn ${sub === 'builder' ? 'active' : ''}" onclick="OmniApp.goView('flow', 'builder')">🔗 Görsel Zincir Kur</button>
        </div>
        ${body}
      </div>
    `;
  }

  function updateChainStep(idx, key, val) {
    if (!S.chainDraft[idx]) return;
    S.chainDraft[idx][key] = val;
    if (key === 'type') {
      const def = STEP_TYPES.find(t => t.type === val);
      if (def) {
        S.chainDraft[idx].label = def.label.replace(/^[^ ]+ /, '');
        if (!S.chainDraft[idx].target && def.placeholder) S.chainDraft[idx].target = def.placeholder;
      }
      renderFlow();
    }
  }
  function addChainStep() {
    S.chainDraft.push({ label: 'AI Analiz', type: 'ai_analyze', target: 'Özetle: {{prev}}' });
    renderFlow();
  }
  function removeChainStep(idx) {
    if (S.chainDraft.length <= 1) return;
    S.chainDraft.splice(idx, 1);
    renderFlow();
  }
  async function saveWorkflowChain() {
    const name = document.getElementById('chainNameInput')?.value.trim() || 'Görsel Zincir';
    const interval = parseInt(document.getElementById('chainIntInput')?.value || '120', 10);
    const tg = !!document.getElementById('chainTgChk')?.checked;
    try {
      const r = await apiPost('/api/automations/chain', { name, interval_minutes: interval, notify_telegram: tg, steps: S.chainDraft });
      if (!r.ok) throw new Error(r.error);
      toast('✅ Görsel iş akışı zinciri kaydedildi!');
      S.sub.flow = 'active';
      await loadFlowData();
    } catch (e) { toast(`Hata: ${e.message}`); }
  }
  async function installPresetAuto(id) {
    try {
      await apiPost('/api/automations/preset', { preset_id: id });
      toast('✅ Şablon kuruldu.');
      S.sub.flow = 'active';
      await loadFlowData();
    } catch (e) { toast(`Hata: ${e.message}`); }
  }
  async function runAutomation(id) {
    toast('⏳ İş akışı yürütülüyor...');
    try {
      const r = await apiPost('/api/automations/run', { id });
      toast(r.run?.ok ? '✅ Tamamlandı!' : '⚠️ Uyarılarla bitti.');
      await loadFlowData();
    } catch (e) { toast(`Hata: ${e.message}`); }
  }
  async function toggleAutomation(id, en) {
    await apiPost('/api/automations/toggle', { id, enabled: en });
    await loadFlowData();
  }
  async function deleteAutomation(id) {
    await apiPost('/api/automations/delete', { id });
    await loadFlowData();
  }

  /* ========================================================================
     VIEW 3: MCP & ARAÇLAR — SMITHERY CATALOG + 17 TOOLS + TERMINAL + FILES
     ======================================================================== */
  async function loadMcpData() {
    try {
      const [srv, cat] = await Promise.all([apiGet('/api/mcp/servers'), apiGet('/api/mcp/catalog')]);
      S.mcpServers = srv.servers || {};
      S.mcpCatalog = cat.presets || [];
      if (!S.wsData) {
        S.wsData = await apiGet('/api/workspace/list');
        S.wsDir = S.wsData.base_dir || '';
      }
      if (S.view === 'mcp') renderMcp();
    } catch (_) {}
  }

  function renderMcp() {
    const pane = document.getElementById('view-mcp');
    const sub = S.sub.mcp || 'hub';
    const srvs = S.mcpServers || {};
    const srvKeys = Object.keys(srvs);

    let body = '';
    if (sub === 'hub') {
      body = `
        <div class="bento-grid">
          <div class="card">
            <div class="card-title"><span>🔌 Bağlı MCP Sunucuları (${srvKeys.length})</span><button class="btn btn-sm" onclick="OmniApp.loadMcpData()">↻</button></div>
            ${srvKeys.map(k => {
              const s = srvs[k];
              return `
                <div style="padding:10px;border:1px solid var(--border);border-radius:12px;margin-bottom:8px;background:var(--surface-input);">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <strong>${esc(k)}</strong>
                    <span class="pill pill-ok">${esc(s.transport || (s.url ? 'http' : 'stdio'))}</span>
                  </div>
                  <div style="font-size:11.5px;color:var(--muted);margin:4px 0 8px 0;">${esc(s.description || s.url || s.command)}</div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    <button class="btn btn-sm btn-accent" onclick="OmniApp.inspectMcpTools('${esc(k)}')">🔍 Araçları Keşfet</button>
                    <button class="btn btn-sm btn-danger" onclick="OmniApp.removeMcpServer('${esc(k)}')">Kaldır</button>
                  </div>
                </div>
              `;
            }).join('')}
            <div style="border-top:1px solid var(--border);padding-top:10px;margin-top:10px;">
              <div style="font-weight:700;font-size:12.5px;margin-bottom:6px;">+ Remote Streamable HTTP MCP Ekle</div>
              <div style="display:flex;flex-direction:column;gap:6px;">
                <input id="httpMcpName" class="input" placeholder="Sunucu adı (ör. remote-context)" />
                <input id="httpMcpUrl" class="input" placeholder="https://example.com/mcp" />
                <button class="btn btn-sm btn-ok" onclick="OmniApp.addHttpMcp()">🌐 HTTP MCP Bağla</button>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-title"><span>🧪 MCP Canlı Playground (${esc(S.mcpActiveServer)})</span></div>
            <div id="mcpPlayArea" style="display:flex;flex-direction:column;gap:8px;">
              ${S.mcpToolsCache.length === 0 ? `<div style="font-size:12px;color:var(--muted);">Bir sunucuda "🔍 Araçları Keşfet" butonuna basın.</div>` : S.mcpToolsCache.map(t => `
                <div style="padding:8px 10px;border:1px solid var(--border);border-radius:10px;background:var(--surface-input);">
                  <div style="font-weight:700;font-size:12.5px;">⚡ ${esc(t.name)}</div>
                  <div style="font-size:11.5px;color:var(--muted);">${esc(t.description || '')}</div>
                </div>
              `).join('')}
              <input id="mcpCallToolName" class="input" placeholder="Araç adı (ör. recall_context)" />
              <textarea id="mcpCallArgs" class="textarea" rows="2" placeholder='{"query":"antigravity"}'></textarea>
              <button class="btn btn-sm btn-accent" onclick="OmniApp.runMcpPlayground()">▶ JSON-RPC 2.0 Çağır</button>
              <pre id="mcpPlayOut" class="term-out" style="min-height:90px;max-height:180px;">Hazır.</pre>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-title"><span>🛒 Küratörlü MCP Market Kataloğu (${S.mcpCatalog.length})</span></div>
          <div class="bento-grid">
            ${S.mcpCatalog.map(p => `
              <div style="padding:10px;border:1px solid var(--border);border-radius:12px;background:var(--surface-input);display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <strong>${esc(p.id)}</strong>
                    <span class="pill ${p.installed ? 'pill-ok' : ''}">${esc(p.category || 'mcp')}</span>
                  </div>
                  <div style="font-size:11.5px;color:var(--muted);margin-top:4px;">${esc(p.description)}</div>
                </div>
                <button class="btn btn-sm ${p.installed ? '' : 'btn-accent'}" onclick="OmniApp.installMcpPreset('${esc(p.id)}')">
                  ${p.installed ? '✓ Kurulu (Yenile)' : '+ Tek Tıkla Kur'}
                </button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (sub === 'tools') {
      const tls = S.tools || [];
      body = `
        <div class="card">
          <div class="card-title"><span>🛠️ Ajanın 17 Gerçek Aracı</span><span class="pill pill-ok">${tls.length} Aktif</span></div>
          <div class="bento-grid">
            ${tls.map(t => `
              <div style="padding:10px;border:1px solid var(--border);border-radius:12px;background:var(--surface-input);display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
                <div>
                  <div style="font-weight:700;font-size:13px;">⚙️ ${esc(t.name)}</div>
                  <div style="font-size:11.5px;color:var(--muted);margin-top:4px;">${esc(t.description)}</div>
                </div>
                <button class="btn btn-sm" onclick="OmniApp.quickRunToolPrompt('${esc(t.name)}')">Komutada Kullan →</button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (sub === 'term') {
      body = `
        <div class="card">
          <div class="card-title"><span>💻 Hızlı Mobil & Masaüstü Terminal</span></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <button class="chip-btn" onclick="OmniApp.execQuickTerm('git status -sb')">git status</button>
            <button class="chip-btn" onclick="OmniApp.execQuickTerm('py -m unittest tests/test_unified_v5.py')">unittest koş</button>
            <button class="chip-btn" onclick="OmniApp.execQuickTerm('Get-Process | Sort-Object CPU -Descending | Select-Object -First 8 Name,CPU')">Top CPU</button>
          </div>
          <div style="display:flex;gap:8px;margin-bottom:8px;">
            <input id="termCmdInput" class="input" placeholder="PowerShell komutu yazın..." onkeydown="if(event.key==='Enter')OmniApp.execQuickTerm()" />
            <button class="btn btn-accent" onclick="OmniApp.execQuickTerm()">Çalıştır</button>
          </div>
          <pre id="termOutBox" class="term-out">Hazır (:8765 politika korumalı yürütme).</pre>
        </div>
      `;
    } else {
      const ws = S.wsData || { roots: [], files: [], base_dir: '' };
      body = `
        <div class="bento-grid">
          <div class="card">
            <div class="card-title"><span>📂 Yetkili Çalışma Klasörleri</span></div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
              ${(ws.roots || []).map(rt => `<button class="chip-btn" onclick="OmniApp.browseDir('${esc(rt).replace(/\\/g, '\\\\')}')">${esc(rt.split('\\').pop() || rt)}</button>`).join('')}
            </div>
            <div style="max-height:320px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;">
              ${(ws.files || []).slice(0, 60).map(f => `
                <button class="chip-btn" style="text-align:left;border-radius:9px;" onclick="OmniApp.openWsFile('${esc((ws.base_dir ? ws.base_dir + '\\' : '') + f).replace(/\\/g, '\\\\')}')">📄 ${esc(f)}</button>
              `).join('')}
            </div>
          </div>
          <div class="card">
            <div class="card-title"><span>📝 Dosya Görüntüleyici & Yedekli Editör</span></div>
            <div style="font-size:11px;color:var(--muted);margin-bottom:6px;">${esc(S.wsOpenPath || 'Sol listeden bir dosya seçin.')}</div>
            <textarea id="wsEditorArea" class="textarea" rows="13" style="font-family:var(--font-mono);font-size:12px;"></textarea>
            <div style="display:flex;justify-content:flex-end;margin-top:8px;">
              <button class="btn btn-sm btn-accent" onclick="OmniApp.saveWsFile()">💾 SHA-256 Yedekli Kaydet</button>
            </div>
          </div>
        </div>
      `;
    }

    pane.innerHTML = `
      <div class="wrap-inner">
        <div class="seg-bar">
          <button class="seg-btn ${sub === 'hub' ? 'active' : ''}" onclick="OmniApp.goView('mcp', 'hub')">🔌 MCP Hub</button>
          <button class="seg-btn ${sub === 'tools' ? 'active' : ''}" onclick="OmniApp.goView('mcp', 'tools')">🛠️ 17 Araç</button>
          <button class="seg-btn ${sub === 'term' ? 'active' : ''}" onclick="OmniApp.goView('mcp', 'term')">💻 Terminal</button>
          <button class="seg-btn ${sub === 'files' ? 'active' : ''}" onclick="OmniApp.goView('mcp', 'files')">📂 Dosyalar</button>
        </div>
        ${body}
      </div>
    `;
  }

  async function inspectMcpTools(server) {
    S.mcpActiveServer = server;
    toast(`⏳ ${server} tools/list sorgulanıyor...`);
    try {
      const r = await apiPost('/api/mcp/call', { server, method: 'tools/list', params: {} });
      S.mcpToolsCache = r.result?.tools || [];
      renderMcp();
      const out = document.getElementById('mcpPlayOut');
      if (out) out.textContent = JSON.stringify(r, null, 2);
    } catch (e) { toast(`Hata: ${e.message}`); }
  }
  async function runMcpPlayground() {
    const toolName = document.getElementById('mcpCallToolName')?.value.trim();
    const rawArgs = document.getElementById('mcpCallArgs')?.value.trim() || '{}';
    const out = document.getElementById('mcpPlayOut');
    try {
      const args = JSON.parse(rawArgs);
      const r = await apiPost('/api/mcp/call', { server: S.mcpActiveServer, method: 'tools/call', params: { name: toolName, arguments: args } });
      if (out) out.textContent = JSON.stringify(r, null, 2);
    } catch (e) { if (out) out.textContent = `Hata: ${e.message}`; }
  }
  async function addHttpMcp() {
    const name = document.getElementById('httpMcpName')?.value.trim();
    const url = document.getElementById('httpMcpUrl')?.value.trim();
    try {
      const r = await apiPost('/api/mcp/add_http', { name, url });
      if (!r.ok) throw new Error(r.error);
      toast(`✅ HTTP MCP eklendi: ${name}`);
      await loadMcpData();
    } catch (e) { toast(`Hata: ${e.message}`); }
  }
  async function removeMcpServer(name) {
    await apiPost('/api/mcp/remove', { name });
    await loadMcpData();
  }
  async function installMcpPreset(id) {
    const r = await apiPost('/api/mcp/install_preset', { preset_id: id });
    toast(r.ok ? `✅ Kuruldu: ${id}` : `Hata: ${r.error}`);
    await loadMcpData();
  }
  function quickRunToolPrompt(tname) {
    goView('pulse');
    setTimeout(() => {
      const inp = document.getElementById('pulseInput');
      if (inp) { inp.value = `${tname} aracını kullanarak `; inp.focus(); }
    }, 50);
  }
  async function execQuickTerm(presetCmd) {
    const inp = document.getElementById('termCmdInput');
    const cmd = presetCmd || (inp?.value || '').trim();
    if (!cmd) return;
    if (inp && presetCmd) inp.value = presetCmd;
    const out = document.getElementById('termOutBox');
    if (out) out.textContent = '⏳ Yürütülüyor...';
    try {
      const r = await apiPost('/api/workspace/exec', { command: cmd, shell: 'powershell' });
      if (out) out.textContent = `[Exit ${r.exitCode}]\n${r.stdout || ''}${r.stderr ? '\n[STDERR]\n' + r.stderr : ''}`;
    } catch (e) { if (out) out.textContent = `Hata: ${e.message}`; }
  }
  async function browseDir(dirPath) {
    try {
      S.wsData = await apiGet(`/api/workspace/list?dir=${encodeURIComponent(dirPath)}`);
      S.wsDir = dirPath;
      renderMcp();
    } catch (e) { toast(`Hata: ${e.message}`); }
  }
  async function openWsFile(fp) {
    try {
      const r = await apiPost('/api/workspace/read', { path: fp });
      if (!r.ok) throw new Error(r.error);
      S.wsOpenPath = r.path;
      renderMcp();
      const ta = document.getElementById('wsEditorArea');
      if (ta) ta.value = r.content || '';
    } catch (e) { toast(`Hata: ${e.message}`); }
  }
  async function saveWsFile() {
    if (!S.wsOpenPath) return;
    const content = document.getElementById('wsEditorArea')?.value ?? '';
    try {
      const r = await apiPost('/api/workspace/write', { path: S.wsOpenPath, content });
      toast(r.ok ? '✅ Dosya SHA-256 yedekle kaydedildi.' : `Hata: ${r.error}`);
    } catch (e) { toast(`Hata: ${e.message}`); }
  }

  /* ========================================================================
     VIEW 4: MISSION CONTROL — RADAR, APPROVALS, EDGE 7/24 & BACKUPS
     ======================================================================== */
  async function loadMissionData() {
    await Promise.allSettled([
      refreshApprovals(),
      (async () => { try { S.edgeStatus = await apiGet('/api/edge/status'); } catch (_) {} })(),
      (async () => { try { S.posture = await apiGet('/api/cyber/posture'); } catch (_) {} })(),
      (async () => { try { S.hardware = await apiGet('/api/hardware/census'); } catch (_) {} })(),
      (async () => { try { S.backups = (await apiGet('/api/backups')).backups || []; } catch (_) {} })(),
      (async () => { try { S.tgModes = await apiGet('/api/telegram/modes'); } catch (_) {} })(),
    ]);
    if (S.view === 'mission') renderMission();
  }

  function renderMission() {
    const pane = document.getElementById('view-mission');
    const t = S.telemetry || {};
    const edge = S.edgeStatus?.edge || {};
    const post = S.posture || {};

    pane.innerHTML = `
      <div class="wrap-inner">
        ${S.approvals.length ? `
          <div class="approval-card">
            <div style="font-weight:800;font-size:14px;color:#fbbf24;margin-bottom:6px;">🛡️ Bekleyen İnsan Onayları (${S.approvals.length})</div>
            ${S.approvals.map(a => `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-top:1px solid rgba(255,255,255,.1);">
                <div><strong>${esc(a.tool)}</strong> — <span style="font-size:12px;color:var(--muted);">${esc(a.reason)}</span></div>
                <div style="display:flex;gap:6px;">
                  <button class="btn btn-sm btn-ok" onclick="OmniApp.resolveApproval('${esc(a.id)}', true)">Onayla</button>
                  <button class="btn btn-sm btn-danger" onclick="OmniApp.resolveApproval('${esc(a.id)}', false)">Reddet</button>
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <div class="bento-4">
          <div class="card">
            <div class="stat-lbl">CPU Yükü</div>
            <div class="stat-val">%${t.cpu_pct ?? '--'}</div>
            <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, t.cpu_pct || 0)}%"></div></div>
          </div>
          <div class="card">
            <div class="stat-lbl">Bellek (RAM)</div>
            <div class="stat-val">%${t.ram_pct ?? '--'}</div>
            <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, t.ram_pct || 0)}%;background:var(--purple);"></div></div>
          </div>
          <div class="card">
            <div class="stat-lbl">Açık Portlar</div>
            <div class="stat-val">${post.total_listening_ports ?? '--'}</div>
            <div style="font-size:11px;color:var(--muted);">SAST: ${post.core_sast_findings ?? 0}</div>
          </div>
          <div class="card">
            <div class="stat-lbl">Cloudflare Edge</div>
            <div class="stat-val">${edge.d1_bound ? '🟢 7/24' : '—'}</div>
            <div style="font-size:11px;color:var(--muted);">GitHub dk: ${edge.github_actions_minutes_used ?? 0}</div>
          </div>
        </div>

        <div class="bento-grid">
          <div class="card">
            <div class="card-title"><span>🛰️ Cloudflare Edge 7/24 & Telegram</span><button class="btn btn-sm" onclick="OmniApp.loadMissionData()">↻</button></div>
            <div style="font-size:12px;color:var(--muted);line-height:1.65;margin-bottom:10px;">
              • Worker: <code>${esc(S.edgeStatus?.worker_url || EDGE_URL)}</code><br>
              • KV: <strong>${edge.kv_bound ? 'Bağlı' : '?'}</strong> | D1: <strong>${edge.d1_bound ? 'Bağlı' : '?'}</strong> | Tünel: <strong>${edge.pc_tunnel_active ? esc(S.edgeStatus?.local_tunnel?.tunnel_url || 'Aktif') : 'Beklemede'}</strong>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-sm btn-accent" onclick="OmniApp.drainEdgeInbox()">📥 Çevrimdışı D1 Mesajlarını Çek</button>
              <button class="btn btn-sm btn-ok" onclick="OmniApp.testEdgeTrigger()">⚡ Edge AI → Telegram Test</button>
            </div>
          </div>

          <div class="card">
            <div class="card-title"><span>🕰️ Zaman Makinesi (_backup Geri Yükleme)</span></div>
            ${S.backups.length === 0 ? `<div style="font-size:12px;color:var(--muted);">Henüz yedek kaydı yok.</div>` : S.backups.slice(0, 5).map(b => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px solid var(--border);font-size:12px;">
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(b.source_path?.split('\\').pop() || b.id)}</span>
                <button class="btn btn-sm" onclick="OmniApp.restoreBackup('${esc(b.id)}')">↩️ Geri Al</button>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  async function drainEdgeInbox() {
    try {
      const r = await apiPost('/api/edge/drain', {});
      toast(r.ok ? `✅ D1 gelen kutusundan ${r.drained_new_count} yeni mesaj çekildi.` : `Hata: ${r.error}`);
    } catch (e) { toast(`Hata: ${e.message}`); }
  }
  async function testEdgeTrigger() {
    try {
      const r = await apiPost('/api/edge/trigger', { bot_role: 'work', text: 'OMNI-NEXUS v7.0 Singularity Edge Testi', run_ai: true });
      toast(r.ok ? '✅ Edge AI yanıtı Telegrama iletildi!' : `Hata: ${r.error}`);
    } catch (e) { toast(`Hata: ${e.message}`); }
  }
  async function restoreBackup(id) {
    const r = await apiPost('/api/backups/restore', { backup_id: id });
    toast(r.ok ? '✅ Dosya yedeğinden geri yüklendi.' : `Hata: ${r.error}`);
  }

  /* ========================================================================
     VIEW 5: VAULT — GÖREVLER, NOTLAR, MAKRolar, HAFIZA & TEMA/POLİTİKA
     ======================================================================== */
  async function loadVaultData() {
    await Promise.allSettled([
      (async () => { try { S.vault = await apiGet('/api/vault'); } catch (_) {} })(),
      (async () => { try { S.memFacts = (await apiGet('/api/memory/query?q=&history=1')).facts || []; } catch (_) {} })(),
      (async () => { try { S.policy = (await apiGet('/api/policy')).policy; } catch (_) {} })(),
    ]);
    if (S.view === 'vault') renderVault();
  }

  function renderVault() {
    const pane = document.getElementById('view-vault');
    const sub = S.sub.vault || 'tasks';
    const tasks = S.vault.tasks || [];
    const notes = S.vault.notes || [];
    const macros = S.vault.macros || [];

    let body = '';
    if (sub === 'tasks') {
      body = `
        <div class="bento-grid">
          <div class="card">
            <div class="card-title"><span>✅ Asistan Görevleri (${tasks.filter(t => !t.done).length} açık)</span></div>
            <div style="display:flex;gap:6px;margin-bottom:10px;">
              <input id="vaultTaskInp" class="input" placeholder="Yeni görev ekle..." onkeydown="if(event.key==='Enter')OmniApp.addVaultTask()" />
              <select id="vaultTaskPrio" class="select" style="width:98px;"><option value="high">Acil</option><option value="normal" selected>Normal</option><option value="low">Düşük</option></select>
              <button class="btn btn-accent" onclick="OmniApp.addVaultTask()">+</button>
            </div>
            ${tasks.length === 0 ? `<div style="font-size:12px;color:var(--muted);">Henüz görev yok.</div>` : tasks.map(t => `
              <div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid var(--border);">
                <input type="checkbox" ${t.done ? 'checked' : ''} onchange="OmniApp.toggleVaultTask('${esc(t.id)}')" />
                <span style="flex:1;font-size:13px;${t.done ? 'text-decoration:line-through;color:var(--muted);' : ''}">${esc(t.title)}</span>
                <span class="pill ${t.priority === 'high' ? 'pill-danger' : ''}">${esc(t.priority)}</span>
                <button class="btn btn-sm" onclick="OmniApp.deleteVaultTask('${esc(t.id)}')">✕</button>
              </div>
            `).join('')}
          </div>

          <div class="card">
            <div class="card-title"><span>⚡ Tek-Dokunuş Mobil Makrolar</span></div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;">
              ${macros.map(m => `
                <button class="mission-card" onclick="OmniApp.runMacro('${esc(m.kind)}', '${esc(m.command).replace(/'/g, "\\'")}')">
                  <div class="mission-card-t">${esc(m.label)}</div>
                  <div class="mission-card-d">${esc(m.command)}</div>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    } else if (sub === 'notes') {
      body = `
        <div class="bento-grid">
          <div class="card">
            <div class="card-title"><span>📝 Hızlı Not & Kalıcı Hafıza Ekle</span></div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              <input id="vaultNoteTitle" class="input" placeholder="Not Başlığı" />
              <textarea id="vaultNoteBody" class="textarea" rows="4" placeholder="İçerik..."></textarea>
              <button class="btn btn-accent" onclick="OmniApp.addVaultNote()">💾 Kasaya Kaydet</button>
            </div>
          </div>
          <div class="card">
            <div class="card-title"><span>📚 Kayıtlı Notlar (${notes.length})</span></div>
            ${notes.length === 0 ? `<div style="font-size:12px;color:var(--muted);">Henüz not yok.</div>` : notes.map(n => `
              <div style="padding:9px;border:1px solid var(--border);border-radius:11px;margin-bottom:8px;background:var(--surface-input);">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong>${esc(n.title)}</strong>
                  <button class="btn btn-sm btn-danger" onclick="OmniApp.deleteVaultNote('${esc(n.id)}')">✕</button>
                </div>
                <div style="font-size:12px;color:var(--muted);margin-top:4px;white-space:pre-wrap;">${esc(n.body)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (sub === 'keys') {
      const cBase = localStorage.getItem('omni_v6_api_base') || '';
      const cEdge = localStorage.getItem('omni_v7_worker_url') || EDGE_URL;
      const cTok = localStorage.getItem('omni_v6_token') || '';
      const cGem = localStorage.getItem('omni_v7_gemini_key') || '';
      const cGhPat = localStorage.getItem('omni_v7_github_pat') || '';
      const cGhOwner = localStorage.getItem('omni_v7_github_owner') || 'Fariqo';
      const cGhRepo = localStorage.getItem('omni_v7_github_repo') || 'Fariqo/omni-studio-apk';
      const cTgWork = localStorage.getItem('omni_v7_tg_work') || '';
      const cTgHome = localStorage.getItem('omni_v7_tg_home') || '';
      const cUid = localStorage.getItem('omni_v7_user_id') || '';

      body = `
        <div class="bento-grid">
          <div class="card">
            <div class="card-title"><span>⚡ Otomatik Eşitleme (PC • Edge 7/24 • .env)</span></div>
            <div style="font-size:12px;color:var(--muted);margin-bottom:10px;">
              Telefonda uzun anahtar yazmadan tüm <strong>Gemini API, GitHub PAT, Telegram Token, User ID ve Sunucu</strong> ayarlarını tek dokunuşla çekin:
            </div>
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div style="padding:10px;border:1px solid var(--border);border-radius:12px;background:var(--surface-input);">
                <div style="font-weight:700;font-size:12.5px;margin-bottom:6px;">1️⃣ 6-Haneli Eşleştirme Kodu (En Kolay — TV / WhatsApp Web Tarzı)</div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                  <input id="pairPinInput" class="input" style="max-width:155px;letter-spacing:3px;font-weight:800;text-align:center;" maxlength="7" placeholder="482-915" />
                  <button class="btn btn-sm btn-accent" onclick="OmniApp.claimPairPinFromEdge()">🔗 Kodu Eşleştir & Doldur</button>
                  <button class="btn btn-sm btn-ok" onclick="OmniApp.generatePairPinOnPc()">🔢 PC'de Yeni Kod Üret</button>
                </div>
                <div id="pairPinOut" style="font-size:12px;color:var(--role-accent);margin-top:6px;font-weight:700;"></div>
              </div>

              <div style="padding:10px;border:1px solid var(--border);border-radius:12px;background:var(--surface-input);">
                <div style="font-weight:700;font-size:12.5px;margin-bottom:6px;">2️⃣ Master Token ile PC Kapalıyken Bile Bulut Kasasından Çek</div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button class="btn btn-sm btn-accent" onclick="OmniApp.pullVaultFromEdge()">🛰️ Edge Kasasından Otomatik Çek</button>
                  <button class="btn btn-sm" onclick="OmniApp.pullVaultFromPc()">💻 Açık PC'den Çek</button>
                </div>
              </div>

              <div style="padding:10px;border:1px solid var(--border);border-radius:12px;background:var(--surface-input);">
                <div style="font-weight:700;font-size:12.5px;margin-bottom:6px;">3️⃣ Akıllı .env / JSON Yapıştır & Dosyadan İçe Aktar</div>
                <textarea id="envPasteBox" class="textarea" rows="2" style="font-family:var(--font-mono);font-size:11.5px;" placeholder='GEMINI_API_KEY="..."\nGITHUB_PERSONAL_ACCESS_TOKEN="ghp_..."'></textarea>
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
                  <button class="btn btn-sm btn-ok" onclick="OmniApp.parseEnvPasteToInputs()">📋 Yapıştırılandan Otomatik Doldur</button>
                  <label class="btn btn-sm" style="cursor:pointer;">📂 .env / .json Seç<input type="file" accept=".env,.json,.txt" style="display:none;" onchange="OmniApp.importEnvFile(this)" /></label>
                  <button class="btn btn-sm" onclick="OmniApp.exportCredsJson()">📤 Yedek İndir (.json)</button>
                </div>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-title">
              <span>✍️ Manuel API, Token, ID & GitHub Girişi</span>
              <button class="btn btn-sm" onclick="OmniApp.toggleCredSecretVis()">👁️ Göster/Gizle</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              <label style="font-size:11.5px;color:var(--muted);">🔑 COMMANDER_TOKEN (Master & Edge Admin Anahtarı)
                <input id="ck_commander" class="input cred-sec" type="password" value="${esc(cTok)}" placeholder="Komutan erişim anahtarı" />
              </label>
              <label style="font-size:11.5px;color:var(--muted);">✨ GEMINI_API_KEY (Doğrudan Mobil Gemini AI)
                <input id="ck_gemini" class="input cred-sec" type="password" value="${esc(cGem)}" placeholder="AIza... veya AQ..." />
              </label>
              <label style="font-size:11.5px;color:var(--muted);">🐙 GITHUB_PERSONAL_ACCESS_TOKEN (Doğrudan Mobil GitHub & APK Build)
                <input id="ck_gh_pat" class="input cred-sec" type="password" value="${esc(cGhPat)}" placeholder="ghp_... veya github_pat_..." />
              </label>
              <div style="display:grid;grid-template-columns:1fr 1.4fr;gap:8px;">
                <label style="font-size:11.5px;color:var(--muted);">👤 GitHub Kullanıcı / Org
                  <input id="ck_gh_owner" class="input" value="${esc(cGhOwner)}" placeholder="Fariqo" />
                </label>
                <label style="font-size:11.5px;color:var(--muted);">📦 Varsayılan GitHub Repo
                  <input id="ck_gh_repo" class="input" value="${esc(cGhRepo)}" placeholder="Fariqo/omni-studio-apk" />
                </label>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <label style="font-size:11.5px;color:var(--muted);">🤖 Telegram Bot Token (İş / Ana)
                  <input id="ck_tg_work" class="input cred-sec" type="password" value="${esc(cTgWork)}" placeholder="123456:AAF..." />
                </label>
                <label style="font-size:11.5px;color:var(--muted);">🏠 Telegram Bot Token (Ev / Yedek)
                  <input id="ck_tg_home" class="input cred-sec" type="password" value="${esc(cTgHome)}" placeholder="123456:AAE..." />
                </label>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1.4fr;gap:8px;">
                <label style="font-size:11.5px;color:var(--muted);">🆔 Telegram AUTHORIZED_USER_ID
                  <input id="ck_uid" class="input" value="${esc(cUid)}" placeholder="624516644" />
                </label>
                <label style="font-size:11.5px;color:var(--muted);">💻 PC / Tünel URL (:8765)
                  <input id="ck_pc_base" class="input" value="${esc(cBase)}" placeholder="http://10.53.0.105:8765" />
                </label>
              </div>
              <label style="font-size:11.5px;color:var(--muted);">🛰️ Cloudflare Edge Worker URL
                <input id="ck_worker" class="input" value="${esc(cEdge)}" placeholder="${EDGE_URL}" />
              </label>

              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
                <button class="btn btn-accent" onclick="OmniApp.saveAllCredInputs()">💾 Kaydet & Senkronla</button>
                <button class="btn btn-ok" onclick="OmniApp.testAllCredsLive()">🧪 Tüm Anahtarları Canlı Test Et</button>
              </div>
              <pre id="credDiagBox" class="term-out" style="min-height:66px;max-height:170px;margin:4px 0 0 0;">Hazır — Kaydet veya Canlı Test Et tuşuna basın.</pre>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-title"><span>🐙 Doğrudan Mobil GitHub & Telegram Kontrolü (PC Kapalıyken Bile Çalışır)</span></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <button class="btn btn-sm btn-accent" onclick="OmniApp.directGithubRepos()">📚 Repolarımı Listele</button>
            <button class="btn btn-sm" onclick="OmniApp.directGithubRuns()">🔍 Son APK/EXE Build Durumu</button>
            <button class="btn btn-sm btn-ok" onclick="OmniApp.directGithubDispatchBuild()">🚀 Telefondan Yeni APK Derlemesi Başlat</button>
            <button class="btn btn-sm" onclick="OmniApp.directTelegramPing()">✈️ Doğrudan Telegram Test Mesajı At</button>
          </div>
          <pre id="directGhOut" class="term-out" style="min-height:80px;max-height:220px;margin:0;">GitHub / Telegram doğrudan mobil işlemler için yukarıdaki butonları kullanın.</pre>
        </div>
      `;
    } else {
      const curTheme = localStorage.getItem('omni_v6_theme') || 'dark';
      body = `
        <div class="bento-grid">
          <div class="card">
            <div class="card-title"><span>🎨 Görünüm & Tema</span></div>
            <div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:12px;">
              ${[['dark', '🌌 Obsidian'], ['aurora', '🔮 Aurora'], ['oled', '🖤 Pure OLED'], ['crt', '📟 Retro CRT'], ['light', '☀️ Porcelain']].map(([val, lbl]) => `
                <button class="btn btn-sm ${curTheme === val ? 'btn-accent' : ''}" onclick="OmniApp.applyTheme('${val}');OmniApp.renderVault();">${lbl}</button>
              `).join('')}
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-sm btn-accent" onclick="OmniApp.goView('vault','keys')">🔑 API, Token & GitHub Ayarları</button>
              <button class="btn btn-sm" onclick="OmniApp.openServerModal()">🔌 Hızlı Sunucu / Tünel</button>
            </div>
          </div>
          <div class="card">
            <div class="card-title"><span>🔒 Otonomi Politikası & Zamansal Hafıza</span></div>
            <div style="font-size:12px;color:var(--muted);margin-bottom:8px;">
              Kayıtlı zamansal olgu sayısı: <strong>${S.memFacts.length}</strong><br>
              Dış e-posta/push için onay kalkanı: <strong>${S.policy?.require_approval_external_comms ? 'Açık' : 'Kapalı'}</strong>
            </div>
            <div style="display:flex;gap:6px;">
              <input id="factSubj" class="input" placeholder="Özne" />
              <input id="factVal" class="input" placeholder="Olgu / Karar" />
              <button class="btn btn-sm btn-accent" onclick="OmniApp.saveTemporalFact()">Ekle</button>
            </div>
          </div>
        </div>
      `;
    }

    pane.innerHTML = `
      <div class="wrap-inner">
        <div class="seg-bar">
          <button class="seg-btn ${sub === 'keys' ? 'active' : ''}" onclick="OmniApp.goView('vault', 'keys')">🔑 API & GitHub</button>
          <button class="seg-btn ${sub === 'tasks' ? 'active' : ''}" onclick="OmniApp.goView('vault', 'tasks')">✅ Görevler & Makro</button>
          <button class="seg-btn ${sub === 'notes' ? 'active' : ''}" onclick="OmniApp.goView('vault', 'notes')">📝 Not Kasası</button>
          <button class="seg-btn ${sub === 'prefs' ? 'active' : ''}" onclick="OmniApp.goView('vault', 'prefs')">⚙️ Tema & Kalkan</button>
        </div>
        ${body}
      </div>
    `;
  }

  async function addVaultTask() {
    const inp = document.getElementById('vaultTaskInp');
    const pr = document.getElementById('vaultTaskPrio')?.value || 'normal';
    const title = (inp?.value || '').trim();
    if (!title) return;
    await apiPost('/api/vault/task', { action: 'add', title, priority: pr });
    inp.value = '';
    await loadVaultData();
  }
  async function toggleVaultTask(id) {
    await apiPost('/api/vault/task', { action: 'toggle', id });
    await loadVaultData();
  }
  async function deleteVaultTask(id) {
    await apiPost('/api/vault/task', { action: 'delete', id });
    await loadVaultData();
  }
  async function addVaultNote() {
    const title = document.getElementById('vaultNoteTitle')?.value.trim();
    const body = document.getElementById('vaultNoteBody')?.value.trim();
    if (!title && !body) return;
    await apiPost('/api/vault/note', { action: 'add', title, body });
    toast('📝 Not kaydedildi.');
    await loadVaultData();
  }
  async function deleteVaultNote(id) {
    await apiPost('/api/vault/note', { action: 'delete', id });
    await loadVaultData();
  }
  function runMacro(kind, cmd) {
    if (kind === 'edge' && cmd === 'POST:/api/edge/drain') {
      drainEdgeInbox();
    } else {
      goView('pulse');
      sendPrompt(cmd);
    }
  }
  async function saveTemporalFact() {
    const subject = document.getElementById('factSubj')?.value.trim();
    const object_val = document.getElementById('factVal')?.value.trim();
    if (!subject || !object_val) return;
    await apiPost('/api/memory/fact', { subject, predicate: 'kullanici_karari', object_val });
    toast('🧠 Zamansal hafızaya eklendi.');
    await loadVaultData();
  }

  /* ========================================================================
     SHEET / PALETTE / SERVER MODAL CONTROLS
     ======================================================================== */
  function openSheet(html) {
    const b = document.getElementById('sheetBackdrop');
    const body = document.getElementById('sheetBody');
    if (body) body.innerHTML = html;
    b?.classList.add('open');
  }
  function closeSheet() {
    document.getElementById('sheetBackdrop')?.classList.remove('open');
  }

  function openServerModal() {
    const m = document.getElementById('serverModal');
    if (!m) return;
    document.getElementById('srvBaseInput').value = localStorage.getItem('omni_v6_api_base') || (IS_STANDALONE ? 'http://127.0.0.1:8765' : '');
    document.getElementById('srvTokenInput').value = localStorage.getItem('omni_v6_token') || '';
    document.getElementById('srvTestStatus').textContent = IS_STANDALONE
      ? 'APK / Mobil Mod: Yerel PC, Cloudflare Tüneli veya sadece COMMANDER_TOKEN ile Edge 7/24 kullanın.'
      : 'Yerel (:8765) bağlı.';
    m.classList.add('open');
  }
  function closeServerModal() { document.getElementById('serverModal')?.classList.remove('open'); }
  async function saveAndTestServer() {
    const base = (document.getElementById('srvBaseInput').value || '').trim().replace(/\/+$/, '');
    const tok = (document.getElementById('srvTokenInput').value || '').trim();
    if (base) localStorage.setItem('omni_v6_api_base', base); else localStorage.removeItem('omni_v6_api_base');
    if (tok) localStorage.setItem('omni_v6_token', tok); else localStorage.removeItem('omni_v6_token');
    const st = document.getElementById('srvTestStatus');
    st.textContent = '⏳ Test ediliyor...';
    try {
      const r = await apiGet('/api/ping');
      st.textContent = `✅ Bağlandı (${r.engine})!`;
      toast('✅ Sunucu bağlantısı doğrulandı.');
      closeServerModal();
      bootData();
    } catch (e) {
      st.textContent = `❌ PC sunucusuna ulaşılamadı (${e.message}). Edge yedek mod aktif kalır.`;
    }
  }

  function openPalette() {
    document.getElementById('cmdPalette')?.classList.add('open');
    filterPalette('');
    setTimeout(() => document.getElementById('cmdSearchInput')?.focus(), 40);
  }
  function closePalette() { document.getElementById('cmdPalette')?.classList.remove('open'); }
  function filterPalette(q) {
    const list = document.getElementById('cmdList');
    if (!list) return;
    const views = NAV_DEFS.map((v, i) => ({
      title: `Ekran: ${v.label}`,
      sub: `Alt+K / Ctrl+${i + 1}`,
      action: () => goView(v.key),
    }));
    const roles = S.roles.map(r => ({
      title: `${r.icon} Rol: ${r.name}`,
      sub: `${r.category_label} • ${r.badge}`,
      action: () => { setActiveRole(r.id); goView('pulse'); },
    }));
    const extra = [
      { title: '🔑 API, Token, ID & GitHub Ayarları', sub: '6 haneli otomatik eşleştirme & manuel kasa', action: () => goView('vault', 'keys') },
      { title: '🎙️ Canlı Sesli Küreyi Aç', sub: 'Türkçe konuş & doğrudan çalıştır', action: () => openVoiceOrb() },
      { title: '🔌 Sunucu & Cloudflare Tüneli', sub: 'Bağlantı ayarları ve otomatik keşif', action: () => openServerModal() },
    ];
    const items = [...extra, ...roles, ...views].filter(it => (it.title + ' ' + it.sub).toLowerCase().includes((q || '').toLowerCase()));
    list.innerHTML = items.map((it, i) => `
      <div class="cmd-row" data-idx="${i}">
        <div><div style="font-weight:700;font-size:13px;">${esc(it.title)}</div><div style="font-size:11px;color:var(--muted);">${esc(it.sub)}</div></div>
        <span style="color:var(--muted);">↵</span>
      </div>
    `).join('');
    list.querySelectorAll('.cmd-row').forEach((el, i) => {
      el.onclick = () => { closePalette(); items[i].action(); };
    });
  }

  /* ========================================================================
     AUTOMATIC + MANUAL CREDENTIALS, 6-DIGIT PAIRING & DIRECT APK GITHUB/TG
     ======================================================================== */
  function applyBundleToStorage(b, overwriteExisting = true) {
    if (!b || typeof b !== 'object') return;
    const setIf = (lsKey, val) => {
      const clean = String(val || '').trim();
      if (!clean) return;
      if (overwriteExisting || !localStorage.getItem(lsKey)) localStorage.setItem(lsKey, clean);
    };
    const pcTarget = b.pc_tunnel_url || b.pc_lan_url || '';
    if (IS_STANDALONE && pcTarget) setIf('omni_v6_api_base', pcTarget);
    setIf('omni_v7_worker_url', b.worker_url);
    setIf('omni_v6_token', b.commander_token);
    setIf('omni_v7_gemini_key', b.gemini_api_key);
    setIf('omni_v7_github_pat', b.github_pat);
    setIf('omni_v7_github_owner', b.github_owner);
    setIf('omni_v7_github_repo', b.github_repo);
    setIf('omni_v7_tg_work', b.telegram_token_work);
    setIf('omni_v7_tg_home', b.telegram_token_home);
    setIf('omni_v7_user_id', b.authorized_user_id);
  }

  async function autoHydrateCredentials() {
    // When connected to authorized local/tunnel PC, auto-fill empty APK/browser credential slots
    try {
      const d = await apiGet('/api/credentials/bundle?reveal=1');
      if (d?.ok && d.bundle) {
        applyBundleToStorage(d.bundle, false);
      }
    } catch (_) {}
  }

  async function pullVaultFromPc() {
    try {
      const d = await apiGet('/api/credentials/bundle?reveal=1');
      if (!d.ok || !d.bundle) throw new Error(d.error || 'PC yanıt vermedi');
      applyBundleToStorage(d.bundle, true);
      toast('✅ Açık PC üzerinden tüm API, Token, ID ve GitHub ayarları çekildi!');
      renderVault();
    } catch (e) {
      toast(`❌ PC üzerinden çekilemedi: ${e.message}`);
    }
  }

  async function pullVaultFromEdge() {
    const tok = (document.getElementById('ck_commander')?.value || localStorage.getItem('omni_v6_token') || '').trim();
    const wurl = (document.getElementById('ck_worker')?.value || getWorkerUrl()).trim().replace(/\/+$/, '');
    if (!tok) { toast('Önce COMMANDER_TOKEN kutusunu doldurun veya 6 haneli eşleştirme kodu kullanın.'); return; }
    try {
      const r = await fetch(`${wurl}/vault-sync`, { headers: { 'X-Admin-Secret': tok } });
      const d = await r.json();
      if (!r.ok || !d.ok) throw new Error(d.error || `HTTP ${r.status}`);
      applyBundleToStorage(d.bundle, true);
      toast('✅ Cloudflare Edge kasasından tüm ayarlar otomatik dolduruldu!');
      renderVault();
    } catch (e) {
      toast(`❌ Edge kasa hatası: ${e.message}`);
    }
  }

  async function generatePairPinOnPc() {
    const out = document.getElementById('pairPinOut');
    if (out) out.textContent = '⏳ 6 haneli kod üretiliyor...';
    try {
      const d = await apiPost('/api/credentials/pair_create', {});
      if (!d.ok) throw new Error(d.error || 'Kod üretilemedi');
      if (out) out.textContent = `🔢 APK Eşleştirme Kodu: ${d.pin_formatted} (5 dakika geçerli — telefona girin)`;
      toast(`🔢 Kod hazır: ${d.pin_formatted}`);
    } catch (e) {
      if (out) out.textContent = `❌ ${e.message} (Bu buton PC bağlıyken çalışır; telefonda kodu üst kutuya girip "Kodu Eşleştir" deyin.)`;
    }
  }

  async function claimPairPinFromEdge() {
    const pin = (document.getElementById('pairPinInput')?.value || '').replace(/\D/g, '');
    const out = document.getElementById('pairPinOut');
    if (pin.length !== 6) { toast('6 haneli eşleştirme kodunu giriniz.'); return; }
    if (out) out.textContent = '⏳ Cloudflare Edge üzerinden eşleştiriliyor...';
    try {
      const r = await fetch(`${getWorkerUrl()}/pair-claim`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin }),
      });
      const d = await r.json();
      if (!r.ok || !d.ok) throw new Error(d.error || `HTTP ${r.status}`);
      applyBundleToStorage(d.bundle, true);
      toast('🎉 Eşleştirme başarılı! Tüm API, Token, ID ve GitHub ayarları yüklendi.');
      renderVault();
      refreshTelemetry();
    } catch (e) {
      if (out) out.textContent = `❌ ${e.message}`;
      toast(`❌ ${e.message}`);
    }
  }

  function parseEnvString(raw) {
    const text = String(raw || '').trim();
    if (!text) return null;
    if (text.startsWith('{')) {
      try {
        const j = JSON.parse(text);
        return j.bundle || j;
      } catch (_) {}
    }
    const kv = {};
    text.split(/\r?\n/).forEach(ln => {
      const s = ln.trim();
      if (!s || s.startsWith('#') || !s.includes('=')) return;
      const idx = s.indexOf('=');
      const k = s.slice(0, idx).trim();
      const v = s.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '');
      kv[k] = v;
    });
    return {
      commander_token: kv.COMMANDER_TOKEN || kv.WORKER_ADMIN_SECRET || '',
      gemini_api_key: kv.GEMINI_API_KEY || '',
      github_pat: kv.GITHUB_PERSONAL_ACCESS_TOKEN || kv.GITHUB_TOKEN || '',
      github_owner: kv.GITHUB_OWNER || 'Fariqo',
      github_repo: kv.GITHUB_SYNC_REPO || 'Fariqo/omni-studio-apk',
      telegram_token_work: kv.TELEGRAM_TOKEN_ABW || kv.TELEGRAM_TOKEN || '',
      telegram_token_home: kv.TELEGRAM_TOKEN_ABH || '',
      authorized_user_id: kv.AUTHORIZED_USER_ID || '',
      worker_url: kv.CLOUDFLARE_WORKER_URL || '',
      pc_lan_url: kv.PC_SERVER_URL || '',
    };
  }

  function parseEnvPasteToInputs() {
    const raw = document.getElementById('envPasteBox')?.value || '';
    const parsed = parseEnvString(raw);
    if (!parsed) { toast('Yapıştırılan metin boş veya tanınmadı.'); return; }
    applyBundleToStorage(parsed, true);
    toast('✅ .env / JSON ayrıştırıldı ve kaydedildi!');
    renderVault();
  }

  function importEnvFile(inputEl) {
    const file = inputEl?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = parseEnvString(String(reader.result || ''));
      if (parsed) {
        applyBundleToStorage(parsed, true);
        toast(`✅ ${file.name} içe aktarıldı!`);
        renderVault();
      }
    };
    reader.readAsText(file);
  }

  function exportCredsJson() {
    const bundle = collectCredInputs();
    const blob = new Blob([JSON.stringify({ version: '7.1', exported_at: new Date().toISOString(), bundle }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'omni-apex-vault-keys.json';
    a.click();
    toast('📤 Anahtar yedeği indirildi.');
  }

  function toggleCredSecretVis() {
    document.querySelectorAll('.cred-sec').forEach(el => {
      el.type = el.type === 'password' ? 'text' : 'password';
    });
  }

  function collectCredInputs() {
    return {
      commander_token: (document.getElementById('ck_commander')?.value || localStorage.getItem('omni_v6_token') || '').trim(),
      gemini_api_key: (document.getElementById('ck_gemini')?.value || localStorage.getItem('omni_v7_gemini_key') || '').trim(),
      github_pat: (document.getElementById('ck_gh_pat')?.value || localStorage.getItem('omni_v7_github_pat') || '').trim(),
      github_owner: (document.getElementById('ck_gh_owner')?.value || localStorage.getItem('omni_v7_github_owner') || 'Fariqo').trim(),
      github_repo: (document.getElementById('ck_gh_repo')?.value || localStorage.getItem('omni_v7_github_repo') || 'Fariqo/omni-studio-apk').trim(),
      telegram_token_work: (document.getElementById('ck_tg_work')?.value || localStorage.getItem('omni_v7_tg_work') || '').trim(),
      telegram_token_home: (document.getElementById('ck_tg_home')?.value || localStorage.getItem('omni_v7_tg_home') || '').trim(),
      authorized_user_id: (document.getElementById('ck_uid')?.value || localStorage.getItem('omni_v7_user_id') || '').trim(),
      pc_lan_url: (document.getElementById('ck_pc_base')?.value || localStorage.getItem('omni_v6_api_base') || '').trim().replace(/\/+$/, ''),
      worker_url: (document.getElementById('ck_worker')?.value || localStorage.getItem('omni_v7_worker_url') || EDGE_URL).trim().replace(/\/+$/, ''),
    };
  }

  async function saveAllCredInputs() {
    const b = collectCredInputs();
    if (b.pc_lan_url) localStorage.setItem('omni_v6_api_base', b.pc_lan_url); else localStorage.removeItem('omni_v6_api_base');
    localStorage.setItem('omni_v7_worker_url', b.worker_url || EDGE_URL);
    if (b.commander_token) localStorage.setItem('omni_v6_token', b.commander_token);
    if (b.gemini_api_key) localStorage.setItem('omni_v7_gemini_key', b.gemini_api_key);
    if (b.github_pat) localStorage.setItem('omni_v7_github_pat', b.github_pat);
    if (b.github_owner) localStorage.setItem('omni_v7_github_owner', b.github_owner);
    if (b.github_repo) localStorage.setItem('omni_v7_github_repo', b.github_repo);
    if (b.telegram_token_work) localStorage.setItem('omni_v7_tg_work', b.telegram_token_work);
    if (b.telegram_token_home) localStorage.setItem('omni_v7_tg_home', b.telegram_token_home);
    if (b.authorized_user_id) localStorage.setItem('omni_v7_user_id', b.authorized_user_id);

    const diag = document.getElementById('credDiagBox');
    let msg = '✅ Cihaz hafızasına (APK / Tarayıcı) kaydedildi.';

    try {
      const pcRes = await apiPost('/api/credentials/save', b);
      if (pcRes.ok) msg += `\n💻 PC .env güncellendi (${(pcRes.updated_keys || []).length} anahtar).`;
    } catch (_) {
      // If PC offline, still push extras directly to Cloudflare Edge KV if token exists!
      if (b.commander_token && b.worker_url) {
        try {
          await fetch(`${b.worker_url}/vault-sync`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-Admin-Secret': b.commander_token },
            body: JSON.stringify({ github_pat: b.github_pat, github_owner: b.github_owner, github_repo: b.github_repo, pc_lan_url: b.pc_lan_url }),
          });
          msg += '\n🛰️ Cloudflare Edge Bulut Kasasına da senkronlandı.';
        } catch (_) {}
      }
    }
    if (diag) diag.textContent = msg;
    toast('💾 Tüm API, Token & GitHub ayarları kaydedildi.');
    refreshTelemetry();
  }

  async function testAllCredsLive() {
    const b = collectCredInputs();
    const diag = document.getElementById('credDiagBox');
    if (diag) diag.textContent = '⏳ PC, Edge, Gemini, GitHub ve Telegram canlı test ediliyor...';
    const lines = [];

    // 1. PC
    try {
      const p = await apiGet('/api/ping');
      lines.push(`🟢 PC Sunucusu: AKTİF (${p.engine})`);
    } catch (e) { lines.push(`⚪ PC Sunucusu: Çevrimdışı (${e.message})`); }

    // 2. Cloudflare Edge
    try {
      const r = await fetch(`${b.worker_url || EDGE_URL}/`);
      const d = await r.json();
      lines.push(`🟢 Cloudflare Edge: ${d.status} (KV=${d.kv_bound}, D1=${d.d1_bound})`);
    } catch (e) { lines.push(`🔴 Cloudflare Edge: ${e.message}`); }

    // 3. Gemini API
    if (b.gemini_api_key) {
      try {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(b.gemini_api_key)}`);
        const d = await r.json();
        lines.push(r.ok ? `🟢 Gemini API: GEÇERLİ (${(d.models || []).length} model açık)` : `🔴 Gemini API: ${d.error?.message || r.status}`);
      } catch (e) { lines.push(`🔴 Gemini API: ${e.message}`); }
    } else lines.push('⚪ Gemini API: Anahtar girilmedi');

    // 4. GitHub PAT
    if (b.github_pat) {
      try {
        const r = await fetch('https://api.github.com/user', { headers: { Authorization: `Bearer ${b.github_pat}`, Accept: 'application/vnd.github+json' } });
        const d = await r.json();
        lines.push(r.ok ? `🟢 GitHub Token: GEÇERLİ (@${d.login} • ${d.public_repos ?? 0}+${d.total_private_repos ?? 0} repo)` : `🔴 GitHub Token: ${d.message || r.status}`);
      } catch (e) { lines.push(`🔴 GitHub Token: ${e.message}`); }
    } else lines.push('⚪ GitHub Token: Anahtar girilmedi');

    // 5. Telegram Bot
    if (b.telegram_token_work) {
      try {
        const r = await fetch(`https://api.telegram.org/bot${b.telegram_token_work}/getMe`);
        const d = await r.json();
        lines.push(d.ok ? `🟢 Telegram İş Botu: @${d.result.username} (User ID: ${b.authorized_user_id || 'Tanımsız'})` : `🔴 Telegram Bot: ${d.description || 'Hatalı'}`);
      } catch (e) { lines.push(`🔴 Telegram Bot: ${e.message}`); }
    } else lines.push('⚪ Telegram Bot: Token girilmedi');

    if (diag) diag.textContent = lines.join('\n');
  }

  async function directGithubRepos() {
    const pat = (localStorage.getItem('omni_v7_github_pat') || document.getElementById('ck_gh_pat')?.value || '').trim();
    const out = document.getElementById('directGhOut');
    if (!pat) { toast('Önce GITHUB_PERSONAL_ACCESS_TOKEN kaydedin veya eşleştirin.'); return; }
    if (out) out.textContent = '⏳ GitHub repolarınız doğrudan çekiliyor...';
    try {
      const r = await fetch('https://api.github.com/user/repos?sort=updated&per_page=12', {
        headers: { Authorization: `Bearer ${pat}`, Accept: 'application/vnd.github+json' },
      });
      const list = await r.json();
      if (!r.ok) throw new Error(list.message || `HTTP ${r.status}`);
      out.textContent = list.map(rp => `• ${rp.full_name} [${rp.private ? '🔒 Özel' : '🌐 Açık'}] — Güncelleme: ${(rp.pushed_at || '').slice(0, 16).replace('T', ' ')}`).join('\n');
    } catch (e) { if (out) out.textContent = `❌ GitHub hatası: ${e.message}`; }
  }

  async function directGithubRuns() {
    const pat = (localStorage.getItem('omni_v7_github_pat') || document.getElementById('ck_gh_pat')?.value || '').trim();
    const repo = (localStorage.getItem('omni_v7_github_repo') || document.getElementById('ck_gh_repo')?.value || 'Fariqo/omni-studio-apk').trim();
    const out = document.getElementById('directGhOut');
    if (!pat) { toast('Önce GITHUB_PERSONAL_ACCESS_TOKEN kaydedin.'); return; }
    if (out) out.textContent = `⏳ ${repo} GitHub Actions koşuları sorgulanıyor...`;
    try {
      const r = await fetch(`https://api.github.com/repos/${repo}/actions/runs?per_page=5`, {
        headers: { Authorization: `Bearer ${pat}`, Accept: 'application/vnd.github+json' },
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.message || `HTTP ${r.status}`);
      out.textContent = (d.workflow_runs || []).map(rn =>
        `• #${rn.run_number} ${rn.name} | ${rn.status}/${rn.conclusion || '...'} | ${(rn.head_sha || '').slice(0, 7)}\n  ${rn.html_url}`
      ).join('\n\n') || 'Koşu bulunamadı.';
    } catch (e) { if (out) out.textContent = `❌ ${e.message}`; }
  }

  async function directGithubDispatchBuild() {
    const pat = (localStorage.getItem('omni_v7_github_pat') || document.getElementById('ck_gh_pat')?.value || '').trim();
    const repo = (localStorage.getItem('omni_v7_github_repo') || document.getElementById('ck_gh_repo')?.value || 'Fariqo/omni-studio-apk').trim();
    const out = document.getElementById('directGhOut');
    if (!pat) { toast('Önce GITHUB_PERSONAL_ACCESS_TOKEN kaydedin.'); return; }
    if (out) out.textContent = `⏳ ${repo} üzerinde yeni çoklu-platform APK/EXE derlemesi tetikleniyor...`;
    try {
      const r = await fetch(`https://api.github.com/repos/${repo}/actions/workflows/build-all-platforms.yml/dispatches`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${pat}`, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ ref: 'main', inputs: { app_name: 'OmniApexApp', app_id: 'com.omniapex.studio', target_platform: 'all' } }),
      });
      if (r.status === 204 || r.ok) {
        if (out) out.textContent = `🚀 Yeni APK/EXE/macOS derlemesi başarıyla başlatıldı!\n5 saniye sonra "Son APK/EXE Build Durumu" ile izleyebilirsiniz.`;
        toast('🚀 GitHub Actions derlemesi tetiklendi!');
      } else {
        const d = await r.json().catch(() => ({}));
        throw new Error(d.message || `HTTP ${r.status}`);
      }
    } catch (e) { if (out) out.textContent = `❌ Tetikleme hatası: ${e.message}`; }
  }

  async function directTelegramPing() {
    const tok = (localStorage.getItem('omni_v7_tg_work') || document.getElementById('ck_tg_work')?.value || '').trim();
    const uid = (localStorage.getItem('omni_v7_user_id') || document.getElementById('ck_uid')?.value || '').trim();
    const out = document.getElementById('directGhOut');
    if (!tok || !uid) { toast('Telegram Bot Token ve AUTHORIZED_USER_ID gereklidir.'); return; }
    try {
      const r = await fetch(`https://api.telegram.org/bot${tok}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: uid, text: '📱 OMNI-APEX OS v7.1 Mobil Kasa üzerinden doğrudan bağlantı testi başarılı!' }),
      });
      const d = await r.json();
      if (!d.ok) throw new Error(d.description || 'Telegram hatası');
      if (out) out.textContent = `✅ Telegram mesajı doğrudan gönderildi (Mesaj ID: ${d.result.message_id}).`;
      toast('✈️ Telegram mesajı iletildi!');
    } catch (e) { if (out) out.textContent = `❌ ${e.message}`; }
  }

  const API = {
    goView, setActiveRole, switchPillar, switchPillarInSheet, setModel, newSession, loadSession,
    runMission, sendPrompt, resolveApproval, saveNoteFromText, speakLast,
    openRoleSheet, openVoiceOrb, toggleVoiceListen, sendVoiceTranscript,
    loadFlowData, updateChainStep, addChainStep, removeChainStep, saveWorkflowChain,
    installPresetAuto, runAutomation, toggleAutomation, deleteAutomation,
    loadMcpData, inspectMcpTools, runMcpPlayground, addHttpMcp, removeMcpServer, installMcpPreset,
    quickRunToolPrompt, execQuickTerm, browseDir, openWsFile, saveWsFile,
    loadMissionData, drainEdgeInbox, testEdgeTrigger, restoreBackup,
    loadVaultData, renderVault, addVaultTask, toggleVaultTask, deleteVaultTask, addVaultNote, deleteVaultNote, runMacro, saveTemporalFact,
    pullVaultFromPc, pullVaultFromEdge, generatePairPinOnPc, claimPairPinFromEdge,
    parseEnvPasteToInputs, importEnvFile, exportCredsJson, toggleCredSecretVis, saveAllCredInputs, testAllCredsLive,
    directGithubRepos, directGithubRuns, directGithubDispatchBuild, directTelegramPing,
    openSheet, closeSheet, openPalette, closePalette, filterPalette,
    openServerModal, closeServerModal, saveAndTestServer, discoverTunnelFromEdge, callEdgeAI, callDirectGeminiApk,
    applyTheme, copyB64, toast, apiGet, apiPost, esc,
  };

  window.OmniApp = API;
  window.OmniV6 = API;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountShell);
  else mountShell();
})();
