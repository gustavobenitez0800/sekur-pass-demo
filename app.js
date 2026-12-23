/* ==========================================================================
   SEKUR PASS & REWARDS — Automated In-App Interactive Prototype Engine
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'sekur_pass_proto_v1';
  const POOL_CAPACITY = 10000;
  const GOLDEN_NUMBERS = ['07777', '19842', '44000', '68520', '99100'];
  const AVAILABLE_GOLDENS = ['44000', '68520', '99100'];

  const PACKS = {
    start: {
      id: 'start',
      name: 'Pack Start',
      chances: 2,
      price: 10000,
      gymBenefit: '1 Pase Invitado QR • Musculación & Funcional',
      guide: 'Guía Digital Inicio SEKUR'
    },
    atleta: {
      id: 'atleta',
      name: 'Pack Atleta',
      chances: 10,
      price: 30000,
      gymBenefit: '2 Pases Libres QR • Musculación & Funcional',
      guide: 'Plan Hipertrofia + Nutrición SEKUR PRO'
    },
    pro: {
      id: 'pro',
      name: 'Pack Pro',
      chances: 35,
      price: 75000,
      gymBenefit: '50% OFF en 1 Mes de Cuota SEKUR (QR)',
      guide: 'Biblioteca Completa SEKUR PRO'
    },
    elite: {
      id: 'elite',
      name: 'Pack Elite',
      chances: 100,
      price: 160000,
      gymBenefit: '1 Mes Pase Libre VIP QR en SEKUR Training Center',
      guide: 'Acceso Vitalicio SEKUR Digital PRO'
    }
  };

  const WORKOUTS = {
    push: [
      { name: 'Press Banca Plano con Barra', note: 'Control excéntrico 3 seg • RIR 1-2', sets: '4 × 6-8' },
      { name: 'Press Inclinado con Mancuernas', note: 'Inclinación 30° • Pausa abajo', sets: '3 × 8-10' },
      { name: 'Vuelos Laterales en Polea', note: 'Tensión constante • Sin balanceo', sets: '4 × 12-15' },
      { name: 'Fondos en Paralelas Lastrados', note: 'Torso levemente inclinado', sets: '3 × 8-12' },
      { name: 'Extensión de Tríceps sobre Cabeza', note: 'Soga en polea baja', sets: '3 × 12-15' }
    ],
    pull: [
      { name: 'Dominadas Pronas / Jalón al Pecho', note: 'Depresión escapular completa', sets: '4 × 8-10' },
      { name: 'Remo con Barra Pendlay / T-Bar', note: 'Explosivo al subir • Pausa 1s', sets: '4 × 8-10' },
      { name: 'Remo Unilateral en Máquina', note: 'Enfoque dorsal bajo', sets: '3 × 10-12' },
      { name: 'Face Pull en Polea Alta', note: 'Salud de hombro + deltoide posterior', sets: '3 × 15-18' },
      { name: 'Curl Bíceps Inclinado con Mancuernas', note: 'Estiramiento máximo', sets: '3 × 10-12' }
    ],
    legs: [
      { name: 'Sentadilla Libre / Hack Squat', note: 'Profundidad completa • RIR 2', sets: '4 × 6-8' },
      { name: 'Peso Muerto Rumano con Barra', note: 'Enfoque isquiotibiales y glúteo', sets: '4 × 8-10' },
      { name: 'Prensa 45° Pies Bajos', note: 'Tensión continua en cuádriceps', sets: '3 × 10-12' },
      { name: 'Camilla Femoral Sentado', note: 'Contracción pico 1 seg', sets: '3 × 12-15' },
      { name: 'Gemelos de Pie en Máquina', note: 'Pausa 2 seg abajo', sets: '4 × 12-15' }
    ],
    upper: [
      { name: 'Press Militar de Pie con Barra', note: 'Core bloqueado • Glúteos firmes', sets: '4 × 6-8' },
      { name: 'Remo Sentado Agarre Neutro', note: 'Retracción escapular limpia', sets: '3 × 10-12' },
      { name: 'Cruces en Polea (Pectoral)', note: 'Brazos semi-extendidos', sets: '3 × 12-15' },
      { name: 'Superserie Curl Martillo + Pushdown', note: 'Descanso 60 seg entre rondas', sets: '3 × 12+12' },
      { name: 'Rueda Abdominal / Elevación de Piernas', note: 'Control lumbar total', sets: '4 × 12-15' }
    ]
  };

  const TICKER_EVENTS = [
    { title: 'Matías R. (Córdoba) adquirió Pack Atleta', sub: '10 chances verificadas en 1.6s • hace 14 seg' },
    { title: 'Sofía M. (Misiones) desbloqueó Pack Pro', sub: '35 chances + 50% OFF Gym QR • hace 42 seg' },
    { title: 'Julián P. (Buenos Aires) adquirió Pack Start', sub: '2 chances por Transferencia 3.0 • hace 1 min' },
    { title: 'Camila G. (Santa Fe) desbloqueó Pack Elite', sub: '100 chances + 1 Mes VIP SEKUR • hace 2 min' },
    { title: 'Franco D. (Mendoza) adquirió Pack Atleta', sub: '10 chances + Factura ARCA OK • hace 3 min' }
  ];

  // Initial seeded orders so DNI lookup, Public Ledger & Admin Dashboard feel alive immediately
  const SEED_ORDERS = [
    {
      id: 'SKR-8491',
      txId: 'COELSA-904810',
      cae: '74528193011482',
      name: 'Matías Rodríguez',
      dni: '38451920',
      email: 'matias.r@demo.ar',
      phone: '351 612-8840',
      province: 'Córdoba',
      packName: 'Pack Atleta',
      chances: 10,
      amount: 30000,
      method: 'Transferencia 3.0 (Auto)',
      gymBenefit: '2 Pases Libres QR • Musculación & Funcional',
      passCode: 'SKR-3845-AT',
      tickets: ['14820', '29411', '33094', '48122', '52903', '61045', '74892', '81203', '90451', '96118'],
      hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      timestamp: Date.now() - 1000 * 60 * 3,
      isNew: false
    },
    {
      id: 'SKR-8490',
      txId: 'MP-BRICKS-77319',
      cae: '74528193011481',
      name: 'Sofía Martínez',
      dni: '41902315',
      email: 'sofia.m@demo.ar',
      phone: '376 489-1203',
      province: 'Misiones',
      packName: 'Pack Pro',
      chances: 35,
      amount: 75000,
      method: 'Mercado Pago Embebido',
      gymBenefit: '50% OFF en 1 Mes de Cuota SEKUR (QR)',
      passCode: 'SKR-4190-PR',
      tickets: ['02841', '09320', '17542', '24019', '31884', '44812', '58209', '67331', '79014', '88420', '91005', '94732'],
      hash: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
      timestamp: Date.now() - 1000 * 60 * 11,
      isNew: false
    },
    {
      id: 'SKR-8489',
      txId: 'COELSA-904799',
      cae: '74528193011479',
      name: 'Camila Gómez',
      dni: '36119402',
      email: 'camila.g@demo.ar',
      phone: '341 590-3321',
      province: 'Santa Fe',
      packName: 'Pack Elite',
      chances: 100,
      amount: 160000,
      method: 'Transferencia 3.0 (Auto)',
      gymBenefit: '1 Mes Pase Libre VIP QR en SEKUR Training Center',
      passCode: 'SKR-3611-EL',
      tickets: ['05129', '11982', '22847', '36401', '49012', '55328', '64190', '71204', '85619', '98401'],
      hash: '4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a',
      timestamp: Date.now() - 1000 * 60 * 24,
      isNew: false
    },
    {
      id: 'SKR-8488',
      txId: 'CARD-VISA-4242',
      cae: '74528193011475',
      name: 'Julián Pereyra',
      dni: '34780219',
      email: 'julian.p@demo.ar',
      phone: '11 5409-2188',
      province: 'Buenos Aires',
      packName: 'Pack Start',
      chances: 2,
      amount: 10000,
      method: 'Tarjeta en App (Visa)',
      gymBenefit: '1 Pase Invitado QR • Musculación & Funcional',
      passCode: 'SKR-3478-ST',
      tickets: ['18402', '62917'],
      hash: 'ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d',
      timestamp: Date.now() - 1000 * 60 * 41,
      isNew: false
    }
  ];

  // App State
  let state = loadState();
  let numberMode = 'random'; // 'random' | 'manual'
  let manualSelection = new Set();
  let currentBoard = [];
  let takenNumbers = new Set();
  let activeCheckout = null;
  let reserveInterval = null;
  let drawSpinning = false;

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.orders)) return parsed;
      }
    } catch (_) { /* ignore storage errors */ }
    return {
      baseRevenue: 21480000,
      baseOrders: 912,
      baseTicketsSold: 6480,
      orders: [...SEED_ORDERS],
      lastBuyerDni: null,
      unlockedPass: null
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) { /* ignore */ }
  }

  // Utilities
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function formatARS(num) {
    return '$' + Math.round(num).toLocaleString('es-AR');
  }

  function maskName(fullName) {
    const parts = fullName.trim().split(/\s+/);
    if (parts.length < 2) return fullName;
    return `${parts[0]} ${parts[1][0].toUpperCase()}.`;
  }

  function maskDni(dni) {
    const clean = String(dni).replace(/\D/g, '');
    if (clean.length < 7) return clean;
    return `${clean.slice(0, 2)}.xxx.${clean.slice(-3)}`;
  }

  function formatRelativeTime(ts) {
    const diffSec = Math.max(1, Math.floor((Date.now() - ts) / 1000));
    if (diffSec < 60) return `hace ${diffSec} seg`;
    const mins = Math.floor(diffSec / 60);
    if (mins < 60) return `hace ${mins} min`;
    return `hace ${Math.floor(mins / 60)} h`;
  }

  function calcCustomPrice(qty) {
    let unit = 5000;
    if (qty >= 100) unit = 1600;
    else if (qty >= 50) unit = 1950;
    else if (qty >= 35) unit = 2142;
    else if (qty >= 15) unit = 2650;
    else if (qty >= 10) unit = 3000;
    else if (qty >= 5) unit = 3700;
    else if (qty >= 2) unit = 4500;
    const total = Math.round((qty * unit) / 100) * 100;
    return { total, unit: Math.round(total / qty) };
  }

  async function computeSHA256(text) {
    try {
      if (window.crypto && window.crypto.subtle) {
        const data = new TextEncoder().encode(text);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        return Array.from(new Uint8Array(hashBuffer))
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('');
      }
    } catch (_) { /* fallback below */ }
    // Deterministic hex fallback for non-secure contexts (e.g. file://)
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < text.length; i++) {
      const ch = text.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    const base = (Math.abs(h1).toString(16) + Math.abs(h2).toString(16)).repeat(6);
    return base.slice(0, 64);
  }

  // Deterministic crisp SVG QR Matrix Renderer (looks like a genuine scannable QR!)
  function renderQrSvg(seedText) {
    const size = 21;
    let hash = 2166136261;
    for (let i = 0; i < seedText.length; i++) {
      hash ^= seedText.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    const rand = () => {
      hash += 0x6D2B79F5;
      let t = Math.imul(hash ^ (hash >>> 15), 1 | hash);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    const grid = Array.from({ length: size }, () => Array(size).fill(false));

    const drawFinder = (r0, c0) => {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const border = r === 0 || r === 6 || c === 0 || c === 6;
          const core = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[r0 + r][c0 + c] = border || core;
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    const isReserved = (r, c) =>
      (r < 8 && c < 8) || (r < 8 && c >= size - 8) || (r >= size - 8 && c < 8);

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (isReserved(r, c)) continue;
        if (r === 6 || c === 6) {
          grid[r][c] = (r + c) % 2 === 0;
        } else {
          grid[r][c] = rand() > 0.48;
        }
      }
    }

    let rects = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c]) {
          rects += `<rect x="${c}" y="${r}" width="1" height="1" rx="0.12" fill="#0A0B0E"/>`;
        }
      }
    }
    // Subtle orange center accent dot for brand polish
    rects += `<rect x="9" y="9" width="3" height="3" rx="0.6" fill="#FF6400"/>`;
    rects += `<rect x="9.75" y="9.75" width="1.5" height="1.5" rx="0.3" fill="#FFFFFF"/>`;

    return `<svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Código QR ${seedText}">${rects}</svg>`;
  }

  function showToast(msg) {
    const stack = $('#toastStack');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(20px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  function launchConfetti() {
    const canvas = $('#confettiCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#FF6400', '#FF8528', '#FFB800', '#F4F6F9', '#10D978'];
    const pieces = Array.from({ length: 95 }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 14,
      vy: -Math.random() * 13 - 4,
      size: 5 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      life: 110 + Math.random() * 45
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of pieces) {
        if (p.life <= 0) continue;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.34;
        p.vx *= 0.99;
        p.rot += p.vrot;
        p.life -= 1;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.min(1, p.life / 35);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
      frame++;
      if (alive && frame < 180) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  // =========================================================================
  // COUNTDOWN & LIVE TELEMETRY
  // =========================================================================
  function initCountdown() {
    const target = Date.now() + ((12 * 86400) + (8 * 3600) + (44 * 60) + 19) * 1000;
    const update = () => {
      const rem = Math.max(0, target - Date.now());
      const d = Math.floor(rem / 86400000);
      const h = Math.floor((rem % 86400000) / 3600000);
      const m = Math.floor((rem % 3600000) / 60000);
      const s = Math.floor((rem % 60000) / 1000);
      $('#cdDays').textContent = String(d).padStart(2, '0');
      $('#cdHours').textContent = String(h).padStart(2, '0');
      $('#cdMins').textContent = String(m).padStart(2, '0');
      $('#cdSecs').textContent = String(s).padStart(2, '0');
    };
    update();
    setInterval(update, 1000);
  }

  function initTicker() {
    let idx = 0;
    const toast = $('#liveTickerToast');
    setInterval(() => {
      idx = (idx + 1) % TICKER_EVENTS.length;
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => {
        $('#tickerTitle').textContent = TICKER_EVENTS[idx].title;
        $('#tickerSub').textContent = TICKER_EVENTS[idx].sub;
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
      }, 320);
    }, 6500);
  }

  function syncTakenNumbers() {
    takenNumbers.clear();
    state.orders.forEach((o) => o.tickets.forEach((t) => takenNumbers.add(t)));
  }

  function generateUniqueTickets(count) {
    const result = [];
    let guard = 0;
    while (result.length < count && guard < count * 50) {
      guard++;
      const n = String(Math.floor(Math.random() * 99999)).padStart(5, '0');
      if (!takenNumbers.has(n) && !result.includes(n)) {
        result.push(n);
      }
    }
    return result;
  }

  function refreshLiveStats() {
    const userOrders = state.orders.filter((o) => !SEED_ORDERS.some((s) => s.id === o.id));
    const addedTickets = userOrders.reduce((acc, o) => acc + o.chances, 0);
    const addedRevenue = userOrders.reduce((acc, o) => acc + o.amount, 0);

    const totalSold = Math.min(POOL_CAPACITY, state.baseTicketsSold + addedTickets);
    const totalLeft = Math.max(0, POOL_CAPACITY - totalSold);
    const pct = ((totalSold / POOL_CAPACITY) * 100).toFixed(1);
    const totalRevenue = state.baseRevenue + addedRevenue;
    const totalOrdersCount = state.baseOrders + userOrders.length;

    $('#heroProgressPct').textContent = `${pct}%`;
    $('#heroProgressBar').style.width = `${pct}%`;
    $('#heroTicketsSold').textContent = totalSold.toLocaleString('es-AR');
    $('#heroTicketsLeft').textContent = totalLeft.toLocaleString('es-AR');

    // Admin KPIs
    $('#kpiRevenue').textContent = formatARS(totalRevenue);
    $('#kpiOrdersCount').textContent = totalOrdersCount.toLocaleString('es-AR');
    $('#kpiTickets').textContent = `${totalSold.toLocaleString('es-AR')} / ${POOL_CAPACITY.toLocaleString('es-AR')}`;
    $('#kpiPctSub').textContent = `${pct}% completado`;
    $('#kpiGymLeads').textContent = totalOrdersCount.toLocaleString('es-AR');

    // Last DNI shortcut chip
    const chip = $('#myLastDniChip');
    if (state.lastBuyerDni) {
      chip.textContent = `${state.lastBuyerDni} (Tu compra demo)`;
      chip.dataset.fillDni = state.lastBuyerDni;
      chip.classList.remove('hidden');
    }

    renderAuditTable();
    renderAdminWebhookLog();
    renderHubPass();
  }

  // =========================================================================
  // LUCKY NUMBER MANUAL PICKER
  // =========================================================================
  function buildLuckyBoard(filterStr = '') {
    syncTakenNumbers();
    const cells = [];
    const cleanFilter = filterStr.replace(/\D/g, '');
    const set = new Set();

    // Include one available golden number occasionally as excitement
    if (!cleanFilter || '44000'.includes(cleanFilter)) {
      if (!takenNumbers.has('44000')) set.add('44000');
    }

    let attempts = 0;
    while (set.size < 36 && attempts < 2000) {
      attempts++;
      let num;
      if (cleanFilter) {
        const prefixLen = Math.max(0, 5 - cleanFilter.length);
        const prefix = prefixLen > 0
          ? String(Math.floor(Math.random() * Math.pow(10, prefixLen))).padStart(prefixLen, '0')
          : '';
        num = (prefix + cleanFilter).slice(0, 5);
      } else {
        num = String(Math.floor(Math.random() * 99999)).padStart(5, '0');
      }
      set.add(num);
    }

    currentBoard = Array.from(set).sort().map((n) => ({
      num: n,
      taken: takenNumbers.has(n) || (Math.random() < 0.24 && !AVAILABLE_GOLDENS.includes(n) && !manualSelection.has(n)),
      isGoldHint: AVAILABLE_GOLDENS.includes(n)
    }));

    renderLuckyBoard();
  }

  function renderLuckyBoard() {
    const grid = $('#luckyGrid');
    grid.innerHTML = '';
    currentBoard.forEach((cell) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lucky-cell';
      if (manualSelection.has(cell.num)) btn.classList.add('selected');
      if (cell.isGoldHint) btn.classList.add('gold-hint');
      btn.disabled = cell.taken;
      btn.textContent = `#${cell.num}`;
      btn.addEventListener('click', () => {
        if (manualSelection.has(cell.num)) {
          manualSelection.delete(cell.num);
        } else {
          if (manualSelection.size >= 50) {
            showToast('Máximo 50 números en selección manual');
            return;
          }
          manualSelection.add(cell.num);
        }
        renderLuckyBoard();
        updateManualFooter();
      });
      grid.appendChild(btn);
    });
    updateManualFooter();
  }

  function updateManualFooter() {
    const count = manualSelection.size;
    $('#manualCount').textContent = count;
    const pricing = count > 0 ? calcCustomPrice(count) : { total: 0 };
    $('#manualTotal').textContent = formatARS(pricing.total);
    $('#checkoutManualBtn').disabled = count === 0;
  }

  // =========================================================================
  // SEKUR PRO HUB (GYM PASS QR, WORKOUTS, MACRO CALCULATOR)
  // =========================================================================
  function renderHubPass() {
    const pass = state.unlockedPass;
    const statusEl = $('#hubPassStatus');
    if (pass) {
      statusEl.textContent = '✓ ACTIVO & VERIFICADO';
      statusEl.classList.add('unlocked');
      $('#hubPassName').textContent = pass.name;
      $('#hubPassDni').textContent = pass.dni;
      $('#hubPassBenefit').textContent = pass.benefit;
      $('#hubPassCode').textContent = pass.code;
      $('#hubPassQrBox').innerHTML = renderQrSvg(`SEKUR-GYM-PASS:${pass.code}:${pass.dni}`);
    } else {
      statusEl.textContent = 'VISTA PREVIA';
      statusEl.classList.remove('unlocked');
      $('#hubPassQrBox').innerHTML = renderQrSvg('SEKUR-DEMO-PREVIEW-2026');
    }
  }

  function renderWorkouts(dayKey) {
    const list = $('#workoutList');
    const items = WORKOUTS[dayKey] || WORKOUTS.push;
    list.innerHTML = items.map((w) => `
      <div class="wk-item">
        <div>
          <strong>${w.name}</strong>
          <small>${w.note}</small>
        </div>
        <span class="wk-sets">${w.sets}</span>
      </div>
    `).join('');
  }

  function updateMacros() {
    const w = parseFloat($('#mWeight').value) || 75;
    const h = parseFloat($('#mHeight').value) || 175;
    const a = parseFloat($('#mAge').value) || 28;
    const goal = $('#mGoal').value;

    // Mifflin-St Jeor + moderate training factor (1.55)
    let tdee = (10 * w + 6.25 * h - 5 * a + 5) * 1.55;
    if (goal === 'cut') tdee *= 0.85;
    if (goal === 'bulk') tdee *= 1.12;
    const kcal = Math.round(tdee / 10) * 10;
    const prot = Math.round(w * 2.1);
    const fat = Math.round((kcal * 0.25) / 9);
    const carbs = Math.max(80, Math.round((kcal - prot * 4 - fat * 9) / 4));

    $('#mKcal').textContent = `${kcal.toLocaleString('es-AR')} kcal`;
    $('#mProt').textContent = `${prot}g`;
    $('#mCarbs').textContent = `${carbs}g`;
    $('#mFat').textContent = `${fat}g`;
  }

  // =========================================================================
  // PUBLIC AUDIT LEDGER & DNI LOOKUP
  // =========================================================================
  function renderAuditTable() {
    const tbody = $('#auditTableBody');
    tbody.innerHTML = state.orders.slice(0, 12).map((o) => {
      const shownTickets = o.tickets.slice(0, 4);
      const extra = o.tickets.length > 4 ? ` <span class="mono" style="color:var(--steel-500)">+${o.tickets.length - 4} más</span>` : '';
      return `
        <tr class="${o.isNew ? 'new-entry' : ''}">
          <td>
            <span class="status-pill">✓ ${o.isNew ? 'RECIÉN VERIFICADO' : 'VERIFICADO'}</span>
            <div style="font-size:11px;color:var(--steel-500);margin-top:3px;">${formatRelativeTime(o.timestamp)}</div>
          </td>
          <td>
            <strong>${maskName(o.name)}</strong>
            <div class="mono" style="font-size:11px;color:var(--steel-500)">DNI ${maskDni(o.dni)}</div>
          </td>
          <td>${o.province}</td>
          <td>
            <strong>${o.packName}</strong>
            <div style="font-size:11px;color:var(--orange-bright)">${o.chances} chance(s)</div>
          </td>
          <td>
            ${shownTickets.map((t) => `<span class="t-chip ${GOLDEN_NUMBERS.includes(t) ? 'gold' : ''}">#${t}</span>`).join(' ')}
            ${extra}
          </td>
          <td><span class="hash-pill" title="${o.hash}">${o.hash.slice(0, 14)}…</span></td>
        </tr>
      `;
    }).join('');
  }

  function runDniLookup(query) {
    const clean = query.trim().toLowerCase();
    const digits = clean.replace(/\D/g, '');
    const container = $('#lookupResults');
    container.classList.remove('hidden');

    const matches = state.orders.filter((o) =>
      (digits && o.dni.replace(/\D/g, '') === digits) ||
      o.email.toLowerCase() === clean
    );

    if (matches.length === 0) {
      container.innerHTML = `
        <div class="lookup-order-card" style="text-align:center;">
          <strong>No encontramos participaciones con "${query}"</strong>
          <p style="font-size:13px;color:var(--steel-300);margin:6px 0 0;">Probá con <code>38451920</code>, <code>41902315</code> o completá una compra demo para ver tus propios números al instante.</p>
        </div>
      `;
      return;
    }

    const totalChances = matches.reduce((sum, m) => sum + m.chances, 0);
    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
        <div>
          <strong style="font-size:16px;">${matches[0].name}</strong>
          <span style="color:var(--steel-300);font-size:13px;margin-left:8px;">DNI ${matches[0].dni}</span>
        </div>
        <span class="live-chip small"><span class="pulse-dot green"></span> ${totalChances} CHANCES ACTIVAS</span>
      </div>
      ${matches.map((m) => `
        <div class="lookup-order-card">
          <div class="loc-top">
            <div>
              <strong>${m.packName}</strong> <span style="color:var(--steel-500);font-size:12px;">• Orden ${m.id} • ${m.method}</span>
            </div>
            <strong class="mono text-orange">${formatARS(m.amount)}</strong>
          </div>
          <div class="ticket-chip-list">
            ${m.tickets.map((t) => `<span class="t-chip ${GOLDEN_NUMBERS.includes(t) ? 'gold' : ''}">#${t}</span>`).join('')}
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;font-size:11.5px;color:var(--steel-500);margin-top:8px;">
            <span class="mono">SHA-256: ${m.hash.slice(0, 26)}…</span>
            <span class="text-success">✓ Factura ARCA CAE ${m.cae} • Pase QR: ${m.passCode}</span>
          </div>
        </div>
      `).join('')}
    `;
  }

  // =========================================================================
  // IN-APP AUTOMATED CHECKOUT FLOW
  // =========================================================================
  function openCheckout(config) {
    activeCheckout = {
      packName: config.packName,
      chances: config.chances,
      amount: config.amount,
      gymBenefit: config.gymBenefit || '2 Pases Libres QR • Musculación & Funcional',
      selectedNumbers: config.selectedNumbers || null,
      orderCode: Math.floor(1000 + Math.random() * 8999),
      method: 'transfer'
    };

    $('#checkoutTitle').textContent = `${activeCheckout.packName} — ${activeCheckout.chances} Chance${activeCheckout.chances > 1 ? 's' : ''}`;
    $('#checkoutTotalPill').textContent = formatARS(activeCheckout.amount);
    $('#summaryPackLabel').textContent = `${activeCheckout.packName} (${activeCheckout.chances} Chances + SEKUR PRO)`;
    $('#summaryNumbersMode').textContent = activeCheckout.selectedNumbers
      ? `Números reservados elegidos por vos: ${activeCheckout.selectedNumbers.slice(0, 5).map((n) => '#' + n).join(', ')}${activeCheckout.selectedNumbers.length > 5 ? '…' : ''}`
      : 'Asignación aleatoria criptográfica al acreditarse el pago';
    $('#summaryTotal').textContent = `${formatARS(activeCheckout.amount)} ARS`;
    $('#cardPayAmt').textContent = formatARS(activeCheckout.amount);
    $('#mpPayAmt').textContent = `${formatARS(activeCheckout.amount)} ARS`;

    setCheckoutStep(1);
    $('#checkoutModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeCheckout() {
    $('#checkoutModal').classList.add('hidden');
    document.body.style.overflow = '';
    if (reserveInterval) clearInterval(reserveInterval);
  }

  function setCheckoutStep(stepNum) {
    [1, 2, 3].forEach((n) => {
      $(`#checkoutStep${n}`).classList.toggle('hidden', n !== stepNum);
      const st = $(`.step[data-step="${n}"]`);
      st.classList.remove('active', 'done');
      if (n < stepNum) st.classList.add('done');
      if (n === stepNum) st.classList.add('active');
    });
  }

  function initStep2PaymentDetails() {
    const code = activeCheckout.orderCode;
    const alias = `sekur.ord.${code}.ar`;
    const cvu = `00000765000000${code}0011`;
    const amountExact = `${formatARS(activeCheckout.amount)},00`;

    $('#dynamicAlias').textContent = alias;
    $('#dynamicCvu').textContent = cvu;
    $('#dynamicAmount').textContent = amountExact;
    $('#checkoutQrFrame').innerHTML = renderQrSvg(`TRANSFER30:${cvu}:${activeCheckout.amount}:SKR-${code}`);

    // Update virtual card holder name
    const buyerName = ($('#bName').value || 'SOCIO SEKUR').toUpperCase();
    $('#vcNamePreview').textContent = buyerName;

    // Start 15:00 live reservation timer
    if (reserveInterval) clearInterval(reserveInterval);
    let secs = 15 * 60 - 1;
    const updateTimer = () => {
      const m = String(Math.floor(secs / 60)).padStart(2, '0');
      const s = String(secs % 60).padStart(2, '0');
      $('#orderReserveTimer').textContent = `${m}:${s}`;
      if (secs > 0) secs--;
    };
    updateTimer();
    reserveInterval = setInterval(updateTimer, 1000);
  }

  async function executeAutomatedPayment(methodLabel) {
    if (reserveInterval) clearInterval(reserveInterval);
    setCheckoutStep(3);
    $('#autoPipeline').classList.remove('hidden');
    $('#successReveal').classList.add('hidden');
    ['pipe1', 'pipe2', 'pipe3', 'pipe4'].forEach((id) => {
      $(`#${id}`).classList.remove('active', 'done');
    });

    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const steps = ['pipe1', 'pipe2', 'pipe3', 'pipe4'];
    for (let i = 0; i < steps.length; i++) {
      $(`#${steps[i]}`).classList.add('active');
      await wait(440);
      $(`#${steps[i]}`).classList.remove('active');
      $(`#${steps[i]}`).classList.add('done');
    }

    syncTakenNumbers();
    const buyer = {
      name: $('#bName').value.trim(),
      dni: $('#bDni').value.replace(/\D/g, ''),
      phone: $('#bPhone').value.trim(),
      email: $('#bEmail').value.trim(),
      province: $('#bProvince').value
    };

    const tickets = activeCheckout.selectedNumbers
      ? [...activeCheckout.selectedNumbers]
      : generateUniqueTickets(activeCheckout.chances);

    const txId = `${methodLabel.startsWith('Transfer') ? 'COELSA' : methodLabel.startsWith('Tarjeta') ? 'CARD' : 'MP'}-${Math.floor(100000 + Math.random() * 899999)}`;
    const cae = `7452819${Math.floor(1000000 + Math.random() * 8999999)}`;
    const orderId = `SKR-${activeCheckout.orderCode}`;
    const passCode = `SKR-${buyer.dni.slice(0, 4)}-${activeCheckout.orderCode.toString().slice(-2)}`;
    const timestamp = Date.now();
    const hash = await computeSHA256(`${orderId}|${txId}|${buyer.dni}|${tickets.join(',')}|${timestamp}`);

    const newOrder = {
      id: orderId,
      txId,
      cae,
      name: buyer.name,
      dni: buyer.dni,
      email: buyer.email,
      phone: buyer.phone,
      province: buyer.province,
      packName: activeCheckout.packName,
      chances: activeCheckout.chances,
      amount: activeCheckout.amount,
      method: methodLabel,
      gymBenefit: activeCheckout.gymBenefit,
      passCode,
      tickets,
      hash,
      timestamp,
      isNew: true
    };

    // Persist in state
    state.orders.unshift(newOrder);
    state.lastBuyerDni = buyer.dni;
    state.unlockedPass = {
      name: buyer.name,
      dni: buyer.dni,
      benefit: activeCheckout.gymBenefit,
      code: passCode
    };
    saveState();

    // Clear manual selection if used
    if (activeCheckout.selectedNumbers) {
      manualSelection.clear();
      buildLuckyBoard();
    }

    refreshLiveStats();

    // Populate Success Reveal
    const hitGolden = tickets.some((t) => AVAILABLE_GOLDENS.includes(t));
    $('#goldenWinAlert').classList.toggle('hidden', !hitGolden);
    $('#successSubtext').textContent = `Acreditado vía ${methodLabel} en 1.8s — Orden ${orderId} sellada en el Registro Público.`;
    $('#revealedTicketsGrid').innerHTML = tickets
      .map((t) => `<span class="t-chip ${GOLDEN_NUMBERS.includes(t) ? 'gold' : ''}">#${t}</span>`)
      .join('');
    $('#proofTxId').textContent = txId;
    $('#proofCae').textContent = `B-0004-000${activeCheckout.orderCode} (CAE ${cae.slice(0, 10)}…)`;
    $('#proofHash').textContent = hash;

    const previewNums = tickets.slice(0, 6).map((t) => `#${t}`).join(', ') + (tickets.length > 6 ? ` (+${tickets.length - 6} más)` : '');
    $('#waPreviewText').innerHTML = `
      <strong>SEKUR Training Center 🤖</strong><br/>
      ¡Hola <strong>${buyer.name.split(' ')[0]}</strong>! Confirmamos automáticamente tu pago de <strong>${formatARS(newOrder.amount)}</strong>.<br/>
      🎟️ <strong>Tus números:</strong> ${previewNums}<br/>
      🏋️ <strong>Tu Pase Gym QR:</strong> ${passCode} (${newOrder.gymBenefit})<br/>
      🔐 <strong>Sello SHA-256:</strong> <code>${hash.slice(0, 14)}…</code>
    `;

    $('#autoPipeline').classList.add('hidden');
    $('#successReveal').classList.remove('hidden');
    launchConfetti();
    showToast(`✓ ¡${tickets.length} chances verificadas automáticamente!`);
  }

  // =========================================================================
  // OWNER ADMIN PANEL (ZERO-TOUCH MONITOR, VELTRONIK EXPORT & LIVE DRAW)
  // =========================================================================
  function renderAdminWebhookLog() {
    const logEl = $('#adminWebhookLog');
    logEl.innerHTML = state.orders.slice(0, 8).map((o) => `
      <div class="wh-entry">
        <div class="wh-entry-top">
          <strong>${o.name} • ${formatARS(o.amount)} (${o.chances} chances)</strong>
          <span class="text-success mono">✓ 1.8s AUTO</span>
        </div>
        <small>
          WEBHOOK: ${o.txId} (${o.method}) → ARCA CAE ${o.cae.slice(0, 10)} → WA BOT OK → GYM QR ${o.passCode}
        </small>
      </div>
    `).join('');
  }

  function exportVeltronikCSV() {
    const headers = ['Orden', 'Nombre', 'DNI', 'WhatsApp', 'Email', 'Provincia', 'Pack', 'Chances', 'Monto_ARS', 'Codigo_QR_Gym', 'Beneficio_Gym', 'Factura_CAE', 'Hash_SHA256'];
    const rows = state.orders.map((o) => [
      o.id, `"${o.name}"`, o.dni, `"${o.phone}"`, o.email, `"${o.province}"`,
      `"${o.packName}"`, o.chances, o.amount, o.passCode, `"${o.gymBenefit}"`, o.cae, o.hash
    ].join(','));
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sekur-leads-veltronik-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('✓ CSV de leads + Pases QR exportado para Veltronik');
  }

  function runCertifiedLiveDraw() {
    if (drawSpinning) return;
    drawSpinning = true;
    const btn = $('#runLiveDrawBtn');
    btn.disabled = true;
    btn.textContent = '🎰 Girando tómbola criptográfica...';
    $('#drawWinnerCard').classList.add('hidden');

    // Gather all real tickets from state.orders
    const pool = [];
    state.orders.forEach((o) => {
      o.tickets.forEach((t) => pool.push({ ticket: t, order: o }));
    });
    const winner = pool[Math.floor(Math.random() * pool.length)];
    const digits = $$('#drumDisplay .drum-digit');

    let ticks = 0;
    const spinInterval = setInterval(() => {
      ticks++;
      digits.forEach((d, idx) => {
        if (ticks > 14 + idx * 4) {
          d.textContent = winner.ticket[idx];
          d.style.borderColor = '#10d978';
          d.style.color = '#10d978';
        } else {
          d.textContent = Math.floor(Math.random() * 10);
          d.style.borderColor = 'rgba(255, 100, 0, 0.55)';
          d.style.color = '#ff8528';
        }
      });

      if (ticks >= 36) {
        clearInterval(spinInterval);
        drawSpinning = false;
        btn.disabled = false;
        btn.textContent = '▶ Ejecutar Otra Simulación de Sorteo';

        $('#dwName').textContent = `${winner.order.name} — Número Ganador #${winner.ticket}`;
        $('#dwMeta').textContent = `DNI ${maskDni(winner.order.dni)} • ${winner.order.province} • ${$('#drawPrizeSelect').value}`;
        $('#dwHash').textContent = `Verificación SHA-256 intacta: ${winner.order.hash.slice(0, 32)}…`;
        $('#drawWinnerCard').classList.remove('hidden');
        launchConfetti();
        showToast(`🏆 ¡Ganador simulado: #${winner.ticket} (${maskName(winner.order.name)})!`);
      }
    }, 65);
  }

  // =========================================================================
  // LEGAL MODALS (AMOE + BASES)
  // =========================================================================
  function openLegalModal(type) {
    const body = $('#legalModalBody');
    if (type === 'amoe') {
      body.innerHTML = `
        <span class="ch-kicker">CUMPLIMIENTO DNU 274/2019 — ARGENTINA</span>
        <h3 style="margin:4px 0 10px;">Participación Sin Obligación de Compra</h3>
        <p style="font-size:13px;color:var(--steel-300);margin:0 0 16px;">
          Conforme la normativa de Lealtad Comercial vigente, podés solicitar <strong>1 chance gratuita verificada</strong> completando tus datos (válido 1 solicitud por persona y edición).
        </p>
        <form id="amoeForm" class="form-grid">
          <label class="field"><span>Nombre y Apellido</span><input type="text" id="amoeName" required placeholder="Ej: Juan Pérez"/></label>
          <label class="field"><span>DNI</span><input type="text" id="amoeDni" required pattern="[0-9]{7,9}" placeholder="Ej: 37112233"/></label>
          <label class="field field-full"><span>Email</span><input type="email" id="amoeEmail" required placeholder="juan@email.com"/></label>
          <button type="submit" class="btn btn-primary btn-block field-full">Generar 1 Chance Gratuita Verificada</button>
        </form>
      `;
      $('#amoeForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        syncTakenNumbers();
        const ticket = generateUniqueTickets(1)[0];
        const name = $('#amoeName').value.trim();
        const dni = $('#amoeDni').value.replace(/\D/g, '');
        const email = $('#amoeEmail').value.trim();
        const ts = Date.now();
        const hash = await computeSHA256(`AMOE|${dni}|${ticket}|${ts}`);
        state.orders.unshift({
          id: `AMOE-${Math.floor(1000 + Math.random() * 8999)}`,
          txId: 'AMOE-GRATUITO',
          cae: 'EXENTO-AMOE',
          name,
          dni,
          email,
          phone: 'N/A',
          province: 'Argentina',
          packName: 'Participación Gratuita (AMOE)',
          chances: 1,
          amount: 0,
          method: 'Sin obligación de compra',
          gymBenefit: '1 Día de Prueba en SEKUR',
          passCode: `AMOE-${dni.slice(0, 4)}`,
          tickets: [ticket],
          hash,
          timestamp: ts,
          isNew: true
        });
        state.lastBuyerDni = dni;
        saveState();
        refreshLiveStats();
        $('#legalModal').classList.add('hidden');
        document.body.style.overflow = '';
        showToast(`✓ Chance gratuita #${ticket} emitida y publicada en el Registro`);
        $('#lookupInput').value = dni;
        runDniLookup(dni);
        $('#mis-numeros').scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      body.innerHTML = `
        <span class="ch-kicker">MARCO TRANSPARENTE • PROTOTIPO DEMO</span>
        <h3 style="margin:4px 0 12px;">Bases y Condiciones — SEKUR PASS Edición #01</h3>
        <div style="font-size:13px;color:var(--steel-300);display:flex;flex-direction:column;gap:10px;">
          <p><strong>1. Organizador:</strong> SEKUR Training Center (prototipo comercial interactivo de demostración).</p>
          <p><strong>2. Alcance y Vigencia:</strong> Válido en todo el territorio de la República Argentina para personas humanas mayores de 18 años.</p>
          <p><strong>3. Objeto Comercial:</strong> Adquisición de licencias digitales de SEKUR PRO Hub (programas de entrenamiento, herramientas nutricionales y pases QR presenciales) que otorgan participaciones verificadas sin cargo adicional.</p>
          <p><strong>4. Sorteo y Fiscalización:</strong> Determinado mediante extracto de Lotería de la Ciudad Nocturna bajo supervisión de Escribano Público, respaldado por firma criptográfica SHA-256 en el Registro Público.</p>
          <p><strong>5. Sin Obligación de Compra:</strong> Habilitado vía formulario legal en este mismo sitio (Art. 14 DNU 274/2019).</p>
        </div>
      `;
    }
    $('#legalModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  // =========================================================================
  // EVENT BINDINGS
  // =========================================================================
  function bindEvents() {
    // Smooth scroll buttons
    $$('[data-scroll-to]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = $(btn.dataset.scrollTo);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Quick Demo CTA in Hero
    $('#heroQuickDemoBtn').addEventListener('click', () => {
      const p = PACKS.atleta;
      openCheckout({ packName: p.name, chances: p.chances, amount: p.price, gymBenefit: p.gymBenefit });
    });

    // Pack buttons
    $$('[data-select-pack]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = PACKS[btn.dataset.selectPack];
        if (!p) return;
        openCheckout({ packName: p.name, chances: p.chances, amount: p.price, gymBenefit: p.gymBenefit });
      });
    });

    // Custom Quantity Builder
    const qtyInput = $('#customQtyInput');
    const syncCustomUI = () => {
      let val = parseInt(qtyInput.value, 10) || 1;
      val = Math.max(1, Math.min(500, val));
      qtyInput.value = val;
      const { total, unit } = calcCustomPrice(val);
      $('#customTotalPrice').textContent = formatARS(total);
      $('#customUnitPrice').textContent = `${formatARS(unit)} / chance`;
    };
    qtyInput.addEventListener('input', syncCustomUI);
    $('#customMinus').addEventListener('click', () => { qtyInput.value = Math.max(1, (parseInt(qtyInput.value, 10) || 1) - 1); syncCustomUI(); });
    $('#customPlus').addEventListener('click', () => { qtyInput.value = Math.min(500, (parseInt(qtyInput.value, 10) || 1) + 1); syncCustomUI(); });
    $$('[data-add-qty]').forEach((b) => {
      b.addEventListener('click', () => {
        qtyInput.value = Math.min(500, (parseInt(qtyInput.value, 10) || 0) + parseInt(b.dataset.addQty, 10));
        syncCustomUI();
      });
    });
    $('#buyCustomBtn').addEventListener('click', () => {
      const qty = Math.max(1, parseInt(qtyInput.value, 10) || 5);
      const { total } = calcCustomPrice(qty);
      openCheckout({
        packName: `Pack Personalizado (${qty})`,
        chances: qty,
        amount: total,
        gymBenefit: qty >= 10 ? '2 Pases Libres QR • SEKUR Gym' : '1 Pase Invitado QR • SEKUR Gym'
      });
    });
    syncCustomUI();

    // Random vs Manual Mode Switch
    $$('[data-number-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        numberMode = btn.dataset.numberMode;
        $$('[data-number-mode]').forEach((b) => b.classList.toggle('active', b === btn));
        const panel = $('#manualPickerPanel');
        if (numberMode === 'manual') {
          panel.classList.remove('hidden');
          buildLuckyBoard($('#luckySearchInput').value);
          panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
          panel.classList.add('hidden');
        }
      });
    });

    $('#luckySearchInput').addEventListener('input', (e) => buildLuckyBoard(e.target.value));
    $('#shuffleBoardBtn').addEventListener('click', () => buildLuckyBoard($('#luckySearchInput').value));
    $('#clearManualBtn').addEventListener('click', () => {
      manualSelection.clear();
      renderLuckyBoard();
    });
    $('#checkoutManualBtn').addEventListener('click', () => {
      const nums = Array.from(manualSelection);
      if (nums.length === 0) return;
      const { total } = calcCustomPrice(nums.length);
      openCheckout({
        packName: 'Pack Números Elegidos',
        chances: nums.length,
        amount: total,
        selectedNumbers: nums,
        gymBenefit: nums.length >= 10 ? '2 Pases Libres QR • SEKUR Gym' : '1 Pase Invitado QR • SEKUR Gym'
      });
    });

    // Checkout Modal Controls
    $('#closeCheckoutBtn').addEventListener('click', closeCheckout);
    $('#checkoutModal').addEventListener('click', (e) => {
      if (e.target.id === 'checkoutModal') closeCheckout();
    });

    $('#autofillDemoBtn').addEventListener('click', () => {
      const names = ['Lucas Fernández', 'Valentina Acosta', 'Martín Benítez', 'Agustina Silva'];
      const pick = names[Math.floor(Math.random() * names.length)];
      const randDni = String(Math.floor(33000000 + Math.random() * 12000000));
      $('#bName').value = pick;
      $('#bDni').value = randDni;
      $('#bPhone').value = '376 452-8910';
      $('#bEmail').value = `${pick.split(' ')[0].toLowerCase()}.sekur@demo.ar`;
      showToast('⚡ Datos demo completados');
    });

    $('#buyerForm').addEventListener('submit', (e) => {
      e.preventDefault();
      initStep2PaymentDetails();
      setCheckoutStep(2);
    });

    $('#backToStep1Btn').addEventListener('click', () => setCheckoutStep(1));

    // Payment method tabs inside Step 2
    $$('[data-pay-method]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const m = tab.dataset.payMethod;
        $$('[data-pay-method]').forEach((t) => t.classList.toggle('active', t === tab));
        $('#payPanelTransfer').classList.toggle('hidden', m !== 'transfer');
        $('#payPanelCard').classList.toggle('hidden', m !== 'card');
        $('#payPanelMp').classList.toggle('hidden', m !== 'mp');
      });
    });

    // Copy buttons
    $$('[data-copy-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const text = $(`#${btn.dataset.copyTarget}`).textContent;
        navigator.clipboard?.writeText(text).catch(() => {});
        showToast(`✓ Copiado: ${text}`);
      });
    });

    // Live virtual card preview formatting
    $('#cardNumber').addEventListener('input', (e) => {
      const raw = e.target.value.replace(/\D/g, '').slice(0, 16);
      const formatted = raw.replace(/(.{4})/g, '$1 ').trim();
      e.target.value = formatted;
      $('#vcNumPreview').textContent = formatted ? `${formatted.slice(0, 4)}  ••••  ••••  ${raw.slice(-4)}` : '••••  ••••  ••••  ••••';
    });
    $('#cardExp').addEventListener('input', (e) => {
      $('#vcExpPreview').textContent = e.target.value || 'MM/AA';
    });

    // Simulated Automated Payments (All 3 Methods!)
    $('#simulateTransferBtn').addEventListener('click', () => executeAutomatedPayment('Transferencia 3.0 (Auto)'));
    $('#simulateCardBtn').addEventListener('click', () => executeAutomatedPayment('Tarjeta en App (Visa)'));
    $('#simulateMpBtn').addEventListener('click', () => executeAutomatedPayment('Mercado Pago Embebido'));

    // Success Reveal Actions
    $('#copyTicketsBtn').addEventListener('click', () => {
      const latest = state.orders[0];
      if (!latest) return;
      const str = latest.tickets.map((t) => `#${t}`).join(', ');
      navigator.clipboard?.writeText(str).catch(() => {});
      showToast('✓ Números copiados al portapapeles');
    });

    $('#goToUnlockedHubBtn').addEventListener('click', () => {
      closeCheckout();
      $('#sekur-hub').scrollIntoView({ behavior: 'smooth' });
      showToast('🏋️ ¡Tu Pase QR y SEKUR PRO Hub están activos!');
    });

    $('#goToAuditBtn').addEventListener('click', () => {
      closeCheckout();
      $('#auditoria').scrollIntoView({ behavior: 'smooth' });
    });

    // Workout Tabs & Guide Download
    $$('#workoutTabs .wt-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        $$('#workoutTabs .wt-tab').forEach((t) => t.classList.toggle('active', t === tab));
        renderWorkouts(tab.dataset.day);
      });
    });

    $('#downloadGuideBtn').addEventListener('click', () => {
      const lines = ['SEKUR TRAINING CENTER — GUÍA DIGITAL SEKUR PRO (HIPERTROFIA 4 DÍAS)', '='.repeat(68), ''];
      Object.entries(WORKOUTS).forEach(([day, exs]) => {
        lines.push(`>>> ${day.toUpperCase()}`);
        exs.forEach((e) => lines.push(`  - ${e.name} | ${e.sets} (${e.note})`));
        lines.push('');
      });
      const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'SEKUR-PRO-Rutina-4D.txt';
      a.click();
      URL.revokeObjectURL(url);
      showToast('✓ Guía Digital SEKUR PRO descargada');
    });

    // Macro calculator listeners
    ['mWeight', 'mHeight', 'mAge', 'mGoal'].forEach((id) => {
      $(`#${id}`).addEventListener('input', updateMacros);
      $(`#${id}`).addEventListener('change', updateMacros);
    });

    // DNI Lookup
    $('#lookupForm').addEventListener('submit', (e) => {
      e.preventDefault();
      runDniLookup($('#lookupInput').value);
    });
    $$('.example-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const val = chip.dataset.fillDni;
        if (!val) return;
        $('#lookupInput').value = val;
        runDniLookup(val);
      });
    });

    // Owner Admin Dashboard Modal
    $$('[data-open-admin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        refreshLiveStats();
        $('#adminModal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      });
    });
    $('#closeAdminBtn').addEventListener('click', () => {
      $('#adminModal').classList.add('hidden');
      document.body.style.overflow = '';
    });
    $('#adminModal').addEventListener('click', (e) => {
      if (e.target.id === 'adminModal') {
        $('#adminModal').classList.add('hidden');
        document.body.style.overflow = '';
      }
    });
    $('#exportVeltronikBtn').addEventListener('click', exportVeltronikCSV);
    $('#runLiveDrawBtn').addEventListener('click', runCertifiedLiveDraw);

    // Legal Modals
    $('#openAmoeBtn').addEventListener('click', () => openLegalModal('amoe'));
    $('#openTermsBtn').addEventListener('click', () => openLegalModal('terms'));
    $('#closeLegalBtn').addEventListener('click', () => {
      $('#legalModal').classList.add('hidden');
      document.body.style.overflow = '';
    });
    $('#legalModal').addEventListener('click', (e) => {
      if (e.target.id === 'legalModal') {
        $('#legalModal').classList.add('hidden');
        document.body.style.overflow = '';
      }
    });

    // Escape closes modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCheckout();
        $('#adminModal').classList.add('hidden');
        $('#legalModal').classList.add('hidden');
        document.body.style.overflow = '';
      }
    });
  }

  // Boot
  initCountdown();
  initTicker();
  renderWorkouts('push');
  updateMacros();
  refreshLiveStats();
  bindEvents();
})();
