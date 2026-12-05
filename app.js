    const SNAP_KEY = 'cutkif_snap_v3';
    const QUEUE_KEY = 'cutkif_queue_v3';
    const DLQ_KEY = 'cutkif_dlq_v3';
    const CFG_KEY = 'cutkif_cfg_v3';
    const PIN_HASH_KEY = 'cutkif_pin_hash_v3';
    const PRIV_KEY = 'cutkif_privacy_v3';
    const INV_CARD_KEY = 'cutkif_inv_card_v3';
    const PAGE_SIZE = 30;
    const REQUEST_TIMEOUT_MS = 25000;
    const EMBEDDED_ICON_URI = 'data:image/png;base64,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'; // v58: لوگو بدون پس‌زمینه (روی هر تمی بدون مربع دیده می‌شود)

    const DEFAULT_EXPENSE_CATS = ['تجهیزات و کار', 'خوراک', 'رفت‌وآمد', 'دارو و درمان', 'خرید شخصی', 'قسط و قبض', 'سایر'];
    const DEFAULT_INCOME_CATS = ['درآمد پروژه', 'حقوق ماهانه', 'انعام', 'سود بانکی', 'بازپرداخت هزینه', 'درآمد متفرقه', 'سایر'];
    const CUSTOM_CATS_KEY = 'cutkif_custom_cats_v1';
    function getCustomCats() {
      try {
        const obj = JSON.parse(localStorage.getItem(CUSTOM_CATS_KEY) || '{}');
        return {
          expense: Array.isArray(obj.expense) ? obj.expense : [],
          income: Array.isArray(obj.income) ? obj.income : []
        };
      } catch (e) { return { expense: [], income: [] }; }
    }
    function saveCustomCats(obj) {
      try { localStorage.setItem(CUSTOM_CATS_KEY, JSON.stringify(obj)); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
    }
    function getExpenseCats() {
      const cust = getCustomCats().expense;
      return DEFAULT_EXPENSE_CATS.slice(0, -1).concat(cust.filter(c => !DEFAULT_EXPENSE_CATS.includes(c))).concat(['سایر']);
    }
    function getIncomeCats() {
      const cust = getCustomCats().income;
      return DEFAULT_INCOME_CATS.slice(0, -1).concat(cust.filter(c => !DEFAULT_INCOME_CATS.includes(c))).concat(['سایر']);
    }
    const EXPENSE_CATS = DEFAULT_EXPENSE_CATS;
    const INCOME_CATS = ['درآمد پروژه', 'حقوق ماهانه', 'سود بانکی', 'درآمد متفرقه', 'سایر'];
    const PERSIAN_MONTHS = {
      '01': 'فروردین', '02': 'اردیبهشت', '03': 'خرداد', '04': 'تیر',
      '05': 'مرداد', '06': 'شهریور', '07': 'مهر', '08': 'آبان',
      '09': 'آذر', '10': 'دی', '11': 'بهمن', '12': 'اسفند'
    };

    function defaultSnapshot() {
      return {
        clients: [],
        workItems: [],
        payments: [],
        accounts: [],
        transactions: [],
        presets: [
          { id: 'p1', label: 'ریلز ساده', amount: 1500000, type: 'ویدیو' },
          { id: 'p2', label: 'ادیت سنگین', amount: 2500000, type: 'ویدیو' },
          { id: 'p3', label: 'ساعت ضبط', amount: 500000, type: 'روز ضبط' },
          { id: 'p4', label: 'اجاره نور/صدا', amount: 1000000, type: 'اجاره تجهیزات' }
        ],
        fixedBills: [],
        clientProfiles: {}
      };
    }

    let config = { apiUrl: '', secretKey: '' };
    let serverSnapshot = defaultSnapshot();
    // آیا داده تراکنش‌ها واقعی است؟ (حالت محلی، کش قبلی سرور یا دریافت از سرور) — تا قبلش آشتی‌دادن اقساط/اشتراک‌ها اجرا نشود
    let __txDataReady = false;
    function isTxDataReady() { return __txDataReady || !(config.apiUrl && config.secretKey); }
    let offlineQueue = [];
    let deadLetterQueue = [];
    let state = defaultSnapshot();
    let syncPromise = Promise.resolve();
    let isSyncing = false;
    let isPrivacyOn = false;
    let activeClientId = '';
    let activeInvoiceClientId = '';
    let activeTxFilterType = '';
    let workLimit = PAGE_SIZE;
    let txLimit = PAGE_SIZE;
    let pinBuffer = '';
    let pinFails = 0;
    let pinLockUntil = 0;
    let bgHiddenAt = 0;
    let activeUndoOpId = null;
    let undoBarTimer = null;

    // ==================== ابزارک‌های پایه و الگوریتم دقیق تاریخ جلالی ====================
    function genId(prefix) {
      if (typeof crypto !== 'undefined' && crypto.randomUUID) return prefix + '_' + crypto.randomUUID();
      return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
    }

    function normFa(s) {
      return String(s || '').replace(/ي/g, 'ی').replace(/ك/g, 'ک')
        .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
        .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
        .replace(/\s+/g, ' ').trim();
    }

    function toEn(s) { return String(s == null ? '' : s).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)); }
    function toFa(s) {
      const str = String(s === undefined || s === null ? '' : s);
      return str.replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
    }

    function parseNum(val) {
      if (typeof val === 'number') return isNaN(val) ? 0 : val;
      const n = Number(normFa(val).replace(/[,،٬\s]/g, '').replace(/٫/g, '.'));
      return isNaN(n) ? 0 : n;
    }

    function formatCardInput(el) {
      const d = normFa(el.value).replace(/[^\d]/g, '').slice(0, 16);
      el.value = d.replace(/(.{4})(?=.)/g, '$1-');
    }

    function formatMoneyInput(el) {
      const digits = normFa(el.value).replace(/[^\d]/g, '');
      el.value = digits ? Number(digits).toLocaleString('en-US') : '';
    }

    function setMoneyInput(id, num) {
      const n = Number(num) || 0;
      document.getElementById(id).value = n > 0 ? n.toLocaleString('en-US') : (num === 0 ? '0' : '');
    }

    function fmt(num) { return Math.abs(Number(num) || 0).toLocaleString('fa-IR'); }
    function fmtSigned(num) { const n = Number(num) || 0; return (n < 0 ? '−' : '') + Math.abs(n).toLocaleString('fa-IR'); }
    function maskAmt(str) { return isPrivacyOn ? '••••••' : str; }

    /**
     * تبدیل الگوریتمی دقیق میلادی به شمسی (مستقل از Intl مرورگر)
     */
    function gregorianToJalali(gy, gm, gd) {
      const g_d_m = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
      let jy = gy <= 1600 ? 0 : 979;
      gy -= gy <= 1600 ? 621 : 1600;
      const gy2 = gm > 2 ? gy + 1 : gy;
      let days = 365 * gy + Math.floor((gy2 + 3) / 4) - Math.floor((gy2 + 99) / 100) + Math.floor((gy2 + 399) / 400) - 80 + gd + g_d_m[gm - 1];
      jy += 33 * Math.floor(days / 12053);
      days %= 12053;
      jy += 4 * Math.floor(days / 1461);
      days %= 1461;
      if (days > 365) { jy += Math.floor((days - 1) / 365); days = (days - 1) % 365; }
      const jm = days < 186 ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30);
      const jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30);
      return jy + '/' + String(jm).padStart(2, '0') + '/' + String(jd).padStart(2, '0');
    }

    function jalaliFromOffset(dayOffset) {
      const dt = new Date();
      dt.setDate(dt.getDate() + (dayOffset || 0));
      return gregorianToJalali(dt.getFullYear(), dt.getMonth() + 1, dt.getDate());
    }

    function todayJalali() { return jalaliFromOffset(0); }

    function setRelativeDate(inputId, offsetDays) {
      document.getElementById(inputId).value = jalaliFromOffset(offsetDays);
    }

    function normalizeDateStr(str, strict) {
      const s = normFa(str);
      const m = s.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/);
      if (!m) return '';
      const mo = parseInt(m[2], 10);
      let dy = parseInt(m[3], 10);
      if (!(mo >= 1 && mo <= 12) || !(dy >= 1)) return '';
      const ml = jalaliMonthDays(parseInt(m[1], 10), mo);
      if (dy > ml) { if (strict) return ''; dy = ml; }
      return m[1] + '/' + String(mo).padStart(2, '0') + '/' + String(dy).padStart(2, '0');
    }

    function jalaliToApproxDays(str) {
      const n = normalizeDateStr(str);
      if (!n) return 0;
      const p = n.split('/').map(Number);
      return p[0] * 365 + (p[1] <= 6 ? (p[1] - 1) * 31 : 186 + (p[1] - 7) * 30) + p[2];
    }

    function monthKeyFromDate(d) {
      const n = normalizeDateStr(d);
      return n ? n.slice(0, 7) : '';
    }

    function prevMonthKey(ym) {
      if (!ym) return '';
      const p = ym.split('/');
      let y = Number(p[0]), m = Number(p[1]) - 1;
      if (m < 1) { m = 12; y -= 1; }
      return y + '/' + String(m).padStart(2, '0');
    }

    function formatMonthLabel(ym) {
      if (!ym) return 'همه ماه‌ها';
      const p = ym.split('/');
      return (PERSIAN_MONTHS[p[1]] || p[1]) + ' ' + toFa(p[0]);
    }

    function escapeHtml(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.add('show');
      clearTimeout(window._tTimer);
      window._tTimer = setTimeout(() => el.classList.remove('show'), 2600);
    }

    function detectIranBankKey(name, cardNum) {
      const n = normFa(name || '');
      const bin = toEn(cardNum || '').replace(/\D/g, '').slice(0, 6);
      if (n.includes('بلو') || bin === '621986') return 'blu';
      if (n.includes('مهر') || bin === '606373') return 'mehr';
      if (n.includes('مسکن') || bin === '628023') return 'maskan';
      if (n.includes('رفاه') || bin === '589463') return 'refah';
      if (n.includes('ملت') || bin === '610433') return 'mellat';
      if (n.includes('ملی') || bin === '603799') return 'melli';
      if (n.includes('صادرات') || bin === '603769') return 'saderat';
      if (n.includes('سامان')) return 'saman';
      if (n.includes('پاسارگاد') || bin === '502229') return 'pasargad';
      if (n.includes('پارسیان') || bin === '622106') return 'parsian';
      if (n.includes('کشاورزی') || bin === '603770') return 'keshavarzi';
      if (n.includes('تجارت') || bin === '627353' || bin === '585983') return 'tejarat';
      if (n.includes('سپه') || bin === '589210') return 'sepah';
      if (n.includes('اقتصاد') || bin === '627412') return 'enbank';
      if (n.includes('ایران‌زمین') || n.includes('ایران زمین') || bin === '505785') return 'iranzamin';
      return 'other';
    }

    function bankBadgeSvg(name, cardNum) {
      const k = detectIranBankKey(name, cardNum);
      if (k === 'blu') return '<span class="bank-badge" style="background:#1D9BF0;" title="بلوبانک"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M7.5 4.5v15" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="13.2" cy="14.2" r="4.3" stroke="#fff" stroke-width="2.4"/><circle cx="17.8" cy="7.2" r="1.8" fill="#fff"/></svg></span>';
      if (k === 'mehr') return '<span class="bank-badge" style="background:#059669;" title="بانک مهر ایران"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4.2" fill="#FDE047"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg></span>';
      if (k === 'maskan') return '<span class="bank-badge" style="background:#EA580C;" title="بانک مسکن"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M3.5 11.5L12 4.5l8.5 7" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.5 10.5v8.5h11v-8.5" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/><rect x="10" y="13.5" width="4" height="5.5" fill="#fff" rx="0.8"/></svg></span>';
      if (k === 'refah') return '<span class="bank-badge" style="background:#0284C7;" title="بانک رفاه"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="7.5" stroke="#fff" stroke-width="2.2"/><path d="M8.5 13.5L12 8.5l3.5 5M10 15.5h4" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
      if (k === 'mellat') return '<span class="bank-badge" style="background:#DC2626;" title="بانک ملت"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 4L19 12L12 20L5 12Z" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.6" fill="#FDE047"/></svg></span>';
      if (k === 'melli') return '<span class="bank-badge" style="background:#B45309;" title="بانک ملی"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 18h16M6 18v-7M10 18v-7M14 18v-7M18 18v-7M3.5 11L12 5.5 20.5 11z" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
      if (k === 'saderat') return '<span class="bank-badge" style="background:#1D4ED8;" title="بانک صادرات"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="7.5" stroke="#fff" stroke-width="2.1"/><path d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4" stroke="#FDE047" stroke-width="2.2" stroke-linecap="round"/></svg></span>';
      if (k === 'saman') return '<span class="bank-badge" style="background:#0EA5E9;" title="بانک سامان"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M15.5 7.5c-1.8-1.5-5.5-1.5-6.5 1-1 2.2 1.5 3.1 3.5 3.7 2 .6 4.2 1.5 3.3 3.8-1 2.3-4.8 2.5-6.8.8" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg></span>';
      if (k === 'pasargad') return '<span class="bank-badge" style="background:#CA8A04;" title="بانک پاسارگاد"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="5" y="15" width="14" height="3" rx="1" fill="#fff"/><rect x="7" y="11" width="10" height="3" rx="1" fill="#fff"/><rect x="9" y="7" width="6" height="3" rx="1" fill="#fff"/></svg></span>';
      if (k === 'parsian') return '<span class="bank-badge" style="background:#9A3412;" title="بانک پارسیان"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><polygon points="12,4 19,9 16.5,18 7.5,18 5,9" stroke="#fff" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="2.2" fill="#FDE047"/></svg></span>';
      if (k === 'keshavarzi') return '<span class="bank-badge" style="background:#15803D;" title="بانک کشاورزی"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 19V7M12 13c-3 0-5-2-5-5 3 0 5 2 5 5zM12 10c3 0 5-2 5-5-3 0-5 2-5 5z" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
      if (k === 'tejarat') return '<span class="bank-badge" style="background:#2563EB;" title="بانک تجارت"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 7h14M12 7v11M8 12h8" stroke="#fff" stroke-width="2.3" stroke-linecap="round"/></svg></span>';
      if (k === 'sepah') return '<span class="bank-badge" style="background:#B91C1C;" title="بانک سپه"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 4l6.5 3.5v5c0 4-2.8 6.5-6.5 7.5-3.7-1-6.5-3.5-6.5-7.5v-5L12 4z" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg></span>';
      if (k === 'enbank') return '<span class="bank-badge" style="background:#6D28D9;" title="اقتصاد نوین"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="5" y="5" width="14" height="14" rx="3.5" stroke="#fff" stroke-width="2.1"/><path d="M9 12h6M12 9v6" stroke="#fff" stroke-width="2.1" stroke-linecap="round"/></svg></span>';
      if (k === 'iranzamin') return '<span class="bank-badge" style="background:#7C3AED;" title="بانک ایران‌زمین"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="7.5" stroke="#fff" stroke-width="2"/><path d="M4.5 12h15M12 4.5c2.2 2.2 2.2 12.8 0 15M12 4.5c-2.2 2.2-2.2 12.8 0 15" stroke="#fff" stroke-width="1.6"/></svg></span>';
      return '<span class="bank-badge" title="کارت بانکی"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><rect x="2.5" y="5" width="19" height="14" rx="3"/><line x1="2.5" y1="10" x2="21.5" y2="10"/></svg></span>';
    }

    function cardThemeClass(name, cardNum) {
      const n = String(name || '');
      const k = detectIranBankKey(n, cardNum);
      if (k === 'blu') return 'theme-blu';
      if (k === 'mehr' || k === 'keshavarzi') return 'theme-mehr';
      if (n.includes('پس') && k === 'maskan') return 'theme-maskan-save';
      if (n.includes('سود') && k === 'maskan') return 'theme-maskan-profit';
      if (k === 'maskan' || k === 'pasargad' || k === 'melli') return 'theme-maskan-save';
      if (k === 'refah' || k === 'saman' || k === 'saderat' || k === 'tejarat') return 'theme-blu';
      return 'theme-default';
    }

    // ==================== هش امن PIN و قفل پس از ۳۰ ثانیه ====================
    async function hashPin(pin) {
      const str = 'cutkif_salt_v3_' + pin;
      if (typeof crypto !== 'undefined' && crypto.subtle) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
      }
      let h = 2166136261;
      for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
      return (h >>> 0).toString(16);
    }

    function openPinLockIfEnabled() {
      try {
        if (localStorage.getItem(PIN_HASH_KEY)) {
          pinBuffer = '';
          updatePinDots();
          document.getElementById('pinHint').textContent = 'رمز ۴ رقمی را وارد کن';
          document.getElementById('pinOverlay').classList.add('open');
        }
      } catch (e) {}
    }

    function updatePinDots() {
      document.querySelectorAll('#pinDots .pin-dot').forEach((d, idx) => d.classList.toggle('filled', idx < pinBuffer.length));
    }

    function pinTap(e, digit) { if (e) e.preventDefault(); pinPress(digit); }
    function pinClearTap(e) { if (e) e.preventDefault(); pinClear(); }
    function pinBackTap(e) { if (e) e.preventDefault(); pinBack(); }
    async function pinPress(digit) {
      if (Date.now() < pinLockUntil) {
        const rem = Math.ceil((pinLockUntil - Date.now()) / 1000);
        document.getElementById('pinHint').textContent = 'تلاش بیش از حد؛ ' + toFa(rem) + ' ثانیه صبر کن';
        return;
      }
      if (pinBuffer.length >= 4) return;
      pinBuffer += digit;
      updatePinDots();
      if (pinBuffer.length === 4) {
        const savedHash = localStorage.getItem(PIN_HASH_KEY) || '';
        const enteredHash = await hashPin(pinBuffer);
        if (enteredHash === savedHash) {
          pinFails = 0;
          pinBuffer = '';
          const ov = document.getElementById('pinOverlay');
          ov.classList.add('unlocking');
          setTimeout(() => {
            ov.classList.remove('open', 'unlocking');
            updatePinDots();
          }, 180);
        } else {
          pinFails++;
          const dots = document.getElementById('pinDots');
          dots.classList.remove('shake');
          void dots.offsetWidth;
          dots.classList.add('shake');
          if (pinFails >= 5) {
            pinLockUntil = Date.now() + 30000;
            pinFails = 0;
            document.getElementById('pinHint').textContent = '۵ تلاش ناموفق؛ ۳۰ ثانیه قفل شد';
          } else {
            document.getElementById('pinHint').textContent = 'رمز اشتباه است (' + toFa(5 - pinFails) + ' تلاش باقی‌مانده)';
          }
          setTimeout(() => {
            dots.classList.remove('shake');
            pinBuffer = '';
            updatePinDots();
          }, 360);
        }
      }
    }
    function pinClear() { pinBuffer = ''; updatePinDots(); }
    function pinBack() { pinBuffer = pinBuffer.slice(0, -1); updatePinDots(); }

    // ==================== اعتبارسنجی State و بازسازی قطعی از روی صف ====================
    function normalizeState(raw) {
      const def = defaultSnapshot();
      const s = (raw && typeof raw === 'object') ? raw : def;
      return {
        clients: Array.isArray(s.clients) ? s.clients.map(c => ({
          id: String(c.id || genId('cl')), name: normFa(c.name),
          deliveredCount: Number(c.deliveredCount) || 0, pendingCount: Number(c.pendingCount) || 0,
          billedTotal: Number(c.billedTotal) || 0, pendingTotal: Number(c.pendingTotal) || 0,
          paidTotal: Number(c.paidTotal) || 0, balance: Number(c.balance) || 0, status: String(c.status || 'تسویه')
        })).filter(c => c.name) : [],
        workItems: Array.isArray(s.workItems) ? s.workItems.map(w => ({
          id: String(w.id || genId('wk')), date: String(w.date || ''), client: normFa(w.client),
          type: String(w.type || 'ویدیو'), title: String(w.title || ''), qty: Number(w.qty) || 1,
          status: String(w.status || 'ضبط شده'), amount: Number(w.amount) || 0,
          notes: String(w.notes || ''), dueDate: String(w.dueDate || '')
        })) : [],
        payments: Array.isArray(s.payments) ? s.payments.map(p => ({
          id: String(p.id || genId('py')), date: String(p.date || ''), client: normFa(p.client),
          amount: Number(p.amount) || 0, method: String(p.method || ''), notes: String(p.notes || ''),
          toAccount: normFa(p.toAccount)
        })) : [],
        accounts: Array.isArray(s.accounts) ? s.accounts.map(a => ({
          id: String(a.id || genId('ac')), name: normFa(a.name), type: String(a.type || 'کارت بانکی'),
          initialBalance: Number(a.initialBalance) || 0, totalIn: Number(a.totalIn) || 0,
          totalOut: Number(a.totalOut) || 0, currentBalance: Number(a.currentBalance) || 0,
          notes: String(a.notes || ''), cardNumber: String(a.cardNumber || ''), archived: !!a.archived
        })).filter(a => a.name) : def.accounts,
        transactions: Array.isArray(s.transactions) ? s.transactions.map(t => ({
          id: String(t.id || genId('tx')), date: String(t.date || ''), type: String(t.type || 'هزینه'),
          category: String(t.category || 'سایر'), fromAccount: normFa(t.fromAccount),
          toAccount: normFa(t.toAccount), client: normFa(t.client), amount: Number(t.amount) || 0,
          notes: String(t.notes || ''), refId: String(t.refId || '')
        })) : [],
        presets: Array.isArray(s.presets) ? s.presets : def.presets,
        fixedBills: Array.isArray(s.fixedBills) ? s.fixedBills : [],
        clientProfiles: (s.clientProfiles && typeof s.clientProfiles === 'object') ? s.clientProfiles : {}
      };
    }

    /**
     * تابع خالص اعمال یک عملیات روی کپی state (بدون هیچ تداخل یا Race Condition)
     */
    function applyOp(s, op) {
      const a = op.action, p = op.payload || {};
      if (a === 'addClient') {
        const nm = normFa(p.name);
        if (nm && !s.clients.some(c => c.name === nm)) {
          s.clients.push({ id: p.id || genId('cl'), name: nm, deliveredCount: 0, pendingCount: 0, billedTotal: 0, pendingTotal: 0, paidTotal: 0, balance: 0, status: 'تسویه' });
        }
      } else if (a === 'renameClient') {
        const c = s.clients.find(x => x.id === p.id);
        if (c) {
          const old = c.name, nw = normFa(p.newName);
          c.name = nw;
          s.workItems.forEach(w => { if (w.client === old) w.client = nw; });
          s.payments.forEach(x => { if (x.client === old) x.client = nw; });
          s.transactions.forEach(t => { if (t.client === old) t.client = nw; });
          if (s.clientProfiles[old]) { s.clientProfiles[nw] = s.clientProfiles[old]; delete s.clientProfiles[old]; }
        }
      } else if (a === 'deleteClient') {
        s.clients = s.clients.filter(x => x.id !== p.id);
      } else if (a === 'saveClientProfile') {
        s.clientProfiles[normFa(p.clientName)] = {
          defaultVideoRate: Number(p.defaultVideoRate) || 0,
          defaultShootHourRate: Number(p.defaultShootHourRate) || 0,
          defaultVideoCount: Number(p.defaultVideoCount) || 4,
          defaultVideoPrefix: normFa(p.defaultVideoPrefix) || 'ریلز',
          monthlyPackageQuota: Number(p.monthlyPackageQuota) || 0
        };
      } else if (a === 'addAccount') {
        if (!s.accounts.some(x => x.name === normFa(p.name))) {
          s.accounts.push({ id: p.id || genId('ac'), name: normFa(p.name), type: p.type || 'کارت بانکی', initialBalance: Number(p.initialBalance) || 0, totalIn: 0, totalOut: 0, currentBalance: Number(p.initialBalance) || 0, notes: p.notes || '', cardNumber: p.cardNumber || '', archived: false });
        }
      } else if (a === 'updateAccount') {
        const acc = s.accounts.find(x => x.id === p.id);
        if (acc) {
          const old = acc.name, nw = normFa(p.name);
          Object.assign(acc, { name: nw, type: p.type, initialBalance: Number(p.initialBalance) || 0, notes: p.notes || '', cardNumber: p.cardNumber || '' });
          if (old !== nw) {
            s.transactions.forEach(t => { if (t.fromAccount === old) t.fromAccount = nw; if (t.toAccount === old) t.toAccount = nw; });
            s.payments.forEach(py => { if (py.toAccount === old) py.toAccount = nw; });
          }
        }
      } else if (a === 'archiveAccount') {
        const acc = s.accounts.find(x => x.id === p.id);
        if (acc) acc.archived = !!p.archived;
      } else if (a === 'deleteAccount') {
        s.accounts = s.accounts.filter(x => x.id !== p.id);
      } else if (a === 'addWorkItem') {
        s.workItems.unshift({ id: p.id, date: p.date, client: normFa(p.client), type: p.type, title: p.title, qty: Number(p.qty) || 1, status: p.status, amount: Number(p.amount) || 0, notes: p.notes || '', dueDate: p.dueDate || '' });
        if (p.paidFromAccount && Number(p.amount) > 0) {
          s.transactions.unshift({ id: p.linkedTxId || genId('tx'), date: p.date, type: 'هزینه', category: 'تجهیزات و کار', fromAccount: normFa(p.paidFromAccount), toAccount: '', client: normFa(p.client), amount: Number(p.amount), notes: p.title, refId: p.id });
        }
      } else if (a === 'addShootDayBatch') {
        (p.items || []).forEach(it => {
          s.workItems.unshift({ id: it.id, date: p.date, client: normFa(p.client), type: it.type, title: it.title, qty: Number(it.qty) || 1, status: it.status, amount: Number(it.amount) || 0, notes: it.notes || '', dueDate: it.dueDate || '' });
          if (it.paidFromAccount && Number(it.amount) > 0) {
            s.transactions.unshift({ id: it.linkedTxId || genId('tx'), date: p.date, type: 'هزینه', category: 'تجهیزات و کار', fromAccount: normFa(it.paidFromAccount), toAccount: '', client: normFa(p.client), amount: Number(it.amount), notes: it.title, refId: it.id });
          }
        });
      } else if (a === 'updateWorkItem') {
        const w = s.workItems.find(x => x.id === p.id);
        if (w) Object.assign(w, { date: p.date, client: normFa(p.client), type: p.type, title: p.title, qty: Number(p.qty) || 1, status: p.status, amount: Number(p.amount) || 0, notes: p.notes || '', dueDate: p.dueDate || '' });
        const lt = s.transactions.find(t => t.refId === p.id);
        if (lt) Object.assign(lt, { date: p.date, client: normFa(p.client), amount: Number(p.amount) || 0, notes: p.title + (p.notes ? ' - ' + p.notes : '') });
      } else if (a === 'updateWorkStatus') {
        const w = s.workItems.find(x => x.id === p.id);
        if (w) { w.status = p.newStatus; if (p.finalAmount !== undefined && p.finalAmount !== null && p.finalAmount !== '') w.amount = Number(p.finalAmount) || 0; }
      } else if (a === 'bulkDeliverClientEditing') {
        const set = new Set(p.ids || []);
        s.workItems.forEach(w => { if (set.has(w.id)) w.status = 'تحویل شده'; });
      } else if (a === 'deleteWorkItem') {
        s.workItems = s.workItems.filter(x => x.id !== p.id);
        s.transactions = s.transactions.filter(t => t.refId !== p.id);
      } else if (a === 'addPayment') {
        s.payments.unshift({ id: p.id, date: p.date, client: normFa(p.client), amount: Number(p.amount) || 0, method: p.method || '', notes: p.notes || '', toAccount: normFa(p.toAccount) });
        if (p.toAccount) {
          s.transactions.unshift({ id: p.linkedTxId || genId('tx'), date: p.date, type: 'درآمد', category: 'درآمد پروژه', fromAccount: '', toAccount: normFa(p.toAccount), client: normFa(p.client), amount: Number(p.amount) || 0, notes: p.notes || ('واریزی از ' + p.client), refId: p.id });
        }
      } else if (a === 'updatePayment') {
        const py = s.payments.find(x => x.id === p.id);
        if (py) Object.assign(py, { date: p.date, client: normFa(p.client), amount: Number(p.amount) || 0, method: p.method || '', notes: p.notes || '', toAccount: normFa(p.toAccount) });
        const ltIdx = s.transactions.findIndex(t => t.refId === p.id);
        if (ltIdx !== -1) {
          if (p.toAccount) Object.assign(s.transactions[ltIdx], { date: p.date, toAccount: normFa(p.toAccount), client: normFa(p.client), amount: Number(p.amount) || 0, notes: p.notes || ('واریزی از ' + p.client) });
          else s.transactions.splice(ltIdx, 1);
        } else if (p.toAccount) {
          s.transactions.unshift({ id: p.linkedTxId || genId('tx'), date: p.date, type: 'درآمد', category: 'درآمد پروژه', fromAccount: '', toAccount: normFa(p.toAccount), client: normFa(p.client), amount: Number(p.amount) || 0, notes: p.notes || ('واریزی از ' + p.client), refId: p.id });
        }
      } else if (a === 'deletePayment') {
        s.payments = s.payments.filter(x => x.id !== p.id);
        s.transactions = s.transactions.filter(t => t.refId !== p.id);
      } else if (a === 'addTransaction') {
        s.transactions.unshift({ id: p.id, date: p.date, type: p.type, category: p.category, fromAccount: normFa(p.fromAccount), toAccount: normFa(p.toAccount), client: normFa(p.client), amount: Number(p.amount) || 0, notes: p.notes || '', refId: p.refId || '' });
      } else if (a === 'updateTransaction') {
        const tx = s.transactions.find(x => x.id === p.id);
        if (tx) Object.assign(tx, { date: p.date, type: p.type, category: p.category, fromAccount: normFa(p.fromAccount), toAccount: normFa(p.toAccount), amount: Number(p.amount) || 0, notes: p.notes || '' });
      } else if (a === 'deleteTransaction') {
        s.transactions = s.transactions.filter(x => x.id !== p.id);
      } else if (a === 'savePresets') {
        s.presets = p.presets || [];
      } else if (a === 'saveFixedBills') {
        s.fixedBills = p.bills || [];
      } else if (a === 'applyFixedBillsBatch') {
        (p.bills || []).forEach(b => s.transactions.unshift({ id: b.txId || genId('tx'), date: p.date, type: 'هزینه', category: b.category, fromAccount: normFa(b.fromAccount), toAccount: '', client: '', amount: Number(b.amount) || 0, notes: b.label, refId: '' }));
      }
    }

    let __txVer = 0;
    function recalcDerived(s) {
      __txVer++;
      s.clients.forEach(c => {
        const ws = s.workItems.filter(w => w.client === c.name);
        const ps = s.payments.filter(p => p.client === c.name);
        const qtySum = arr => arr.reduce((n, w) => n + (Number(w.qty) || 1), 0);
        c.deliveredCount = qtySum(ws.filter(w => w.type === 'ویدیو' && w.status === 'تحویل شده'));
        c.pendingCount = qtySum(ws.filter(w => w.type === 'ویدیو' && (w.status === 'ضبط شده' || w.status === 'در حال ادیت')));
        c.billedTotal = ws.filter(w => w.status === 'تحویل شده' || w.status === 'انجام شده').reduce((sum, w) => sum + w.amount, 0);
        c.pendingTotal = ws.filter(w => w.status === 'ضبط شده' || w.status === 'در حال ادیت').reduce((sum, w) => sum + w.amount, 0);
        c.paidTotal = ps.reduce((sum, p) => sum + p.amount, 0);
        c.balance = c.billedTotal - c.paidTotal;
        c.status = c.balance > 0 ? 'بدهکار (طلب شما)' : (c.balance < 0 ? 'بستانکار (اعتبار کارفرما)' : 'تسویه');
      });
      s.accounts.forEach(a => {
        a.totalIn = s.transactions.filter(t => t.toAccount === a.name).reduce((sum, t) => sum + t.amount, 0);
        a.totalOut = s.transactions.filter(t => t.fromAccount === a.name).reduce((sum, t) => sum + t.amount, 0);
        a.currentBalance = a.initialBalance + a.totalIn - a.totalOut;
      });
    }

    function rebuildState() {
      const cloned = JSON.parse(JSON.stringify(serverSnapshot));
      for (let i = 0; i < offlineQueue.length; i++) {
        applyOp(cloned, offlineQueue[i]);
      }
      recalcDerived(cloned);
      state = cloned;
    }

    let _saveTimer = null;
    function saveStorageNow() {
      if (_saveTimer) { clearTimeout(_saveTimer); _saveTimer = null; }
      try {
        localStorage.setItem(SNAP_KEY, JSON.stringify(serverSnapshot));
        localStorage.setItem(QUEUE_KEY, JSON.stringify(offlineQueue));
        localStorage.setItem(DLQ_KEY, JSON.stringify(deadLetterQueue));
        localStorage.setItem(CFG_KEY, JSON.stringify(config));
      } catch (e) {
        showToast('هشدار: حافظه مرورگر پر است و تغییرات ذخیره نشد!');
      }
    }
    function saveStorage(immediate) {
      if (immediate) { saveStorageNow(); return; }
      if (_saveTimer) clearTimeout(_saveTimer);
      _saveTimer = setTimeout(saveStorageNow, 150);
    }
    window.addEventListener('pagehide', saveStorageNow);

    function loadStorage() {
      try {
        isPrivacyOn = localStorage.getItem(PRIV_KEY) === '1';
        const c = JSON.parse(localStorage.getItem(CFG_KEY) || 'null');
        if (c && typeof c === 'object') config = { apiUrl: c.apiUrl || '', secretKey: c.secretKey || '' };
        const q = JSON.parse(localStorage.getItem(QUEUE_KEY) || 'null');
        if (Array.isArray(q)) offlineQueue = q;
        const d = JSON.parse(localStorage.getItem(DLQ_KEY) || 'null');
        if (Array.isArray(d)) deadLetterQueue = d;
        const s = JSON.parse(localStorage.getItem(SNAP_KEY) || 'null');
        if (s) { serverSnapshot = normalizeState(s); __txDataReady = true; }
      } catch (e) {}
    }

    function anySheetOpen() {
      return !!document.querySelector('.sheet-backdrop.open');
    }

    function updateSyncUI(mode, text) {
      const _sd = document.getElementById('syncDot'); _sd.className = 'sync-dot-mini' + (mode ? ' ' + mode : ''); _sd.title = text || '';
      document.getElementById('syncText').textContent = text;
      document.getElementById('setupBanner').style.display = (config.apiUrl && config.secretKey) ? 'none' : 'flex';
    }

    // ==================== صف همگام‌سازی ضدتداخل + Undo ماندگار ====================
    function enqueueOp(action, payload, toastMsg, undoOptions) {
      if (toastMsg || (undoOptions && undoOptions.label)) haptic(undoOptions && undoOptions.label ? 20 : 12);
      const op = {
        id: genId('op'),
        action: action,
        payload: payload || {},
        createdAt: Date.now()
      };
      if (undoOptions && undoOptions.delayMs) {
        op.undoUntil = Date.now() + undoOptions.delayMs;
      }

      if (config.apiUrl && config.secretKey) {
        offlineQueue.push(op);
      } else {
        // در حالت محلیِ بدون سرور، مستقیم روی serverSnapshot اعمال می‌شود
        if (op.undoUntil) {
          offlineQueue.push(op);
        } else {
          applyOp(serverSnapshot, op);
        }
      }

      rebuildState();
      saveStorage();
      renderAll();
      if (activeClientId && document.getElementById('clientDetailSheet').classList.contains('open')) renderClientDetail();

      if (undoOptions && undoOptions.label) {
        // حذف قبلیِ در انتظار «برگرداندن» را اول نهایی کن تا در صف گیر نکند
        if (activeUndoOpId && activeUndoOpId !== op.id) {
          const prevId = activeUndoOpId;
          const pIdx = offlineQueue.findIndex(x => x.id === prevId);
          if (pIdx !== -1) {
            if (!config.apiUrl || !config.secretKey) {
              applyOp(serverSnapshot, offlineQueue[pIdx]);
              offlineQueue.splice(pIdx, 1);
              rebuildState(); saveStorage();
            } else {
              offlineQueue[pIdx].undoUntil = Date.now();
              saveStorage();
              scheduleFlush();
            }
          }
          activeUndoOpId = null;
        }
        activeUndoOpId = op.id;
        document.getElementById('undoText').textContent = undoOptions.label;
        document.getElementById('undoBar').classList.add('show');
        clearTimeout(undoBarTimer);
        undoBarTimer = setTimeout(() => {
          document.getElementById('undoBar').classList.remove('show');
          if (!config.apiUrl || !config.secretKey) {
            const idx = offlineQueue.findIndex(x => x.id === op.id);
            if (idx !== -1) {
              applyOp(serverSnapshot, offlineQueue[idx]);
              offlineQueue.splice(idx, 1);
              rebuildState(); saveStorage();
            }
          } else {
            scheduleFlush();
          }
          activeUndoOpId = null;
        }, undoOptions.delayMs || 5000);
      } else {
        if (toastMsg) showToast(toastMsg);
        scheduleFlush();
      }
    }

    function executeUndo() {
      if (!activeUndoOpId) return;
      clearTimeout(undoBarTimer);
      offlineQueue = offlineQueue.filter(op => op.id !== activeUndoOpId);
      activeUndoOpId = null;
      document.getElementById('undoBar').classList.remove('show');
      rebuildState();
      saveStorage();
      renderAll();
      if (activeClientId && document.getElementById('clientDetailSheet').classList.contains('open')) renderClientDetail();
      showToast('حذف لغو و بازگردانی شد');
    }

    async function callApi(action, payload) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), REQUEST_TIMEOUT_MS);
      try {
        const res = await fetch(config.apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          signal: ctrl.signal,
          body: JSON.stringify({ key: config.secretKey, action: action, payload: payload || {} })
        });
        const json = await res.json();
        if (!json || !json.ok) throw new Error((json && json.error) || 'پاسخ نامعتبر از سرور');
        return json;
      } finally {
        clearTimeout(timer);
      }
    }

    function scheduleFlush() {
      if (!config.apiUrl || !config.secretKey) return;
      if (!navigator.onLine) {
        updateSyncUI('offline', offlineQueue.length ? (toFa(offlineQueue.length) + ' مورد در صف آفلاین') : 'آفلاین');
        return;
      }
      syncPromise = syncPromise.then(() => flushQueueLoop()).catch(() => {});
    }

    async function flushQueueLoop() {
      let didFetchFresh = false;
      if (!config.apiUrl || !config.secretKey || !navigator.onLine) return;
      while (navigator.onLine) {
        const now = Date.now();
        const ready = offlineQueue.filter(op => !op.undoUntil || op.undoUntil <= now);
        if (!ready.length) break;

        isSyncing = true;
        updateSyncUI('syncing', 'در حال همگام‌سازی ' + toFa(ready.length) + ' مورد...');
        const batch = ready.slice(0, 40);
        const batchIds = new Set(batch.map(o => o.id));

        try {
          const json = await callApi('batchSync', { ops: batch });
          const results = Array.isArray(json.results) ? json.results : [];
          const failedMap = {};
          results.forEach(r => { if (!r.ok) failedMap[r.id] = r.error || 'خطای نامشخص'; });

          // انتقال عملیات‌های خطادار به صف خطا (Dead-Letter Queue) تا بقیه صف قفل نشود
          batch.forEach(op => {
            if (failedMap[op.id]) {
              deadLetterQueue.push({ ...op, error: failedMap[op.id], failedAt: Date.now() });
            }
          });

          offlineQueue = offlineQueue.filter(op => !batchIds.has(op.id));
          if (json.data) { serverSnapshot = normalizeState(json.data); didFetchFresh = true; __txDataReady = true; }
          rebuildState();
          if (json.data && json.data.cloudExtras) { applyCloudExtrasFromServer(json.data.cloudExtras); reconcileSubsWithTransactions(); }
          saveStorage();
          renderAll();
          if (activeClientId && document.getElementById('clientDetailSheet').classList.contains('open')) renderClientDetail();

          if (deadLetterQueue.length) {
            updateSyncUI('error', toFa(deadLetterQueue.length) + ' خطا در صف (تنظیمات)');
          } else {
            updateSyncUI('', 'متصل و همگام');
          }
        } catch (err) {
          updateSyncUI('offline', toFa(offlineQueue.length) + ' مورد در انتظار اتصال');
          break;
        } finally {
          isSyncing = false;
          document.body.classList.remove('is-cold-sync', 'is-manual-sync');
        }
      }
      return didFetchFresh;
    }

    function syncNow(manual) {
      if (!config.apiUrl || !config.secretKey) {
        updateSyncUI('offline', 'حالت آفلاین محلی');
        if (manual) openSettingsSheet('gen');
        return;
      }
      if (!navigator.onLine) {
        updateSyncUI('offline', 'آفلاین' + (offlineQueue.length ? '، ' + toFa(offlineQueue.length) + ' در صف' : ''));
        if (manual) showToast('اینترنت قطع است؛ اطلاعات محلی نمایش داده می‌شود');
        return;
      }
      syncPromise = syncPromise.then(async () => {
        const coldSync = !state.accounts.length && !state.clients.length && !state.transactions.length;
        if (coldSync) document.body.classList.add('is-cold-sync');
        else if (manual) document.body.classList.add('is-manual-sync');
        const alreadyFresh = await flushQueueLoop();
        if (alreadyFresh && !manual) {
          document.body.classList.remove('is-cold-sync', 'is-manual-sync');
          return;
        }
        isSyncing = true;
        updateSyncUI('syncing', 'در حال بروزرسانی...');
        try {
          const json = await callApi('getAppData', { nocache: !!manual });
          if (json.data) { serverSnapshot = normalizeState(json.data); __txDataReady = true; }
          rebuildState();
          if (json.data && json.data.cloudExtras) { applyCloudExtrasFromServer(json.data.cloudExtras); reconcileSubsWithTransactions(); }
          saveStorage();
          renderAll();
          updateSyncUI(deadLetterQueue.length ? 'error' : '', deadLetterQueue.length ? (toFa(deadLetterQueue.length) + ' خطا در صف') : 'متصل و همگام');
          if (manual) showToast('اطلاعات از گوگل شیت بروزرسانی شد');
        } catch (err) {
          updateSyncUI('offline', 'خطا در اتصال');
          if (manual) showToast(err.message || 'خطا در ارتباط با گوگل شیت');
        } finally {
          isSyncing = false;
          document.body.classList.remove('is-cold-sync', 'is-manual-sync');
        }
      }).catch(() => {});
    }

    // ==================== تم و دکمه چشم ====================
    function updatePrivacyBtn() {
      document.getElementById('privacyBtn').innerHTML = isPrivacyOn
        ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>'
        : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
    }
    function togglePrivacy() {
      isPrivacyOn = !isPrivacyOn;
      try { localStorage.setItem(PRIV_KEY, isPrivacyOn ? '1' : '0'); } catch (e) {}
      updatePrivacyBtn();
      renderHome();
      renderWallet(); renderDailyAllowanceCard(); if (activeWalletSubTab === 'plan') renderWalletPlanPane(); if (activeWalletSubTab === 'subs') renderWalletSubsPane();
    }
    function getCurrentTheme() {
      if (document.body.classList.contains('light')) return 'light';
      if (document.body.classList.contains('amoled')) return 'amoled';
      return 'dark';
    }
    function applyTheme(mode, notify) {
      const m = (mode === 'light' || mode === 'amoled') ? mode : 'dark';
      document.body.classList.remove('light', 'amoled');
      if (m !== 'dark') document.body.classList.add(m);
      try { localStorage.setItem('cutkif_theme', m); } catch (e) {}
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', m === 'amoled' ? '#000000' : (m === 'light' ? '#F1F5F9' : '#0B1120'));
      document.documentElement.setAttribute('data-theme', m);
      if (notify) {
        const labels = { dark: 'تم تیره فعال شد', amoled: 'تم مشکی خالص AMOLED فعال شد', light: 'حالت روشن فعال شد' };
        showToast(labels[m]);
      }
    }
    function updateThemeBtn() {
      const mode = getCurrentTheme();
      const dBtn = document.getElementById('segThemeDark');
      const aBtn = document.getElementById('segThemeAmoled');
      const lBtn = document.getElementById('segThemeLight');
      if (dBtn) dBtn.classList.toggle('active', mode === 'dark');
      if (aBtn) aBtn.classList.toggle('active', mode === 'amoled');
      if (lBtn) lBtn.classList.toggle('active', mode === 'light');
    }
    function toggleTheme() {
      const cur = getCurrentTheme();
      const next = cur === 'dark' ? 'amoled' : (cur === 'amoled' ? 'light' : 'dark');
      applyTheme(next, true);
    }

    // ==================== ناوبری و تنظیمات ====================
    let activeView = 'home';
    const dirtyViews = { home: true, clients: true, tasks: true, wallet: true };
    function renderViewIfDirty(v) {
      if (!dirtyViews[v]) return;
      dirtyViews[v] = false;
      if (v === 'home') renderHome();
      else if (v === 'clients') renderClients();
      else if (v === 'tasks') { renderWorks(); renderReminders(); }
      else if (v === 'wallet') renderWallet();
    }
    function switchView(v) {
      activeView = v;
      document.querySelectorAll('.view').forEach(el => el.classList.remove('active'));
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      document.getElementById('view-' + v).classList.add('active');
      document.querySelector('.nav-btn[data-view="' + v + '"]').classList.add('active');
      renderViewIfDirty(v);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    function setClientSubTab(tab) { switchView(tab === 'works' ? 'tasks' : 'clients'); }
    const openSheetStack = [];
    let isHandlingPopState = false;
    let ignoreNextPop = false;
    let pendingBackTimer = null;

    function openSheet(id) {
      const el = document.getElementById(id);
      if (!el || el.classList.contains('open')) return;
      if (pendingBackTimer) { clearTimeout(pendingBackTimer); pendingBackTimer = null; }
      const wasEmpty = openSheetStack.length === 0;
      el.classList.add('open');
      openSheetStack.push(id);
      if (wasEmpty) {
        try {
          if (!(history.state && history.state.cutkifSheetOpen)) {
            history.pushState({ cutkifSheetOpen: true }, '');
          }
        } catch (e) {}
      }
    }
    function closeSheet(id, fromPop) {
      const el = document.getElementById(id);
      if (!el || !el.classList.contains('open')) return;
      el.classList.remove('open');
      const idx = openSheetStack.lastIndexOf(id);
      if (idx >= 0) openSheetStack.splice(idx, 1);
      if (!fromPop && !isHandlingPopState && openSheetStack.length === 0) {
        if (pendingBackTimer) clearTimeout(pendingBackTimer);
        pendingBackTimer = setTimeout(() => {
          pendingBackTimer = null;
          if (openSheetStack.length === 0 && history.state && history.state.cutkifSheetOpen) {
            ignoreNextPop = true;
            try { history.back(); } catch (e) { ignoreNextPop = false; }
          }
        }, 30);
      }
    }
    window.addEventListener('popstate', () => {
      if (ignoreNextPop) { ignoreNextPop = false; return; }
      if (openSheetStack.length) {
        isHandlingPopState = true;
        const topId = openSheetStack[openSheetStack.length - 1];
        closeSheet(topId, true);
        isHandlingPopState = false;
        if (openSheetStack.length > 0) {
          try { history.pushState({ cutkifSheetOpen: true }, ''); } catch (e) {}
        }
      }
    });
    function backdropClose(e, id) { if (e.target.id === id) closeSheet(id); }
    function openQuickMenu() { openSheet('quickSheet'); }

    function updatePinSettingsUI() {
      const hasPin = !!localStorage.getItem(PIN_HASH_KEY);
      const badge = document.getElementById('pinStatusBadge');
      if (badge) {
        badge.textContent = hasPin ? 'فعال' : 'غیرفعال';
        badge.className = 'pin-badge ' + (hasPin ? 'on' : 'off');
      }
      const setBtn = document.getElementById('btnPinSetOrChange');
      const remBtn = document.getElementById('btnPinRemove');
      if (setBtn) setBtn.textContent = hasPin ? 'تغییر رمز ۴ رقمی' : 'تنظیم رمز ۴ رقمی';
      if (remBtn) remBtn.style.display = hasPin ? 'block' : 'none';
      const ed = document.getElementById('pinEditorWrap');
      if (ed) ed.style.display = 'none';
      const oldInp = document.getElementById('cfgOldPin');
      const newInp = document.getElementById('cfgAppPin');
      if (oldInp) oldInp.value = '';
      if (newInp) newInp.value = '';
    }
    function togglePinEditor(force) {
      const ed = document.getElementById('pinEditorWrap');
      const open = typeof force === 'boolean' ? force : (ed.style.display === 'none');
      ed.style.display = open ? 'block' : 'none';
      const hasPin = !!localStorage.getItem(PIN_HASH_KEY);
      document.getElementById('pinOldWrap').style.display = hasPin ? 'block' : 'none';
      document.getElementById('cfgOldPin').value = '';
      document.getElementById('cfgAppPin').value = '';
      if (open) setTimeout(() => (hasPin ? document.getElementById('cfgOldPin') : document.getElementById('cfgAppPin')).focus(), 60);
    }
    async function saveNewAppPin() {
      const hasPin = !!localStorage.getItem(PIN_HASH_KEY);
      if (hasPin) {
        const oldVal = normFa(document.getElementById('cfgOldPin').value).replace(/[^\d]/g, '');
        if (oldVal.length !== 4) return showToast('رمز فعلی ۴ رقمی را وارد کن');
        const oldHash = await hashPin(oldVal);
        if (oldHash !== localStorage.getItem(PIN_HASH_KEY)) return showToast('رمز فعلی اشتباه است');
      }
      const pinVal = normFa(document.getElementById('cfgAppPin').value).replace(/[^\d]/g, '');
      if (pinVal.length !== 4) return showToast('رمز جدید باید دقیقاً ۴ رقم باشد');
      try { localStorage.setItem(PIN_HASH_KEY, await hashPin(pinVal)); } catch (e) {}
      updatePinSettingsUI();
      showToast(hasPin ? 'رمز ورود با موفقیت تغییر کرد' : 'قفل ۴ رقمی فعال شد');
    }
    async function removeAppPin() {
      const saved = localStorage.getItem(PIN_HASH_KEY);
      if (!saved) return;
      const cur = prompt('برای حذف قفل، رمز ۴ رقمی فعلی را وارد کن:');
      if (cur === null) return;
      const clean = normFa(cur).replace(/[^\d]/g, '');
      if (clean.length !== 4 || (await hashPin(clean)) !== saved) return showToast('رمز فعلی اشتباه است');
      try { localStorage.removeItem(PIN_HASH_KEY); } catch (e) {}
      updatePinSettingsUI();
      showToast('قفل ورود غیرفعال شد');
    }
    function openSettingsSheet(tab) {
      document.getElementById('cfgApiUrl').value = config.apiUrl || '';
      document.getElementById('cfgSecretKey').value = config.secretKey || '';
      updatePinSettingsUI();
      document.getElementById('queueStatusInfo').textContent = offlineQueue.length
        ? toFa(offlineQueue.length) + ' تغییر در صف همگام‌سازی منتظر ارسال است.'
        : 'همه تغییرات همگام هستند (صف آفلاین خالی است).';
      renderDeadLetterBox();
      populateGeneralSettingsUI();
      setSettingsTab(tab || 'gen');
      renderPresetsManage();
      renderFixedBillsManage();
      openSheet('settingsSheet');
    }

    function renderDeadLetterBox() {
      const box = document.getElementById('deadLetterBox');
      if (!deadLetterQueue.length) { box.style.display = 'none'; return; }
      box.style.display = 'block';
      box.innerHTML = '<div class="row-card" style="border-color:var(--danger);">' +
        '<div style="font-size:12px;font-weight:800;color:var(--danger);margin-bottom:6px;">صف خطا (' + toFa(deadLetterQueue.length) + ' مورد ناموفق)</div>' +
        deadLetterQueue.map(d => '<div class="row-sub">• ' + escapeHtml(d.action) + ': ' + escapeHtml(d.error) + '</div>').join('') +
        '<div class="btn-row" style="margin-top:8px;">' +
          '<button type="button" class="btn btn-soft btn-sm" onclick="retryDeadLetters()">تلاش مجدد</button>' +
          '<button type="button" class="btn btn-danger-soft btn-sm" onclick="clearDeadLetters()">پاک کردن</button>' +
        '</div></div>';
    }
    function retryDeadLetters() {
      offlineQueue = offlineQueue.concat(deadLetterQueue.map(d => ({ id: genId('op'), action: d.action, payload: d.payload, createdAt: Date.now() })));
      deadLetterQueue = [];
      rebuildState(); renderAll();
      saveStorage(); renderDeadLetterBox(); scheduleFlush();
    }
    function clearDeadLetters() { deadLetterQueue = []; saveStorage(); renderDeadLetterBox(); updateSyncUI('', 'آماده'); }

    function setSettingsTab(tab) {
      const tName = tab || 'gen';
      document.getElementById('segSetGen').classList.toggle('active', tName === 'gen');
      document.getElementById('segSetApi').classList.toggle('active', tName === 'api');
      document.getElementById('segSetPresets').classList.toggle('active', tName === 'presets');
      document.getElementById('settingsGenPane').style.display = tName === 'gen' ? 'block' : 'none';
      document.getElementById('settingsApiPane').style.display = tName === 'api' ? 'block' : 'none';
      document.getElementById('settingsPresetsPane').style.display = tName === 'presets' ? 'block' : 'none';
      document.getElementById('settingsBillsPane').style.display = tName === 'bills' ? 'block' : 'none';
    }

    async function saveApiConfig(e) {
      e.preventDefault();
      const wasEmpty = !config.apiUrl;
      const newUrl = document.getElementById('cfgApiUrl').value.trim();
      const newKey = document.getElementById('cfgSecretKey').value.trim();


      // محافظت از داده‌های محلی هنگام اولین اتصال به سرور
      if (wasEmpty && newUrl && (state.transactions.length > 0 || state.payments.length > 0 || state.workItems.length > 1)) {
        if (!confirm('داده‌های محلی فعلی ممکن است با اطلاعات داخل گوگل شیت جایگزین شوند. آیا مطمئنی که می‌خواهی همگام‌سازی از شیت انجام شود؟')) {
          return;
        }
      }

      config.apiUrl = newUrl;
      config.secretKey = newKey;


      saveStorage();
      closeSheet('settingsSheet');
      showToast('تنظیمات ذخیره شد');
      syncNow(true);
    }

    // ==================== Event Delegation (ضدباگ برای نام‌های شامل " یا ') ====================
    document.addEventListener('click', function(e) {
      const btn = e.target.closest('[data-act]');
      if (!btn) return;
      const act = btn.dataset.act;
      const id = btn.dataset.id || '';
      if (act === 'openClient') { if (Date.now() < (window._clientSuppressClickUntil || 0)) return; openClientDetail(id); }
      else if (act === 'editAcc') { e.stopPropagation(); openEditAccountById(id); }
      else if (act === 'cardExp') { e.stopPropagation(); quickCardExpenseById(id); }
      else if (act === 'cardTr') { e.stopPropagation(); quickCardTransferById(id); }
      else if (act === 'moveCardPrev') { e.stopPropagation(); moveCardOrder(id, -1); }
      else if (act === 'moveCardNext') { e.stopPropagation(); moveCardOrder(id, 1); }
      else if (act === 'deliverWork') { e.stopPropagation(); handleQuickDeliver(id); }
      else if (act === 'editWork') { e.stopPropagation(); openEditWork(id); }
      else if (act === 'delWork') { e.stopPropagation(); handleDeleteWork(id); }
      else if (act === 'editPay') { e.stopPropagation(); openEditPayment(id); }
      else if (act === 'delPay') { e.stopPropagation(); handleDeletePayment(id); }
      else if (act === 'editTx') { e.stopPropagation(); openEditTx(id); }
      else if (act === 'delTx') { e.stopPropagation(); handleDeleteTx(id); }
    });

    // ==================== سن‌بندی طلب (Receivables Aging) و مهلت تحویل ====================
    function computeClientAgingDays(client) {
      if (!client || client.balance <= 0) return 0;
      const billedWorks = state.workItems
        .filter(w => w.client === client.name && (w.status === 'تحویل شده' || w.status === 'انجام شده') && w.date)
        .sort((a, b) => jalaliToApproxDays(a.date) - jalaliToApproxDays(b.date));
      if (!billedWorks.length) return 0;
      // قدیمی‌ترین کار تحویلیِ هنوز تسویه‌نشده
      let paidLeft = client.paidTotal;
      let oldestUnpaidDate = billedWorks[billedWorks.length - 1].date;
      for (let i = 0; i < billedWorks.length; i++) {
        if (paidLeft >= billedWorks[i].amount) {
          paidLeft -= billedWorks[i].amount;
        } else {
          oldestUnpaidDate = billedWorks[i].date;
          break;
        }
      }
      const diff = jalaliToApproxDays(todayJalali()) - jalaliToApproxDays(oldestUnpaidDate);
      return Math.max(0, diff);
    }

    function agingBadgeHtml(days) {
      if (days <= 0) return '';
      if (days <= 7) return '<span class="badge badge-even">' + toFa(days) + ' روز</span>';
      if (days <= 30) return '<span class="badge badge-warn">' + toFa(days) + ' روز تاخیر</span>';
      return '<span class="badge badge-debt">+' + toFa(days) + ' روز معوق</span>';
    }

    function isWorkOverdue(w) {
      if (!w.dueDate || w.status === 'تحویل شده' || w.status === 'انجام شده' || w.status === 'لغو شده') return false;
      return jalaliToApproxDays(w.dueDate) < jalaliToApproxDays(todayJalali());
    }

    // ==================== پرونده کارفرما + پکیج ماهانه + تحویل یک‌جای ادیت‌ها ====================
    function openClientDetail(clientId) {
      activeClientId = clientId;
      setCdTab('works');
      toggleCdMoreMenu(false);
      renderClientDetail();
      openSheet('clientDetailSheet');
    }

    function setCdTab(tab) {
      document.getElementById('cdTabWorks').classList.toggle('active', tab === 'works');
      document.getElementById('cdTabPays').classList.toggle('active', tab === 'pays');
      document.getElementById('cdWorksList').style.display = tab === 'works' ? 'block' : 'none';
      document.getElementById('cdPaysList').style.display = tab === 'pays' ? 'block' : 'none';
    }

    function renderClientDetail() {
      const c = state.clients.find(x => x.id === activeClientId);
      if (!c) { closeSheet('clientDetailSheet'); return; }
      document.getElementById('cdTitle').textContent = c.name;
      const _noteEl = document.getElementById('cdQuickNote'); if (_noteEl) _noteEl.value = getClientNote(c.name);
      const col = c.balance > 0 ? 'var(--danger)' : (c.balance < 0 ? 'var(--success)' : 'var(--text)');
      const lbl = c.balance > 0 ? 'مانده قابل دریافت:' : (c.balance < 0 ? 'اعتبار بستانکار:' : 'وضعیت:');
      const prof = (state.clientProfiles || {})[c.name] || {};
      const curM = monthKeyFromDate(todayJalali());
      const monthVids = state.workItems.filter(w => w.client === c.name && w.type === 'ویدیو' && w.status !== 'لغو شده' && monthKeyFromDate(w.date) === curM).reduce((s, w) => s + (Number(w.qty) || 1), 0);
      const pkgBadge = prof.monthlyPackageQuota > 0
        ? '<div class="row-sub" style="margin-bottom:8px;color:' + (monthVids > prof.monthlyPackageQuota ? 'var(--warn)' : 'var(--primary)') + ';font-weight:700;">پکیج این ماه: ' + toFa(monthVids) + ' از ' + toFa(prof.monthlyPackageQuota) + ' ویدیو' + (monthVids > prof.monthlyPackageQuota ? ' (بیش از سقف پکیج!)' : '') + '</div>'
        : '';

      document.getElementById('cdSummary').innerHTML =
        pkgBadge +
        '<div class="balance-strip">' +
          '<span style="font-size:12.5px;color:var(--muted);font-weight:700;">' + lbl + '</span>' +
          '<strong style="font-size:17px;color:' + col + ';">' + (c.balance === 0 ? 'تسویه کامل' : fmt(c.balance) + ' تومان') + '</strong>' +
        '</div>' +
        '<div class="meta-grid">' +
          '<div>کل درآمد: <strong style="color:var(--success);">' + maskAmt(fmt(c.billedTotal || 0)) + '</strong></div>' +
          '<div>تحویلی: <strong>' + toFa(c.deliveredCount) + '</strong></div>' +
          '<div>باقی‌مانده: <strong>' + toFa(c.pendingCount) + '</strong></div>' +
          '<div>جمع کارکرد: <strong>' + fmt(c.billedTotal) + '</strong></div>' +
          '<div>جمع واریزی: <strong>' + fmt(c.paidTotal) + '</strong></div>' +
        '</div>';

      const ws = state.workItems.filter(w => w.client === c.name);
      const editingCount = ws.filter(w => w.status === 'در حال ادیت').length;
      const bulkBtn = document.getElementById('cdBulkDeliverBtn');
      bulkBtn.style.display = editingCount > 0 ? 'block' : 'none';
      bulkBtn.textContent = 'تحویل یک‌جای ' + toFa(editingCount) + ' ویدیوی در حال ادیت ✓';

      document.getElementById('cdWorksList').innerHTML = ws.length
        ? ws.map(renderWorkCardHtml).join('')
        : '<div class="empty-state">هنوز کاری برای این پیج ثبت نشده است.</div>';

      const ps = state.payments.filter(p => p.client === c.name);
      document.getElementById('cdPaysList').innerHTML = ps.length
        ? ps.map(p => (
            '<div class="row-card">' +
              '<div class="row-top">' +
                '<div>' +
                  '<p class="row-title">+' + fmt(p.amount) + ' تومان</p>' +
                  '<div class="row-sub">' + toFa(escapeHtml(p.date)) + (p.toAccount ? '، ' + escapeHtml(p.toAccount) : '') + '</div>' +
                  (p.notes ? '<div class="row-sub">' + escapeHtml(p.notes) + '</div>' : '') +
                '</div>' +
                '<div style="display:flex;gap:5px;">' +
                  '<button class="mini-btn" data-act="editPay" data-id="' + escapeHtml(p.id) + '">ویرایش</button>' +
                  '<button class="mini-btn del" data-act="delPay" data-id="' + escapeHtml(p.id) + '">حذف</button>' +
                '</div>' +
              '</div>' +
            '</div>'
          )).join('')
        : '<div class="empty-state">هنوز واریزی برای این پیج ثبت نشده است.</div>';
    }

    function openClientProfileModal() {
      const c = state.clients.find(x => x.id === activeClientId);
      if (!c) return;
      const prof = (state.clientProfiles || {})[c.name] || {};
      document.getElementById('cpTitle').textContent = 'تعرفه و پکیج «' + c.name + '»';
      setMoneyInput('cpVidRate', prof.defaultVideoRate || 0);
      setMoneyInput('cpHourRate', prof.defaultShootHourRate || 0);
      document.getElementById('cpVidCount').value = prof.defaultVideoCount || 4;
      document.getElementById('cpQuota').value = prof.monthlyPackageQuota || 0;
      document.getElementById('cpPrefix').value = prof.defaultVideoPrefix || 'ریلز';
      openSheet('clientProfileSheet');
    }

    function submitClientProfile(e) {
      e.preventDefault();
      const c = state.clients.find(x => x.id === activeClientId);
      if (!c) return;
      const payload = {
        clientName: c.name,
        defaultVideoRate: parseNum(document.getElementById('cpVidRate').value),
        defaultShootHourRate: parseNum(document.getElementById('cpHourRate').value),
        defaultVideoCount: parseNum(document.getElementById('cpVidCount').value) || 4,
        monthlyPackageQuota: parseNum(document.getElementById('cpQuota').value) || 0,
        defaultVideoPrefix: document.getElementById('cpPrefix').value.trim() || 'ریلز'
      };
      closeSheet('clientProfileSheet');
      enqueueOp('saveClientProfile', payload, 'تعرفه اختصاصی کارفرما ذخیره شد');
    }

    function bulkDeliverCurrentClient() {
      const c = state.clients.find(x => x.id === activeClientId);
      if (!c) return;
      const ids = state.workItems.filter(w => w.client === c.name && w.status === 'در حال ادیت').map(w => w.id);
      if (!ids.length) return;
      enqueueOp('bulkDeliverClientEditing', { ids: ids }, toFa(ids.length) + ' ویدیو به وضعیت تحویل‌شده تغییر کرد');
    }

    function promptRenameCurrentClient() {
      const c = state.clients.find(x => x.id === activeClientId);
      if (!c) return;
      const nn = prompt('نام جدید کارفرما را وارد کن:', c.name);
      if (!nn || !normFa(nn) || normFa(nn) === c.name) return;
      const newName = normFa(nn);
      if (state.clients.some(x => x.id !== c.id && x.name === newName)) return showToast('کارفرمایی با این نام از قبل وجود دارد');
      const oldName = c.name;
      enqueueOp('renameClient', { id: c.id, newName: newName }, 'نام کارفرما بروزرسانی شد');
      const cNotes = getClientNotesMap();
      if (Object.prototype.hasOwnProperty.call(cNotes, oldName)) { cNotes[newName] = cNotes[oldName]; delete cNotes[oldName]; try { localStorage.setItem(CNOTES_KEY, JSON.stringify(cNotes)); } catch (e) {} queueCloudExtrasSync('clientNotes', cNotes); }
    }

    function handleDeleteCurrentClient() {
      const c = state.clients.find(x => x.id === activeClientId);
      if (!c) return;
      const nW = state.workItems.filter(w => w.client === c.name).length;
      const nP = state.payments.filter(x => x.client === c.name).length;
      const nT = state.transactions.filter(t => t.client === c.name).length;
      const hasData = nW + nP + nT > 0;
      const msg = 'کارفرمای «' + c.name + '» حذف شود؟' + (hasData
        ? ('\n\nهمراه آن پاک می‌شود: ' + toFa(nW) + ' کار، ' + toFa(nP) + ' دریافتی و ' + toFa(nT) + ' تراکنش مرتبط (موجودی کارت‌ها هم اصلاح می‌شود).\nاین کار برگشت‌پذیر نیست.')
        : '');
      if (!confirm(msg)) return;
      closeSheet('clientDetailSheet');
      // حذف سوابق با همان عملیات‌های استاندارد تا سرور هم دقیقاً همین را اعمال کند (بدون داده یتیم)
      const wIds = state.workItems.filter(w => w.client === c.name).map(w => w.id);
      const pIds = state.payments.filter(x => x.client === c.name).map(x => x.id);
      const gone = new Set();
      state.transactions.forEach(t => { if (t.refId && (wIds.includes(t.refId) || pIds.includes(t.refId))) gone.add(t.id); });
      const tIds = state.transactions.filter(t => t.client === c.name && !gone.has(t.id)).map(t => t.id);
      wIds.forEach(id => enqueueOp('deleteWorkItem', { id: id }, ''));
      clearReminderWorkLinks(wIds);
      pIds.forEach(id => enqueueOp('deletePayment', { id: id }, ''));
      tIds.forEach(id => enqueueOp('deleteTransaction', { id: id }, ''));
      if (typeof cleanupClientV55Data === 'function') cleanupClientV55Data(c.id, wIds, pIds);
      enqueueOp('deleteClient', { id: c.id }, hasData ? 'کارفرما و همه سوابقش حذف شد' : 'کارفرما حذف شد');
    }

    // ==================== بوم فاکتور گرافیکی (بدون همپوشانی + فونت بارگذاری‌شده + مانده قبل) ====================
    function generateAutoInvoiceNumber() {
      const ym = monthKeyFromDate(todayJalali()).replace('/', '') || '140509';
      let seq = 1;
      try { seq = (Number(localStorage.getItem('cutkif_inv_seq_' + ym)) || 0) + 1; } catch (e) {}
      return 'HMT-' + ym + '-' + String(seq).padStart(2, '0');
    }

    function openInvoiceModal(clientId) {
      activeInvoiceClientId = clientId;
      const c = state.clients.find(x => x.id === clientId);
      if (!c) return;
      document.getElementById('invNumber').value = generateAutoInvoiceNumber();

      const mSet = new Set();
      const curM = monthKeyFromDate(todayJalali());
      if (curM) mSet.add(curM);
      state.workItems.filter(w => w.client === c.name).forEach(w => { const mk = monthKeyFromDate(w.date); if (mk) mSet.add(mk); });
      state.payments.filter(p => p.client === c.name).forEach(p => { const mk = monthKeyFromDate(p.date); if (mk) mSet.add(mk); });
      const months = Array.from(mSet).sort().reverse();
      document.getElementById('invPeriod').innerHTML =
        '<option value="">کل حساب (از ابتدا)</option>' +
        months.map(m => '<option value="' + m + '">فقط ' + formatMonthLabel(m) + '</option>').join('');

      const cardsWithNum = state.accounts.filter(a => !a.archived && a.type !== 'باکس بلو' && a.cardNumber);
      document.getElementById('invSavedCardSelect').innerHTML = cardsWithNum.length
        ? cardsWithNum.map(a => '<option value="' + escapeHtml(a.cardNumber + ' (' + a.name + ')') + '">' + escapeHtml(a.name + ' — ' + a.cardNumber) + '</option>').join('')
        : '<option value="">هنوز شماره کارتی ثبت نکردی (از ویرایش کارت وارد کن)</option>';

      try { document.getElementById('invCardManual').value = localStorage.getItem(INV_CARD_KEY) || ''; } catch (e) {}
      setInvCardMode(cardsWithNum.length ? 'saved' : 'none');
      openSheet('invoiceSheet');
    }

    function setInvCardMode(mode) {
      document.getElementById('invCardMode').value = mode;
      document.querySelectorAll('#invCardModePills .pill').forEach(p => p.classList.toggle('active', p.dataset.val === mode));
      document.getElementById('invSavedCardSelect').style.display = mode === 'saved' ? 'block' : 'none';
      document.getElementById('invCardManual').style.display = mode === 'manual' ? 'block' : 'none';
      renderInvoiceCanvas();
    }

    function saveInvoiceCardNote() {
      try { localStorage.setItem(INV_CARD_KEY, document.getElementById('invCardManual').value); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      renderInvoiceCanvas();
    }

    function truncateToWidth(ctx, text, maxW) {
      if (ctx.measureText(text).width <= maxW) return text;
      let t = text;
      while (t.length > 3 && ctx.measureText(t + '…').width > maxW) t = t.slice(0, -1);
      return t + '…';
    }

    function formatCardNoteLtr(raw) {
      const s = String(raw || '').trim();
      const en = toEn(s);
      return en.replace(/(\d{4})[-\s]?(\d{4})[-\s]?(\d{4})[-\s]?(\d{4})/g, function(_, g1, g2, g3, g4) {
        return '\u2066' + toFa(g1) + '\u200E-\u200E' + toFa(g2) + '\u200E-\u200E' + toFa(g3) + '\u200E-\u200E' + toFa(g4) + '\u2069';
      }).replace(/[0-9]/g, d => toFa(d));
    }
    async function renderInvoiceCanvas() {
      const c = state.clients.find(x => x.id === activeInvoiceClientId);
      if (!c) return;

      // انتظار برای بارگذاری کامل وزن‌های فونت وزیرمتن پیش از رسم روی Canvas
      if (document.fonts && document.fonts.load) {
        try {
          await Promise.all([400, 500, 600, 700, 800].map(w => document.fonts.load(w + ' 24px Vazirmatn', 'آب۱۲۳')));
        } catch (e) {}
      }

      const period = document.getElementById('invPeriod').value;
      const invNum = document.getElementById('invNumber').value.trim() || 'HMT-140509-01';
      const showWorks = document.getElementById('invShowWorks').checked;
      const showPays = document.getElementById('invShowPays').checked;
      const showPend = document.getElementById('invShowPending').checked;
      const cardMode = document.getElementById('invCardMode').value;
      let cardNote = '';
      if (cardMode === 'saved') {
        const sv = document.getElementById('invSavedCardSelect').value;
        if (sv && !sv.includes('هنوز شماره کارتی')) cardNote = sv;
      } else if (cardMode === 'manual') {
        cardNote = document.getElementById('invCardManual').value.trim();
      }

      const allWorks = state.workItems.filter(w => w.client === c.name).slice().reverse();
      const allPays = state.payments.filter(p => p.client === c.name).slice().reverse();

      let ws = allWorks, ps = allPays, priorBalance = 0;
      if (period) {
        ws = allWorks.filter(w => monthKeyFromDate(w.date) === period);
        ps = allPays.filter(p => monthKeyFromDate(p.date) === period);
        const priorBilled = allWorks.filter(w => { const mk = monthKeyFromDate(w.date); return mk && mk < period && (w.status === 'تحویل شده' || w.status === 'انجام شده'); }).reduce((s, w) => s + w.amount, 0);
        const priorPaid = allPays.filter(p => { const mk = monthKeyFromDate(p.date); return mk && mk < period; }).reduce((s, p) => s + p.amount, 0);
        priorBalance = priorBilled - priorPaid;
      }

      const billed = ws.filter(w => w.status === 'تحویل شده' || w.status === 'انجام شده');
      const pend = ws.filter(w => w.status === 'ضبط شده' || w.status === 'در حال ادیت');
      const periodBilledTotal = billed.reduce((s, w) => s + w.amount, 0);
      const periodPaidTotal = ps.reduce((s, p) => s + p.amount, 0);
      const finalTotalBalance = priorBalance + periodBilledTotal - periodPaidTotal;
      const deliveredVidCount = billed.filter(w => w.type === 'ویدیو').reduce((s, w) => s + (Number(w.qty) || 1), 0);
      const periodLabel = period ? formatMonthLabel(period) : 'کل حساب';

      const W = 1080;
      let H = period ? 535 : 495;
      if (showWorks) H += 80 + Math.max(billed.length, 1) * 66;
      if (showPays) H += 80 + Math.max(ps.length, 1) * 62;
      if (showPend && pend.length) H += 80 + pend.length * 56;
      if (cardNote) H += 96;
      H = Math.max(H, 720);

      const canvas = document.getElementById('invoiceCanvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      ctx.direction = 'rtl';

      ctx.fillStyle = '#0B1120';
      ctx.fillRect(0, 0, W, H);

      const grad = ctx.createLinearGradient(0, 0, W, 220);
      grad.addColorStop(0, '#1E3A8A');
      grad.addColorStop(1, '#2563EB');
      ctx.fillStyle = grad;
      roundRect(ctx, 44, 44, W - 88, 210, 28);
      ctx.fill();

      // سمت راست هدر (RTL)
      ctx.direction = 'rtl';
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'right';
      ctx.font = '800 38px Vazirmatn, Tahoma, sans-serif';
      ctx.fillText(truncateToWidth(ctx, 'صورت‌حساب ' + c.name, 620), W - 84, 114);

      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.font = '500 23px Vazirmatn, Tahoma, sans-serif';
      ctx.fillText('دوره: ' + periodLabel + '   |   تاریخ صدور: ' + toFa(todayJalali()), W - 84, 160);
      ctx.fillStyle = 'rgba(255,255,255,0.78)';
      ctx.font = '500 21px Vazirmatn, Tahoma, sans-serif';
      ctx.fillText('ویدیوهای تحویلی این دوره: ' + toFa(deliveredVidCount) + ' عدد', W - 84, 200);

      // سمت چپ هدر (LTR برای جلوگیری از وارونگی کد فاکتور)
      ctx.direction = 'ltr';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 30px Vazirmatn, Tahoma, sans-serif';
      ctx.fillText(getInvoiceBrandName(), 84, 114);
      ctx.fillStyle = 'rgba(255,255,255,0.82)';
      ctx.font = '600 20px Vazirmatn, Tahoma, sans-serif';
      ctx.fillText(invNum, 84, 154);

      ctx.direction = 'rtl';
      let y = 290;

      if (showWorks) {
        y = drawInvSectionTitle(ctx, 'کارهای انجام‌شده و تحویل‌شده', W, y);
        if (!billed.length) y = drawInvRow(ctx, 'موردی در این بازه ثبت نشده', '', '', W, y, true);
        else billed.forEach((w, idx) => { y = drawInvRow(ctx, toFa(idx + 1) + '. ' + w.title, w.type + '، ' + toFa(w.date), fmt(w.amount) + ' تومان', W, y, false); });
        y += 18;
      }

      if (showPays) {
        y = drawInvSectionTitle(ctx, 'واریزی‌های ثبت‌شده', W, y);
        if (!ps.length) y = drawInvRow(ctx, 'واریزی در این بازه ثبت نشده', '', '', W, y, true);
        else ps.forEach((p, idx) => { y = drawInvRow(ctx, toFa(idx + 1) + '. ' + (p.notes || 'واریزی'), toFa(p.date), '+' + fmt(p.amount) + ' تومان', W, y, false, '#34D399'); });
        y += 18;
      }

      if (showPend && pend.length) {
        y = drawInvSectionTitle(ctx, 'ویدیوهای در دست انجام (فعلاً خارج از جمع)', W, y);
        pend.forEach((w, idx) => { y = drawInvRow(ctx, toFa(idx + 1) + '. ' + w.title, w.status, '—', W, y, false, '#FBBF24'); });
        y += 18;
      }

      // باکس جمع‌بندی نهایی با نمایش «مانده از دوره‌های قبل» در فاکتور ماهانه
      const boxH = period ? 194 : 154;
      ctx.fillStyle = '#111827';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 3;
      roundRect(ctx, 44, y, W - 88, boxH, 24);
      ctx.fill();
      ctx.stroke();

      ctx.direction = 'rtl';
      ctx.textAlign = 'right';
      ctx.fillStyle = '#94A3B8';
      ctx.font = '600 23px Vazirmatn, Tahoma, sans-serif';
      let lineY = y + 52;
      if (period) {
        const priorTxt = priorBalance === 0 ? '۰ تومان' : (fmtSigned(priorBalance) + ' تومان');
        ctx.fillText('مانده از دوره‌های قبل: ' + priorTxt, W - 82, lineY);
        lineY += 42;
      }
      ctx.fillText('جمع کارکرد دوره: ' + fmt(periodBilledTotal) + ' تومان', W - 82, lineY);
      ctx.fillText('جمع واریزی دوره: ' + fmt(periodPaidTotal) + ' تومان', W - 82, lineY + 42);

      const finalLbl = finalTotalBalance > 0 ? 'مانده کل قابل پرداخت' : (finalTotalBalance < 0 ? 'اعتبار بستانکار شما' : 'وضعیت کل حساب');
      const finalVal = finalTotalBalance === 0 ? 'تسویه کامل' : (fmt(finalTotalBalance) + ' تومان');
      const finalCol = finalTotalBalance > 0 ? '#F87171' : '#34D399';

      ctx.textAlign = 'left';
      ctx.fillStyle = '#94A3B8';
      ctx.font = '600 22px Vazirmatn, Tahoma, sans-serif';
      ctx.fillText(finalLbl, 82, y + 60);
      ctx.fillStyle = finalCol;
      ctx.font = '800 34px Vazirmatn, Tahoma, sans-serif';
      ctx.fillText(finalVal, 82, y + 114);

      y += boxH + 26;

      if (cardNote) {
        ctx.fillStyle = '#1E293B';
        roundRect(ctx, 44, y, W - 88, 68, 16);
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.fillStyle = '#E2E8F0';
        ctx.font = '600 22px Vazirmatn, Tahoma, sans-serif';
        const safeCardNote = formatCardNoteLtr(cardNote);
        ctx.fillText(truncateToWidth(ctx, 'جهت واریز: ' + safeCardNote, W - 130), W / 2, y + 43);
      }

      document.getElementById('invoicePreviewImg').src = canvas.toDataURL('image/png');
    }

    function drawInvSectionTitle(ctx, title, W, y) {
      ctx.direction = 'rtl';
      ctx.textAlign = 'right';
      ctx.fillStyle = '#3B82F6';
      ctx.font = '800 24px Vazirmatn, Tahoma, sans-serif';
      ctx.fillText(title, W - 54, y + 26);
      return y + 54;
    }

    /**
     * رسم سطر فاکتور با اندازه‌گیری دقیق عرض مبلغ برای جلوگیری ۱۰۰٪ از همپوشانی متن
     */
    function drawInvRow(ctx, title, sub, amountStr, W, y, muted, amtColor) {
      ctx.fillStyle = '#111827';
      roundRect(ctx, 44, y, W - 88, 56, 14);
      ctx.fill();

      let amtWidth = 0;
      if (amountStr) {
        ctx.direction = 'rtl';
        ctx.textAlign = 'left';
        ctx.fillStyle = amtColor || '#F1F5F9';
        ctx.font = '700 22px Vazirmatn, Tahoma, sans-serif';
        amtWidth = ctx.measureText(amountStr).width + 32;
        ctx.fillText(amountStr, 70, y + 36);
      }

      const maxTitleW = (W - 140) - amtWidth;
      ctx.direction = 'rtl';
      ctx.textAlign = 'right';
      ctx.fillStyle = muted ? '#64748B' : '#F1F5F9';
      ctx.font = '600 21px Vazirmatn, Tahoma, sans-serif';
      const fullText = title + (sub ? '  (' + sub + ')' : '');
      ctx.fillText(truncateToWidth(ctx, fullText, maxTitleW), W - 70, y + 36);
      return y + 64;
    }

    function roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function bumpInvoiceSeq() {
      const ym = monthKeyFromDate(todayJalali()).replace('/', '') || '140509';
      try { localStorage.setItem('cutkif_inv_seq_' + ym, String((Number(localStorage.getItem('cutkif_inv_seq_' + ym)) || 0) + 1)); } catch (e) {}
    }

    function shareOrDownloadInvoice(preferShare) {
      const canvas = document.getElementById('invoiceCanvas');
      const invNum = (document.getElementById('invNumber').value || 'HMT-01').replace(/[^a-zA-Z0-9\-]/g, '');
      const fileName = 'Jib-' + invNum + '.png';
      bumpInvoiceSeq();

      canvas.toBlob(async blob => {
        if (!blob) return;
        const file = new File([blob], fileName, { type: 'image/png' });
        if (preferShare && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({ files: [file], title: 'صورت‌حساب ' + getInvoiceBrandName() });
            showToast('فاکتور به اشتراک گذاشته شد');
            return;
          } catch (e) { if (e.name === 'AbortError') return; }
        }
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = fileName; a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        showToast('عکس فاکتور دانلود شد');
      }, 'image/png');
    }

    // ==================== تحویل یک‌لمسی + پیام یادآوری پرداخت ====================
    function handleQuickDeliver(workId) {
      const item = state.workItems.find(i => i.id === workId);
      if (!item) return;
      // اگر قیمت از قبل مشخص (> 0) است، تحویل مستقیم بدون مودال اضافه!
      if (item.amount > 0) {
        enqueueOp('updateWorkStatus', { id: item.id, newStatus: 'تحویل شده', finalAmount: item.amount }, 'ویدیو تحویل شد (' + fmt(item.amount) + ' تومان)');
        return;
      }
      document.getElementById('delWorkId').value = item.id;
      document.getElementById('delItemLabel').textContent = item.client + '، ' + item.title;
      setMoneyInput('delAmount', item.amount);
      document.getElementById('delPresetsBar').innerHTML = (state.presets || []).map(p =>
        '<button type="button" class="preset-pill" onclick="setMoneyInput(\'delAmount\',' + p.amount + ')">' +
          escapeHtml(p.label) + ' (' + fmt(p.amount) + ')' +
        '</button>'
      ).join('');
      openSheet('deliverSheet');
    }

    function confirmDeliver(e) {
      e.preventDefault();
      const id = document.getElementById('delWorkId').value;
      const finalAmount = parseNum(document.getElementById('delAmount').value);
      if (finalAmount <= 0 && !confirm('مبلغ وارد شده صفر است؛ آیا این ویدیو به‌صورت رایگان تحویل شود؟')) return;
      closeSheet('deliverSheet');
      enqueueOp('updateWorkStatus', { id: id, newStatus: 'تحویل شده', finalAmount: finalAmount }, 'ویدیو تحویل شد');
    }


    function copyText(text, toastMsg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(toastMsg));
      } else {
        prompt('متن زیر را کپی کنید:', text);
      }
    }

    
    // ==================== میان‌برهای فرم و پر کردن خودکار نرخ کارفرما ====================
    function applyClientDefaultsToBatch() {
      const name = document.getElementById('bClient').value;
      const prof = (state.clientProfiles || {})[name];
      if (!prof) return;
      if (prof.defaultVideoRate > 0) setMoneyInput('bVidPrice', prof.defaultVideoRate);
      if (prof.defaultVideoCount > 0) document.getElementById('bVidCount').value = prof.defaultVideoCount;
      if (prof.defaultVideoPrefix) document.getElementById('bVidPrefix').value = prof.defaultVideoPrefix;
      autoCalcShootFee();
    }

    function autoCalcShootFee() {
      const name = document.getElementById('bClient').value;
      const prof = (state.clientProfiles || {})[name];
      const hrs = parseNum(document.getElementById('bHours').value);
      if (prof && prof.defaultShootHourRate > 0 && hrs > 0) {
        setMoneyInput('bShootFee', Math.round(hrs * prof.defaultShootHourRate));
      }
    }

    function getNextVideoSeqForClient(clientName, prefix) {
      let maxN = 0;
      const re = /(\d+)\s*$/;
      state.workItems.filter(w => w.client === clientName && w.type === 'ویدیو').forEach(w => {
        const clean = normFa(w.title);
        if (!prefix || clean.includes(normFa(prefix))) {
          const m = clean.match(re);
          if (m) maxN = Math.max(maxN, parseInt(m[1], 10));
        }
      });
      return maxN + 1;
    }

    function updateSettleBtn() {
      const name = document.getElementById('pClient').value;
      const c = state.clients.find(x => x.name === name);
      const btn = document.getElementById('fullSettleBtn');
      if (c && c.balance > 0 && !document.getElementById('pEditId').value) {
        btn.textContent = 'تسویه کامل (' + fmt(c.balance) + ')';
        btn.dataset.val = String(c.balance);
        btn.style.display = 'inline-block';
      } else btn.style.display = 'none';
    }
    function fillFullSettlement() { const v = Number(document.getElementById('fullSettleBtn').dataset.val) || 0; if (v > 0) setMoneyInput('pAmount', v); }

    function quickCardExpenseById(id) { const a = state.accounts.find(x => x.id === id); if (!a) return; openActionForm('tx'); setTxType('هزینه'); document.getElementById('txAccount').value = a.name; }
    function quickCardTransferById(id) { const a = state.accounts.find(x => x.id === id); if (!a) return; openActionForm('transfer'); document.getElementById('trFrom').value = a.name; }
    function quickWorkFor(clientId) {
      const c = state.clients.find(x => x.id === clientId);
      closeSheet('clientDetailSheet');
      openActionForm('work');
      if (c) {
        document.getElementById('wClient').value = c.name;
        const prof = (state.clientProfiles || {})[c.name] || {};
        if (prof.defaultVideoRate > 0 && !parseNum(document.getElementById('wAmount').value)) {
          setMoneyInput('wAmount', prof.defaultVideoRate);
        }
      }
    }
    function toggleCdMoreMenu(force) {
      const m = document.getElementById('cdMoreMenu');
      const btn = document.getElementById('cdMoreBtn');
      if (!m) return;
      const show = typeof force === 'boolean' ? force : !m.classList.contains('open');
      m.classList.toggle('open', show);
      if (btn) btn.textContent = show ? 'بستن منو ▴' : 'بیشتر ▾';
    }

    // ==================== تقویم کوچک ایرانی (Jalali Date Picker) ====================
    const JALALI_MONTHS = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
    let dpTargetId = null, dpYear = 1405, dpMonth = 1;

    function isJalaliLeap(jy) {
      const a = jalaliToGregorian(jy, 12, 30);
      const b = jalaliToGregorian(jy + 1, 1, 1);
      return !(a[0] === b[0] && a[1] === b[1] && a[2] === b[2]);
    }
    function jalaliMonthDays(jy, jm) {
      if (jm <= 6) return 31;
      if (jm <= 11) return 30;
      return isJalaliLeap(jy) ? 30 : 29;
    }
    function jalaliToGregorian(jy, jm, jd) {
      let gy = jy <= 979 ? 621 : 1600;
      jy -= jy <= 979 ? 0 : 979;
      let days = (365 * jy) + Math.floor(jy / 33) * 8 + Math.floor(((jy % 33) + 3) / 4) + 78 + jd + (jm < 7 ? (jm - 1) * 31 : ((jm - 7) * 30) + 186);
      gy += 400 * Math.floor(days / 146097);
      days %= 146097;
      if (days > 36524) { gy += 100 * Math.floor(--days / 36524); days %= 36524; if (days >= 365) days++; }
      gy += 4 * Math.floor(days / 1461);
      days %= 1461;
      gy += Math.floor((days - 1) / 365);
      if (days > 365) days = (days - 1) % 365;
      let gd = days + 1;
      const sal_a = [0, 31, ((gy % 4 === 0 && gy % 100 !== 0) || (gy % 400 === 0)) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
      let gm = 0;
      for (gm = 1; gm <= 12; gm++) { if (gd <= sal_a[gm]) break; gd -= sal_a[gm]; }
      return [gy, gm, gd];
    }
    function parseJalaliParts(str) {
      const m = normFa(str || '').trim().match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/);
      if (!m) return null;
      return [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3], 10)];
    }
    function openDatePicker(inputId) {
      dpTargetId = inputId;
      const inp = document.getElementById(inputId);
      const parsed = parseJalaliParts(inp ? inp.value : '') || parseJalaliParts(todayJalali()) || [1405, 9, 1];
      dpYear = parsed[0];
      dpMonth = Math.min(12, Math.max(1, parsed[1]));
      renderDatePicker();
      openSheet('datePickerSheet');
    }
    function dpStepMonth(delta) {
      dpMonth += delta;
      if (dpMonth < 1) { dpMonth = 12; dpYear--; }
      else if (dpMonth > 12) { dpMonth = 1; dpYear++; }
      renderDatePicker();
    }
    function dpStepYear(delta) {
      dpYear += delta;
      renderDatePicker();
    }
    function dpSelectDay(day) {
      const formatted = dpYear + '/' + String(dpMonth).padStart(2, '0') + '/' + String(day).padStart(2, '0');
      const inp = document.getElementById(dpTargetId);
      if (inp) { inp.value = formatted; inp.dispatchEvent(new Event('input', { bubbles: true })); }
      closeSheet('datePickerSheet');
    }
    function dpPickToday() {
      const inp = document.getElementById(dpTargetId);
      if (inp) { inp.value = todayJalali(); inp.dispatchEvent(new Event('input', { bubbles: true })); }
      closeSheet('datePickerSheet');
    }
    function dpClearDate() {
      const inp = document.getElementById(dpTargetId);
      if (inp) { inp.value = ''; inp.dispatchEvent(new Event('input', { bubbles: true })); }
      closeSheet('datePickerSheet');
    }
    function renderDatePicker() {
      document.getElementById('dpMonthLabel').textContent = JALALI_MONTHS[dpMonth - 1];
      document.getElementById('dpYearLabel').textContent = toFa(dpYear);
      const daysCount = jalaliMonthDays(dpYear, dpMonth);
      const [gy, gm, gd] = jalaliToGregorian(dpYear, dpMonth, 1);
      const firstDow = new Date(gy, gm - 1, gd).getDay();
      const satOffset = (firstDow + 1) % 7;
      const todayParts = parseJalaliParts(todayJalali()) || [0, 0, 0];
      const selParts = parseJalaliParts((document.getElementById(dpTargetId) || {}).value || '') || [0, 0, 0];
      let cells = '';
      for (let i = 0; i < satOffset; i++) cells += '<span class="dp-day empty"></span>';
      for (let d = 1; d <= daysCount; d++) {
        const isToday = (dpYear === todayParts[0] && dpMonth === todayParts[1] && d === todayParts[2]);
        const isSel = (dpYear === selParts[0] && dpMonth === selParts[1] && d === selParts[2]);
        cells += '<button type="button" class="dp-day' + (isToday ? ' today' : '') + (isSel ? ' selected' : '') + '" onclick="dpSelectDay(' + d + ')">' + toFa(d) + '</button>';
      }
      document.getElementById('dpDaysGrid').innerHTML = cells;
    }

    function quickBatchFor(clientId) { const c = state.clients.find(x => x.id === clientId); closeSheet('clientDetailSheet'); openActionForm('batch'); if (c) { document.getElementById('bClient').value = c.name; applyClientDefaultsToBatch(); } }
    function quickPayFor(clientId) { const c = state.clients.find(x => x.id === clientId); closeSheet('clientDetailSheet'); openActionForm('payment'); if (c) { document.getElementById('pClient').value = c.name; updateSettleBtn(); } }

    function openActionForm(kind, preferBox) {
      closeSheet('quickSheet');
      populateDropdowns(true);
      const d = todayJalali();
      if (kind === 'batch') {
        document.getElementById('bDate').value = d;
        ['bHours', 'bShootFee', 'bGearDesc', 'bGearFee', 'bVidPrice', 'bDueDate', 'bNotes'].forEach(id => document.getElementById(id).value = '');
        document.getElementById('bGearPaidSelf').checked = false;
        document.getElementById('bGearCardWrap').style.display = 'none';
        document.getElementById('bVidCount').value = '4';
        document.getElementById('bVidPrefix').value = 'ریلز';
        renderPresetBars();
        applyClientDefaultsToBatch();
        restoreFormDraft('batch');
        updateBatchTotal();
        openSheet('batchSheet');
      } else if (kind === 'work') {
        document.getElementById('wEditId').value = '';
        document.getElementById('workSheetTitle').textContent = 'ثبت کار یا ویدیو';
        document.getElementById('wSubmitBtn').textContent = 'ثبت';
        document.getElementById('wPaidSelfWrap').style.display = 'block';
        document.getElementById('wCardWrap').style.display = 'none';
        document.getElementById('wPaidSelf').checked = false;
        document.getElementById('wDate').value = d;
        ['wTitle', 'wAmount', 'wDueDate', 'wNotes'].forEach(id => document.getElementById(id).value = '');
        document.getElementById('wQty').value = '1';
        setWorkType('ویدیو');
        renderPresetBars();
        if (!document.getElementById('wEditId').value) restoreFormDraft('work');
        openSheet('workSheet');
      } else if (kind === 'payment') {
        document.getElementById('pEditId').value = '';
        document.getElementById('paySheetTitle').textContent = 'ثبت دریافتی از کارفرما';
        setPaymentDepositMode('new');
        document.getElementById('pSubmitBtn').textContent = 'ثبت دریافتی';
        document.getElementById('pDate').value = d;
        document.getElementById('pAmount').value = '';
        document.getElementById('pNotes').value = '';
        updateSettleBtn();
        openSheet('paymentSheet');
      } else if (kind === 'salary') {
        const sc = getSalaryConfig();
        document.getElementById('txEditId').value = '';
        document.getElementById('txSheetTitle').textContent = 'ثبت حقوق ماهانه';
        document.getElementById('txSubmitBtn').textContent = 'ثبت';
        setTxType('درآمد', 'حقوق ماهانه');
        document.getElementById('txDate').value = d;
        setMoneyInput('txAmount', sc.amount || 0);
        if (!sc.amount) document.getElementById('txAmount').value = '';
        document.getElementById('txNotes').value = sc.note || 'حقوق ماهانه';
        const sel = document.getElementById('txAccount');
        if (sc.account && Array.from(sel.options).some(o => o.value === sc.account)) sel.value = sc.account;
        else {
          const mehr = state.accounts.find(a => !a.archived && a.name.includes('مهر'));
          if (mehr) sel.value = mehr.name;
        }
        renderFreqChips('txFreqChips', 'tx'); updateSalaryOvertimeHint(); openSheet('txSheet');
      } else if (kind === 'tx') {
        document.getElementById('txEditId').value = '';
        document.getElementById('txSheetTitle').textContent = 'ثبت خرج یا درآمد';
        document.getElementById('txSubmitBtn').textContent = 'ثبت';
        document.getElementById('txDate').value = d;
        document.getElementById('txAmount').value = '';
        document.getElementById('txNotes').value = '';
        setTxType('هزینه');
        renderFreqChips('txFreqChips', 'tx'); openSheet('txSheet');
      } else if (kind === 'transfer') {
        document.getElementById('trEditId').value = '';
        document.getElementById('trSheetTitle').textContent = 'انتقال بین کارت‌ها و باکس‌های بلو';
        document.getElementById('trSubmitBtn').textContent = 'ثبت انتقال (بدون ثبت خرج)';
        document.getElementById('trDate').value = d;
        document.getElementById('trAmount').value = '';
        document.getElementById('trNotes').value = '';
        if (preferBox) {
          const blu = state.accounts.find(a => !a.archived && a.name.includes('بلو') && a.type !== 'باکس بلو');
          const box = state.accounts.find(a => !a.archived && a.type === 'باکس بلو');
          if (blu) document.getElementById('trFrom').value = blu.name;
          if (box) document.getElementById('trTo').value = box.name;
        }
        openSheet('transferSheet');
      }
    }

    // ==================== رندر کل صفحه ====================
    function renderAll() {
      if (!anySheetOpen()) populateDropdowns(false);
      dirtyViews.home = true;
      dirtyViews.clients = true;
      dirtyViews.tasks = true;
      dirtyViews.wallet = true;
      renderViewIfDirty(activeView);
    }

    let _lastDropdownSig = '';
    function populateDropdowns(force) {
      if (!force && anySheetOpen()) return;
      const sig = state.clients.map(c => c.name).join('|') + '##' + getOrderedCards(state.accounts.filter(a => !a.archived)).map(a => a.name).join('|');
      if (!force && sig === _lastDropdownSig) return;
      _lastDropdownSig = sig;
      const activeAccs = state.accounts.filter(a => !a.archived);
      const cOpts = state.clients.length
        ? state.clients.map(c => '<option value="' + escapeHtml(c.name) + '">' + escapeHtml(c.name) + '</option>').join('')
        : '<option value="">ابتدا کارفرما بسازید</option>';

      ['wClient', 'pClient', 'bClient'].forEach(id => {
        const el = document.getElementById(id);
        const prev = el.value;
        el.innerHTML = cOpts;
        if (prev && state.clients.some(c => c.name === prev)) el.value = prev;
      });

      const fw = document.getElementById('filterWorkClient');
      const prevFw = fw.value;
      fw.innerHTML = '<option value="">همه کارفرماها</option>' + state.clients.map(c => '<option value="' + escapeHtml(c.name) + '">' + escapeHtml(c.name) + '</option>').join('');
      if (prevFw) fw.value = prevFw;

      const accOpts = activeAccs.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + (a.type === 'باکس بلو' ? ' (باکس)' : '') + '</option>').join('');
      ['wPaidCard', 'bGearCard', 'txAccount', 'trFrom', 'trTo', 'fbAccount'].forEach(id => {
        const el = document.getElementById(id);
        const prev = el.value;
        el.innerHTML = accOpts;
        if (prev && activeAccs.some(a => a.name === prev)) el.value = prev;
      });

      // رفع کامل باگ ریست شدن «فقط حساب کارفرما»
      const pAcc = document.getElementById('pToAccount');
      const hadSelection = pAcc.options.length > 0;
      const prevPAcc = pAcc.value;
      pAcc.innerHTML = accOpts + '<option value="">فقط حساب کارفرما (بدون ثبت در کارت)</option>';
      if (hadSelection && (prevPAcc === '' || activeAccs.some(a => a.name === prevPAcc))) {
        pAcc.value = prevPAcc;
      }

      const fTx = document.getElementById('filterTxAccount');
      const prevFTx = fTx.value;
      fTx.innerHTML = '<option value="">همه کارت‌ها و باکس‌ها</option>' + state.accounts.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + (a.archived ? ' (بایگانی)' : '') + '</option>').join('');
      if (prevFTx) fTx.value = prevFTx;

      const mSet = new Set();
      const curM = monthKeyFromDate(todayJalali());
      if (curM) mSet.add(curM);
      state.transactions.forEach(t => { const mk = monthKeyFromDate(t.date); if (mk) mSet.add(mk); });
      const months = Array.from(mSet).sort().reverse();
      const mSel = document.getElementById('filterTxMonth');
      const prevM = mSel.value;
      mSel.innerHTML = '<option value="">همه ماه‌ها</option>' + months.map(m => '<option value="' + m + '">' + formatMonthLabel(m) + '</option>').join('');
      if (prevM && months.includes(prevM)) mSel.value = prevM;
    }

    let _dotsRaf = 0;
    function updateCarouselDots() {
      if (_dotsRaf) return;
      _dotsRaf = requestAnimationFrame(() => {
        _dotsRaf = 0;
        const wrap = document.getElementById('bankCardsList');
        const dots = document.querySelectorAll('#bankCardsDots .cdot');
        if (!wrap || !dots.length) return;
        const idx = Math.min(dots.length - 1, Math.max(0, Math.round(Math.abs(wrap.scrollLeft) / 240)));
        dots.forEach((d, i) => d.classList.toggle('active', i === idx));
      });
    }

    // ==================== v51: مدل دقیق اشتراک شرکتی ====================
    // هر ماهِ یک اشتراک شرکتی دقیقاً یکی از این وضعیت‌هاست (در sub.history[ماه] با شناسه تراکنش‌ها):
    //  company    → شرکت مستقیم پرداخت کرد: هیچ تراکنشی نیست، اثر ۰
    //  awaiting   → من پرداخت کردم و شرکت باید برگرداند: پول از حساب کم شده ولی «طلب از شرکت» است، نه خرج من
    //  reimbursed → شرکت برگرداند: پرداخت و بازپرداخت هم را خنثی می‌کنند (نه خرج، نه درآمد) حتی اگر در روز/ماه دیگری باشند
    //  personal   → شرکت نمی‌پردازد (یا اشتراک شخصی است): فقط همین حالت خرج من حساب می‌شود
    function getSubHistory(sub) {
      const h = (sub && sub.history && typeof sub.history === 'object') ? Object.assign({}, sub.history) : {};
      // سازگاری با داده‌های قبلی که فقط ماه آخر را نگه می‌داشتند
      if (sub && sub.paidMonth && !h[sub.paidMonth]) {
        const reimbIds = (sub.reimbursedMonth === sub.paidMonth && Array.isArray(sub.reimbursedTxIds)) ? sub.reimbursedTxIds.slice() : [];
        const reimbAmt = (sub.reimbursedMonth === sub.paidMonth) ? (Number(sub.reimbursedAmount) || 0) : 0;
        let status = 'personal';
        if (sub.companyDirectPaidMonth === sub.paidMonth) status = 'company';
        else if (sub.companyCovered) status = reimbIds.length ? 'reimbursed' : 'awaiting';
        h[sub.paidMonth] = { status: status, paidTxId: sub.lastPaidTxId || '', paidAmount: Number(sub.lastPaidAmount) || 0, paidCard: sub.lastPaidCard || '', reimbTxIds: reimbIds, reimbAmount: reimbAmt };
      }
      return h;
    }
    let __coIdxCache = { key: '', idx: null };
    function getCompanyLinkIndex() {
      const raw = (function () { try { return localStorage.getItem(SUBS_KEY) || ''; } catch (e) { return ''; } })();
      const txs = (state && state.transactions) || [];
      const key = raw + '|' + txs.length + '|' + __txVer;
      if (__coIdxCache.key === key && __coIdxCache.idx) return __coIdxCache.idx;
      const idx = { exp: {}, reimb: {} };
      const byId = {};
      txs.forEach(t => { byId[t.id] = t; });
      getSubs().forEach(sub => {
        const h = getSubHistory(sub);
        Object.keys(h).forEach(ym => {
          const e = h[ym] || {};
          const reimbIds = (Array.isArray(e.reimbTxIds) ? e.reimbTxIds : []).filter(id => byId[id]);
          const reimbSum = reimbIds.reduce((a, id) => a + (Number(byId[id].amount) || 0), 0);
          reimbIds.forEach(id => { idx.reimb[id] = { subId: sub.id, title: sub.title, ym: ym, paidTxId: e.paidTxId || '' }; });
          if (e.paidTxId && byId[e.paidTxId]) {
            const paid = Number(byId[e.paidTxId].amount) || 0;
            let status = e.status || 'personal';
            if (status !== 'personal' && reimbSum > 0) status = 'reimbursed';
            // سهمی از پرداخت که «خرج من» نیست
            const covered = status === 'awaiting' ? paid : (status === 'reimbursed' ? Math.min(paid, reimbSum) : 0);
            idx.exp[e.paidTxId] = { subId: sub.id, title: sub.title, ym: ym, status: status, covered: covered, reimbSum: reimbSum, reimbTxIds: reimbIds };
          }
        });
      });
      __coIdxCache = { key: key, idx: idx };
      return idx;
    }

    function isReimbursementTx(t) {
      if (!t || t.type !== 'درآمد') return false;
      if (getCompanyLinkIndex().reimb[t.id]) return true;
      if (t.category === 'بازپرداخت هزینه') return true;
      const n = normFa((t.notes || '') + ' ' + (t.category || ''));
      return n.includes('بازپرداخت');
    }
    // پرداختی که (تمام یا بخشی از آن) خرج من نیست: منتظر بازپرداخت یا بازپرداخت‌شده
    function companyCoveredAmount(t) {
      if (!t || t.type !== 'هزینه') return 0;
      const e = getCompanyLinkIndex().exp[t.id];
      return e ? Math.min(Number(t.amount) || 0, e.covered) : 0;
    }
    function isCompanyReimbursedExpenseTx(t) {
      return companyCoveredAmount(t) >= (Number(t && t.amount) || 0) && (Number(t && t.amount) || 0) > 0;
    }
    function getCompanyLinkInfo(t) {
      if (!t) return null;
      const idx = getCompanyLinkIndex();
      return idx.exp[t.id] ? Object.assign({ role: 'paid' }, idx.exp[t.id]) : (idx.reimb[t.id] ? Object.assign({ role: 'reimb' }, idx.reimb[t.id]) : null);
    }
    // درآمد واقعی (بدون بازپرداخت و بدون برگشت قرض)
    // سهمِ مجموعه که مشتری مستقیم به کارت تو زده (مدل جلسه‌ای) — جزو درآمد نیست
    function incomeLiabilityOf(t) {
      if (!t || !t.refId) return 0;
      const v = Number(getSessionLiab()[t.refId]) || 0;
      return Math.max(0, Math.min(Number(t.amount) || 0, v));
    }
    function realIncomeOf(txs) {
      return (txs || []).filter(t => t.type === 'درآمد' && !isReimbursementTx(t) && t.category !== 'قرض و دنگ').reduce((a, t) => a + (Number(t.amount) || 0) - incomeLiabilityOf(t), 0);
    }
    // خرج خالص (اشتراک شرکتی و بازپرداخت‌ها کسر شده) — تنها فرمول مجاز برای «خرج»
    function netExpenseOf(txs, catFilter) {
      const r = computeNetExpensesByCat(txs || []);
      if (!catFilter) return r.total;
      return Object.keys(r.byCat).filter(catFilter).reduce((a, c) => a + r.byCat[c], 0);
    }
    // طلب از شرکت: اشتراک‌هایی که من پرداخت کردم و هنوز برنگشته
    function getCompanyReceivable() {
      const idx = getCompanyLinkIndex();
      let sum = 0;
      Object.keys(idx.exp).forEach(id => { const e = idx.exp[id]; if (e.status === 'awaiting') sum += e.covered; });
      return sum;
    }

    function renderTxCardHtml(t, withActions) {
      const coLink = getCompanyLinkInfo(t);
      const isReimb = isReimbursementTx(t) || !!(coLink && coLink.role === 'paid' && coLink.covered > 0);
      const isInc = t.type === 'درآمد' && !isReimb, isTr = t.type === 'انتقال';
      const zeroEff = !!(coLink && coLink.role !== 'reimb' && t.type === 'هزینه' && coLink.covered >= t.amount && t.amount > 0);
      const col = zeroEff ? 'var(--c-zero)' : ((isReimb || isTr) ? 'var(--c-co)' : (isInc ? 'var(--c-inc)' : 'var(--c-exp)'));
      const kind = isReimb ? 'reimb' : (isTr ? 'tr' : (isInc ? 'inc' : 'exp'));
      const sign = isReimb ? '↺ ' : (isInc ? '+' : (isTr ? '⇄ ' : '−'));
      const flow = isTr ? escapeHtml(t.fromAccount) + ' ← ' + escapeHtml(t.toAccount) : escapeHtml(isInc ? t.toAccount : t.fromAccount);
      const safeId = escapeHtml(t.id).replace(/'/g, "\\'");
      const coTag = !coLink ? '' : (coLink.role === 'reimb' ? 'بازپرداخت شرکت (درآمد نیست)'
        : (coLink.status === 'awaiting' ? 'طلب از شرکت (خرج تو نیست)' : (coLink.covered >= t.amount ? 'تسویه شرکتی (اثر ۰)' : (coLink.covered > 0 ? 'بخشی بازپرداخت شد' : ''))));
      const src = t.refId ? getTxSource(t) : null;
      const chips = [];
      if (/پیامک/.test(t.notes || '') || (src && src.kind === 'payment' && src.pay.method === 'پیامک بانک')) chips.push('<span class="tx-chip sms">پیامک</span>');
      if (coLink) chips.push('<span class="tx-chip co">شرکتی</span>');
      if (t.category === 'قسط و قبض') chips.push('<span class="tx-chip inst">قسط</span>');
      if (src) chips.push('<span class="tx-chip cli">' + (src.kind === 'work' ? 'کار' : 'کارفرما') + '</span>');
      const titleTxt = escapeHtml(t.category || t.type) + (t.client ? '، ' + escapeHtml(t.client) : '');
      const subParts = [];
      if (coTag) subParts.push(escapeHtml(coTag));
      if (flow) subParts.push(flow);
      if (t.notes) subParts.push(escapeHtml(t.notes));
      const row =
        '<div class="row-card tx-row-tap" onclick="openTxDetailSheet(\'' + safeId + '\')">' +
          '<div class="row-top" style="align-items:center;">' +
            '<div class="tx-row-wrap" style="min-width:0;flex:1;align-items:center;">' +
              catIconHtml(catKeyFor(t.category, kind)) +
              '<div style="min-width:0;flex:1;">' +
                '<p class="row-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + titleTxt + '</p>' +
                '<div class="row-sub" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' +
                  (chips.length ? '<span class="tx-chips">' + chips.join('') + '</span>' : '') + subParts.join('، ') +
                '</div>' +
              '</div>' +
            '</div>' +
            '<strong class="tx-amt' + (zeroEff ? ' zero' : '') + '" style="color:' + col + ';">' + sign + maskAmt(fmt(t.amount)) + '</strong>' +
          '</div>' +
        '</div>';
      if (!withActions) return row;
      const idAttr = escapeHtml(t.id);
      return '<div class="tx-swipe">' +
        '<div class="tx-swipe-act tx-swipe-edit"><button type="button" data-act="editTx" data-id="' + idAttr + '" aria-label="ویرایش تراکنش">' +
          '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>ویرایش</button></div>' +
        '<div class="tx-swipe-act tx-swipe-del"><button type="button" data-act="delTx" data-id="' + idAttr + '" aria-label="حذف تراکنش">' +
          '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>حذف</button></div>' +
        row +
      '</div>';
    }


    // ==================== بازپرداخت هزینه، دنگ سریع و مقایسه هوشمند ====================
    function openReimburseModal(kind, id) {
      const sel = document.getElementById('reimbCard');
      const accs = getOrderedCards(state.accounts.filter(a => !a.archived));
      if (sel) sel.innerHTML = accs.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + '</option>').join('');
      let defAmt = 0, defCard = accs[0] ? accs[0].name : '', defNote = 'بازپرداخت هزینه';
      const subIdInp = document.getElementById('reimbSubId');
      if (subIdInp) subIdInp.value = (kind === 'sub' ? id : '');
      if (kind === 'sub') {
        const s = getSubs().find(x => x.id === id);
        if (s) {
          // همان ماه بازی که applySubReimbursementRecord انتخاب می‌کند (اولویت ماه جاری)
          const curM = monthKeyFromDate(todayJalali());
          const h = getSubHistory(s);
          const open = Object.keys(h).sort().reverse().filter(ym => h[ym].paidTxId && h[ym].status !== 'company' && (Number(h[ym].reimbAmount) || 0) < (Number(h[ym].paidAmount) || 0));
          const ym = open.includes(curM) ? curM : (open[0] || curM);
          const e = h[ym] || {};
          const paidAmt = Number(e.paidAmount) || subAmountToToman(s);
          const alreadyReimb = Number(e.reimbAmount) || 0;
          defAmt = Math.max(0, paidAmt - alreadyReimb) || paidAmt;
          defCard = e.paidCard || s.card || defCard;
          defNote = 'بازپرداخت اشتراک ' + s.title;
        }
      } else if (kind === 'tx') {
        const t = state.transactions.find(x => x.id === id);
        if (t) {
          defAmt = Number(t.amount) || 0;
          defCard = t.fromAccount || defCard;
          defNote = 'بازپرداخت ' + (t.notes || t.category || 'هزینه');
        }
      }
      if (defCard && sel) sel.value = defCard;
      setMoneyInput('reimbAmount', defAmt);
      document.getElementById('reimbDate').value = todayJalali();
      document.getElementById('reimbNote').value = defNote;
      openSheet('reimburseSheet');
    }

    function submitReimburse(e) {
      e.preventDefault();
      const card = document.getElementById('reimbCard').value;
      const amt = parseNum(document.getElementById('reimbAmount').value);
      const date = normalizeDateStr(document.getElementById('reimbDate').value) || todayJalali();
      const note = document.getElementById('reimbNote').value.trim() || 'بازپرداخت هزینه';
      const subId = (document.getElementById('reimbSubId') || {}).value || '';
      if (!card || amt <= 0) return showToast('کارت و مبلغ معتبر وارد کن');
      const txId = genId('tx');
      closeSheet('reimburseSheet');
      enqueueOp('addTransaction', {
        id: txId, date: date, type: 'درآمد', category: 'بازپرداخت هزینه',
        fromAccount: '', toAccount: card, client: '', amount: amt, notes: note
      }, 'بازپرداخت ' + fmt(amt) + ' ت به کارت ' + card + ' ثبت شد');
      if (subId) applySubReimbursementRecord(subId, amt, txId, card);
    }

    function updateDongPreview(totalAmt) {
      const n = Math.max(2, parseInt(toEn((document.getElementById('dongPeopleInput') || {}).value || '2'), 10) || 2);
      const share = Math.round((Number(totalAmt) || 0) / n);
      const el = document.getElementById('dongSharePreview');
      if (el) el.textContent = 'سهم هر نفر (' + toFa(n) + ' نفر): ' + fmt(share) + ' تومان';
    }

    function copyDongMsg(txId) {
      const t = state.transactions.find(x => x.id === txId);
      if (!t) return;
      const n = Math.max(2, parseInt(toEn((document.getElementById('dongPeopleInput') || {}).value || '2'), 10) || 2);
      const share = Math.round((Number(t.amount) || 0) / n);
      const cardObj = state.accounts.find(a => a.name === t.fromAccount && a.cardNumber) || state.accounts.find(a => !a.archived && a.cardNumber);
      const cardLine = cardObj ? ('\nشماره کارت (' + cardObj.name + '): ' + cardObj.cardNumber) : '';
      const title = t.notes || t.category || 'هزینه مشترک';
      const msg = 'دنگ ' + title + ' (کل: ' + fmt(t.amount) + ' تومان بین ' + toFa(n) + ' نفر)\nسهم هر نفر: ' + fmt(share) + ' تومان' + cardLine;
      copyText(msg, 'متن دنگ و شماره کارت کپی شد');
    }

    function computeNetExpensesByCat(scopeTxs) {
      const idx = getCompanyLinkIndex();
      const exps = (scopeTxs || []).filter(t => t.type === 'هزینه' && t.category !== 'قرض و دنگ' && t.category !== 'سهم مجموعه');
      // بازپرداخت‌های متصل به اشتراک، با پرداخت خودشان خنثی شده‌اند؛ فقط بازپرداخت‌های آزاد از خرج کم می‌شوند
      const freeReimbs = (scopeTxs || []).filter(t => isReimbursementTx(t) && !idx.reimb[t.id]);
      const byCat = {};
      exps.forEach(t => {
        const c = t.category || 'سایر';
        const eff = (Number(t.amount) || 0) - companyCoveredAmount(t);
        if (eff > 0) byCat[c] = (byCat[c] || 0) + eff;
      });
      let remReimb = freeReimbs.reduce((a, t) => a + (Number(t.amount) || 0), 0);
      if (remReimb > 0 && byCat['قسط و قبض']) {
        const cut = Math.min(byCat['قسط و قبض'], remReimb);
        byCat['قسط و قبض'] -= cut;
        remReimb -= cut;
        if (byCat['قسط و قبض'] <= 0) delete byCat['قسط و قبض'];
      }
      if (remReimb > 0) {
        Object.keys(byCat).sort((x, y) => byCat[y] - byCat[x]).forEach(c => {
          if (remReimb <= 0) return;
          const cut = Math.min(byCat[c], remReimb);
          byCat[c] -= cut;
          remReimb -= cut;
          if (byCat[c] <= 0) delete byCat[c];
        });
      }
      const total = Object.values(byCat).reduce((a, v) => a + v, 0);
      return { byCat: byCat, total: total };
    }

    function renderWalletSmartCompare(selectedMonth) {
      const el = document.getElementById('walletSmartCompare');
      if (!el) return;
      const curM = selectedMonth || monthKeyFromDate(todayJalali());
      const prevM = prevMonthKey(curM);
      const netExpFor = (ym) => {
        return netExpenseOf(state.transactions.filter(t => monthKeyFromDate(t.date) === ym));
      };
      const curExp = netExpFor(curM);
      const prevExp = netExpFor(prevM);
      const curScope = state.transactions.filter(t => monthKeyFromDate(t.date) === curM);
      const netCat = computeNetExpensesByCat(curScope);
      if (!netCat.total && prevExp <= 0) { el.innerHTML = ''; return; }
      const top = Object.entries(netCat.byCat).sort((a, b) => b[1] - a[1])[0];
      const topTxt = top ? ('بیشترین خرج: <strong>' + escapeHtml(top[0]) + '</strong> (' + toFa(Math.round((top[1] / Math.max(1, netCat.total)) * 100)) + '٪)') : '';
      let cmpTxt = '';
      if (prevExp > 0) {
        const pct = Math.round(((curExp - prevExp) / prevExp) * 100);
        if (pct < 0) cmpTxt = '<span style="color:var(--success);font-weight:700;">' + toFa(Math.abs(pct)) + '٪ کمتر</span> از ماه قبل خرج کردی';
        else if (pct > 0) cmpTxt = '<span style="color:var(--danger);font-weight:700;">' + toFa(pct) + '٪ بیشتر</span> از ماه قبل خرج کردی';
        else cmpTxt = 'خرج این ماه دقیقاً هم‌اندازه ماه قبل بوده';
      }
      el.innerHTML = '<div class="smart-cmp-line">' + [cmpTxt, topTxt].filter(Boolean).join('، ') + '</div>';
    }

    function openTxDetailSheet(id) {
      const t = state.transactions.find(x => x.id === id);
      if (!t) return;
      const coLinkD = getCompanyLinkInfo(t);
      const isReimb = isReimbursementTx(t);
      const isInc = t.type === 'درآمد' && !isReimb, isTr = t.type === 'انتقال';
      const col = isReimb ? 'var(--primary)' : (isInc ? 'var(--success)' : (isTr ? 'var(--primary)' : 'var(--danger)'));
      const sign = isReimb ? '↺ ' : (isInc ? '+' : (isTr ? '⇄ ' : '−'));
      const flow = isTr ? (escapeHtml(t.fromAccount) + ' ← ' + escapeHtml(t.toAccount)) : escapeHtml((isInc || isReimb) ? t.toAccount : t.fromAccount);
      const safeId = escapeHtml(t.id).replace(/'/g, "\'");
      const body = document.getElementById('txDetailBody');
      if (!body) return;
      body.innerHTML =
        '<div class="tx-det-hero">' +
          '<div style="font-size:11.5px;color:var(--muted);">' + escapeHtml(isReimb ? 'بازپرداخت شرکتی (درآمد نیست)' : (coLinkD && coLinkD.role === 'paid' ? (coLinkD.status === 'awaiting' ? 'پرداخت اشتراک شرکتی، طلب از شرکت' : (coLinkD.covered >= t.amount ? 'پرداخت اشتراک شرکتی، بازپرداخت شد' : t.type)) : t.type)) + (t.category ? ('، ' + escapeHtml(t.category)) : '') + '</div>' +
          '<div class="tx-det-amt" style="color:' + col + ';">' + sign + maskAmt(fmt(t.amount)) + ' <span style="font-size:13px;font-weight:500;">تومان</span></div>' +
          '<div style="font-size:11.5px;color:var(--muted);">' + toFa(escapeHtml(t.date || '')) + '</div>' +
        '</div>' +
        '<div class="tx-det-grid">' +
          '<div class="tx-det-row"><span class="tx-det-lbl">' + (isTr ? 'مسیر انتقال' : (isInc ? 'واریز به کارت' : 'برداشت از کارت')) + '</span><strong>' + flow + '</strong></div>' +
          '<div class="tx-det-row"><span class="tx-det-lbl">دسته‌بندی</span><strong>' + escapeHtml(t.category || t.type) + '</strong></div>' +
          (t.client ? '<div class="tx-det-row"><span class="tx-det-lbl">مرتبط با کارفرما</span><strong>' + escapeHtml(t.client) + '</strong></div>' : '') +
        '</div>' +
        '<div class="tx-det-note-box">' +
          '<div style="font-size:11px;color:var(--muted);margin-bottom:4px;">یادداشت</div>' +
          (t.notes ? '<div>' + escapeHtml(t.notes) + '</div>' : '<div style="color:var(--muted);">یادداشتی ثبت نشده — از دکمه ویرایش می‌توانی اضافه کنی.</div>') +
        '</div>' +
        (!isInc && !isTr ? (
          '<div class="dong-box">' +
            '<div class="dong-row">' +
              '<span style="font-size:12px;font-weight:700;">تقسیم دنگ سریع</span>' +
              '<div style="display:flex;align-items:center;gap:6px;">' +
                '<input type="text" inputmode="numeric" value="2" id="dongPeopleInput" class="input" dir="ltr" style="width:58px;padding:5px 8px;font-size:12px;" oninput="updateDongPreview(' + t.amount + ')" />' +
                '<span style="font-size:11.5px;color:var(--muted);">نفر</span>' +
                '<button type="button" class="mini-btn" style="color:var(--primary);" onclick="copyDongMsg(\'' + safeId + '\')">کپی متن دنگ</button>' +
              '</div>' +
            '</div>' +
            '<div id="dongSharePreview" style="font-size:11.5px;color:var(--success);margin-top:6px;">سهم هر نفر: ' + fmt(Math.round(t.amount / 2)) + ' تومان</div>' +
          '</div>'
        ) : '') +
        '<div class="tx-det-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" onclick="closeSheet(\'txDetailSheet\'); openEditTx(\'' + safeId + '\')">ویرایش</button>' +
          (!isInc && !isTr
            ? '<button type="button" class="btn btn-soft btn-sm" style="color:var(--primary);" onclick="closeSheet(\'txDetailSheet\'); openReimburseModal(\'tx\',\'' + safeId + '\')">بازپرداخت</button>'
            : '<button type="button" class="btn btn-soft btn-sm" onclick="repeatTxForToday(\'' + safeId + '\')">تکرار امروز</button>') +
          '<button type="button" class="btn btn-soft btn-sm" style="color:var(--danger);" onclick="closeSheet(\'txDetailSheet\'); handleDeleteTx(\'' + safeId + '\')">حذف</button>' +
        '</div>' +
        (!isInc && !isTr ? '<button type="button" class="btn btn-soft btn-sm" style="width:100%;margin-top:8px;" onclick="repeatTxForToday(\'' + safeId + '\')">تکرار همین خرج برای امروز</button>' : '');
      openSheet('txDetailSheet');
    }

    function repeatTxForToday(id) {
      const t = state.transactions.find(x => x.id === id);
      if (!t) return;
      closeSheet('txDetailSheet');
      populateDropdowns(true);
      const today = todayJalali();
      if (t.type === 'انتقال') {
        document.getElementById('trEditId').value = '';
        document.getElementById('trSheetTitle').textContent = 'تکرار انتقال برای امروز';
        document.getElementById('trSubmitBtn').textContent = 'ثبت انتقال';
        document.getElementById('trFrom').value = t.fromAccount;
        document.getElementById('trTo').value = t.toAccount;
        setMoneyInput('trAmount', t.amount);
        document.getElementById('trDate').value = today;
        document.getElementById('trNotes').value = t.notes || '';
        openSheet('transferSheet');
      } else {
        document.getElementById('txEditId').value = '';
        document.getElementById('txSheetTitle').textContent = 'تکرار تراکنش برای امروز';
        document.getElementById('txSubmitBtn').textContent = 'ثبت';
        setTxType(t.type, t.category);
        document.getElementById('txAccount').value = t.type === 'هزینه' ? t.fromAccount : t.toAccount;
        setMoneyInput('txAmount', t.amount);
        document.getElementById('txDate').value = today;
        document.getElementById('txNotes').value = t.notes || '';
        renderFreqChips('txFreqChips', 'tx'); openSheet('txSheet');
      }
    }

    // ==================== تنظیمات عمومی، حقوق، یادآورها و پیش‌نویس ====================
    function getSalaryConfig() {
      try { return JSON.parse(localStorage.getItem('cutkif_salary_cfg') || '{}') || {}; } catch (e) { return {}; }
    }
    function getInvoiceBrandName() {
      try { const b = localStorage.getItem('cutkif_brand_name'); if (b && b.trim()) return b.trim(); } catch (e) {}
      return 'Jib';
    }
    function saveSalaryConfig() {
      const amt = parseNum(document.getElementById('cfgSalaryAmt').value);
      const acc = document.getElementById('cfgSalaryAcc').value;
      const dayRaw = parseInt(toEn(normFa((document.getElementById('cfgSalaryDay') || {}).value || '')), 10);
      const payDay = (dayRaw >= 1 && dayRaw <= 30) ? dayRaw : 0;
      const brand = ((document.getElementById('cfgBrandName') || {}).value || '').trim();
      try {
        localStorage.setItem('cutkif_salary_cfg', JSON.stringify({ amount: amt, account: acc, payDay: payDay, note: 'حقوق ماهانه' }));
        if (brand) localStorage.setItem('cutkif_brand_name', brand);
        else localStorage.removeItem('cutkif_brand_name');
      } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      renderDailyAllowanceCard();
      if (typeof renderForecastCard === 'function') renderForecastCard();
      showToast('تنظیمات حقوق و برند فاکتور ذخیره شد');
    }
    function resetSalaryConfig() {
      if (!confirm('تنظیمات حقوق ماهانه و نام برند به حالت پیش‌فرض برگردد؟')) return;
      try {
        localStorage.removeItem('cutkif_salary_cfg');
        localStorage.removeItem('cutkif_brand_name');
      } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      populateGeneralSettingsUI();
      renderDailyAllowanceCard();
      if (typeof renderForecastCard === 'function') renderForecastCard();
      showToast('تنظیمات حقوق و نام برند به حالت پیش‌فرض برگشت');
    }
    function setSalaryBaseFromTx() {
      const amt = parseNum((document.getElementById('txAmount') || {}).value);
      if (!(amt > 0)) return;
      const sc = getSalaryConfig();
      sc.amount = amt;
      try { localStorage.setItem('cutkif_salary_cfg', JSON.stringify(sc)); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      populateGeneralSettingsUI();
      updateSalaryOvertimeHint();
      renderDailyAllowanceCard();
      if (typeof renderForecastCard === 'function') renderForecastCard();
      showToast('پایه حقوق ماهانه به ' + fmt(amt) + ' ت تغییر کرد');
    }
    function updateSalaryOvertimeHint() {
      const box = document.getElementById('txSalaryHint');
      if (!box) return;
      const type = (document.getElementById('txType') || {}).value;
      const cat = (document.getElementById('txCategory') || {}).value;
      const amt = parseNum((document.getElementById('txAmount') || {}).value);
      const sc = getSalaryConfig();
      if (type === 'درآمد' && cat === 'حقوق ماهانه' && sc && sc.amount > 0 && amt > 0 && amt !== sc.amount) {
        const diff = amt - sc.amount;
        box.style.display = 'block';
        const txt = diff > 0
          ? ('پایه حقوق: ' + fmt(sc.amount) + ' ت، اضافه‌کار این ماه: +' + fmt(diff) + ' ت (پایه حقوقت تغییر نمی‌کند)')
          : ('پایه حقوق: ' + fmt(sc.amount) + ' ت، کسری این ماه: ' + fmt(Math.abs(diff)) + ' ت');
        // v58: اگر افزایش (یا کاهش) دائمی حقوق است، با یک لمس پایه جدید ثبت می‌شود
        box.innerHTML = escapeHtml(txt) +
          '<div style="margin-top:5px;"><button type="button" class="mini-btn" onclick="setSalaryBaseFromTx()">این مبلغ پایه جدید حقوقم است</button></div>';
      } else {
        box.style.display = 'none';
        box.textContent = '';
      }
    }
    function getLockTimeoutMs() {
      try { const v = parseInt(localStorage.getItem('cutkif_lock_timeout') || '30000', 10); return isNaN(v) ? 30000 : v; } catch (e) { return 30000; }
    }
    function saveLockTimeout() {
      const v = document.getElementById('cfgLockTimeout').value;
      try { localStorage.setItem('cutkif_lock_timeout', String(v)); } catch (e) {}
      showToast('زمان قفل خودکار ذخیره شد');
    }
    function toggleStartPrivacy() {
      const cur = localStorage.getItem('cutkif_start_priv') === '1';
      const next = !cur;
      try { localStorage.setItem('cutkif_start_priv', next ? '1' : '0'); } catch (e) {}
      const swSafe = document.getElementById('swSafeMode'); if (swSafe) swSafe.classList.toggle('on', isSafeModeOn());
      const sw = document.getElementById('swStartPrivacy');
      if (sw) sw.classList.toggle('on', next);
      showToast(next ? 'مخفی‌سازی خودکار هنگام ورود فعال شد' : 'مخفی‌سازی خودکار هنگام ورود غیرفعال شد');
    }
    function populateGeneralSettingsUI() {
      const sw = document.getElementById('swStartPrivacy');
      if (sw) sw.classList.toggle('on', localStorage.getItem('cutkif_start_priv') === '1');
      const lt = document.getElementById('cfgLockTimeout');
      if (lt) lt.value = String(getLockTimeoutMs());
      const sc = getSalaryConfig();
      const salAmt = document.getElementById('cfgSalaryAmt');
      if (salAmt) { if (sc.amount) setMoneyInput('cfgSalaryAmt', sc.amount); else salAmt.value = ''; }
      const salDay = document.getElementById('cfgSalaryDay');
      if (salDay) salDay.value = sc.payDay ? String(sc.payDay) : '';
      const brEl = document.getElementById('cfgBrandName');
      if (brEl) { try { brEl.value = localStorage.getItem('cutkif_brand_name') || ''; } catch (e) { brEl.value = ''; } }
      const salAcc = document.getElementById('cfgSalaryAcc');
      if (salAcc) {
        const activeAccs = getOrderedCards(state.accounts.filter(a => !a.archived));
        salAcc.innerHTML = activeAccs.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + '</option>').join('');
        if (sc.account && activeAccs.some(a => a.name === sc.account)) salAcc.value = sc.account;
        else {
          const mehr = activeAccs.find(a => a.name.includes('مهر'));
          if (mehr) salAcc.value = mehr.name;
        }
      }
    }

    let cardReorderMode = false;
    function getSavedCardOrder() {
      try { const a = JSON.parse(localStorage.getItem('cutkif_card_order') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
    }
    function saveCardOrder(ids) {
      try { localStorage.setItem('cutkif_card_order', JSON.stringify(ids)); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
    }
    function getOrderedCards(visibleAccs) {
      const order = getSavedCardOrder();
      const idxMap = {};
      order.forEach((id, idx) => { idxMap[id] = idx; });
      return visibleAccs.slice().sort((a, b) => {
        const ia = (a.id in idxMap) ? idxMap[a.id] : 9999;
        const ib = (b.id in idxMap) ? idxMap[b.id] : 9999;
        return ia - ib;
      });
    }
    function toggleCardReorderMode() {
      cardReorderMode = !cardReorderMode;
      const btn = document.getElementById('btnCardOrderToggle');
      if (btn) btn.textContent = cardReorderMode ? '✓ پایان چیدمان' : '⇄ چیدمان';
      renderHome();
    }
    function moveCardOrder(id, delta) {
      const visible = getOrderedCards(state.accounts.filter(a => !a.archived));
      const ids = visible.map(a => a.id);
      const i = ids.indexOf(id);
      const j = i + delta;
      if (i < 0 || j < 0 || j >= ids.length) return;
      [ids[i], ids[j]] = [ids[j], ids[i]];
      saveCardOrder(ids);
      renderHome();
      populateDropdowns(false);
    }

    
    
    // ==================== اشتراک‌ها (تومان/دلار/یورو با نرخ روز) + سهمیه مجاز امروز ====================
    const SUBS_KEY = 'cutkif_subs_v1';
    const FX_KEY = 'cutkif_fx_rates_v1';

    function getSubs() {
      try { const a = JSON.parse(localStorage.getItem(SUBS_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
    }
    function saveSubs(arr) {
      try { localStorage.setItem(SUBS_KEY, JSON.stringify(arr)); } catch (e) {}
      queueCloudExtrasSync('subscriptions', arr);
      if (typeof renderWalletSubsPane === 'function') renderWalletSubsPane();
    }
    function getFxRates() {
      try {
        const o = JSON.parse(localStorage.getItem(FX_KEY) || '{}');
        return {
          usd: Number(o.usd) || 0,
          eur: Number(o.eur) || 0,
          source: o.source || '',
          updatedAt: o.updatedAt || ''
        };
      } catch (e) { return { usd: 0, eur: 0, source: '', updatedAt: '' }; }
    }
    function saveFxRates(obj) {
      try { localStorage.setItem(FX_KEY, JSON.stringify(obj)); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      if (typeof renderWalletSubsPane === 'function') renderWalletSubsPane();
    }
    function subAmountToToman(sub) {
      const amt = Number(sub && sub.amount) || 0;
      const cur = String((sub && sub.currency) || 'IRT').toUpperCase();
      const fx = getFxRates();
      if (cur === 'USD') return fx.usd > 0 ? Math.round(amt * fx.usd) : 0;
      if (cur === 'EUR') return fx.eur > 0 ? Math.round(amt * fx.eur) : 0;
      return Math.round(amt);
    }
    function formatSubOrigPrice(sub) {
      const amt = Number(sub.amount) || 0;
      const cur = String(sub.currency || 'IRT').toUpperCase();
      if (cur === 'EUR') return '€' + amt;
      if (cur === 'USD') return '$' + amt;
      return fmt(amt) + ' ت';
    }
    function getActiveTotalBalance() {
      return (state.accounts || []).filter(a => !a.archived).reduce((s, a) => s + (a.currentBalance || 0), 0);
    }
    function getSubsTotalsToman() {
      const active = getSubs().filter(s => s.active !== false);
      const personalSubs = active.filter(s => !s.companyCovered);
      const companySubs = active.filter(s => !!s.companyCovered);
      const monthly = personalSubs.reduce((s, sub) => s + subAmountToToman(sub), 0);
      const companyMonthly = companySubs.reduce((s, sub) => s + subAmountToToman(sub), 0);
      const totalMonthly = monthly + companyMonthly;
      return { count: active.length, personalCount: personalSubs.length, companyCount: companySubs.length, monthly: monthly, companyMonthly: companyMonthly, totalMonthly: totalMonthly, yearly: monthly * 12, totalYearly: totalMonthly * 12 };
    }
    async function refreshFxRates(manual) {
      if (!config.apiUrl || !config.secretKey) {
        if (manual) showToast('ابتدا اتصال به گوگل شیت را در تنظیمات ذخیره کن یا نرخ را دستی وارد کن');
        return;
      }
      if (!navigator.onLine) {
        if (manual) showToast('اینترنت قطع است؛ از آخرین نرخ ذخیره‌شده استفاده می‌شود');
        return;
      }
      if (manual) showToast('در حال دریافت نرخ روز دلار و یورو...');
      try {
        const json = await callApi('getFxRates', { force: !!manual });
        if (json && json.ok && json.rates && json.rates.usd > 0 && json.rates.eur > 0) {
          saveFxRates(json.rates);
          if (manual) showToast('نرخ روز بروز شد (' + (json.rates.source || 'بازار آزاد') + ')');
        } else if (manual) {
          showToast((json && json.error) || 'دریافت نرخ روز ناموفق بود؛ از دکمه نرخ دستی استفاده کن');
        }
      } catch (e) {
        if (manual) showToast('خطا در دریافت نرخ روز؛ می‌توانی نرخ را دستی وارد کنی');
      }
    }
    function openManualFxPrompt() {
      const fx = getFxRates();
      const uIn = prompt('نرخ روز ۱ دلار به تومان (مثلاً 85000):', fx.usd ? String(fx.usd) : '');
      if (uIn === null) return;
      const eIn = prompt('نرخ روز ۱ یورو به تومان (مثلاً 93000):', fx.eur ? String(fx.eur) : '');
      if (eIn === null) return;
      const uVal = parseNum(uIn);
      const eVal = parseNum(eIn);
      if (uVal <= 0 && eVal <= 0) return;
      saveFxRates({
        usd: uVal > 0 ? uVal : fx.usd,
        eur: eVal > 0 ? eVal : fx.eur,
        source: 'دستی',
        updatedAt: new Date().toISOString()
      });
      showToast('نرخ ارز ذخیره و در شیت همگام شد');
    }
    function setSubCurrency(cur) {
      document.getElementById('subCurrency').value = cur;
      document.querySelectorAll('#subCurPills .pill').forEach(p => p.classList.toggle('active', p.dataset.val === cur));
      const lbl = document.getElementById('subAmtLbl');
      const inp = document.getElementById('subAmount');
      if (lbl) lbl.textContent = cur === 'EUR' ? 'مبلغ ماهانه (یورو €)' : (cur === 'USD' ? 'مبلغ ماهانه (دلار $)' : 'مبلغ ماهانه (تومان)');
      if (inp) inp.placeholder = cur === 'IRT' ? '500,000' : '19.99';
      updateSubTomanPreview();
    }
    function onSubAmountInput(el) {
      const cur = document.getElementById('subCurrency').value || 'IRT';
      if (cur === 'IRT') formatMoneyInput(el);
      else el.value = toEn(el.value).replace(/[^0-9.]/g, '');
      updateSubTomanPreview();
    }
    function updateSubTomanPreview() {
      const box = document.getElementById('subTomanPreview');
      if (!box) return;
      const cur = document.getElementById('subCurrency').value || 'IRT';
      if (cur === 'IRT') { box.style.display = 'none'; return; }
      const raw = Number(toEn(document.getElementById('subAmount').value || '').replace(/[^0-9.]/g, '')) || 0;
      const fx = getFxRates();
      const rate = cur === 'EUR' ? fx.eur : fx.usd;
      box.style.display = 'block';
      if (rate > 0 && raw > 0) {
        box.textContent = 'معادل تقریبی امروز: ' + fmt(Math.round(raw * rate)) + ' تومان (نرخ ' + (cur === 'EUR' ? 'یورو' : 'دلار') + ': ' + fmt(rate) + ' ت)';
      } else if (rate <= 0) {
        box.textContent = 'برای محاسبه خودکار معادل تومانی، از بخش اشتراک‌ها دکمه «بروزرسانی نرخ» یا «نرخ دستی» را بزن.';
      } else {
        box.textContent = 'نرخ فعلی ' + (cur === 'EUR' ? 'یورو' : 'دلار') + ': ' + fmt(rate) + ' تومان';
      }
    }
    function openSubModal(isEdit) {
      const sel = document.getElementById('subCard');
      const accs = getOrderedCards(state.accounts.filter(a => !a.archived));
      if (sel) sel.innerHTML = '<option value="">بدون کارت مشخص</option>' + accs.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + '</option>').join('');
      if (!isEdit) {
        document.getElementById('subEditId').value = '';
        document.getElementById('subSheetTitle').textContent = 'افزودن اشتراک ماهانه';
        document.getElementById('subSubmitBtn').textContent = 'ذخیره اشتراک';
        document.getElementById('subTitle').value = '';
        document.getElementById('subAmount').value = '';
        document.getElementById('subRenewDay').value = '1';
        const scEl = document.getElementById('subCompanyCovered'); if (scEl) scEl.checked = false;
        setSubCurrency('IRT');
      }
      openSheet('subSheet');
    }
    function editSub(id) {
      const s = getSubs().find(x => x.id === id);
      if (!s) return;
      openSubModal(true);
      document.getElementById('subEditId').value = s.id;
      document.getElementById('subSheetTitle').textContent = 'ویرایش اشتراک';
      document.getElementById('subSubmitBtn').textContent = 'ذخیره تغییرات اشتراک';
      document.getElementById('subTitle').value = s.title || '';
      const cur = s.currency || 'IRT';
      setSubCurrency(cur);
      if (cur === 'IRT') setMoneyInput('subAmount', s.amount || 0);
      else document.getElementById('subAmount').value = String(s.amount || '');
      document.getElementById('subRenewDay').value = String(s.renewDay || 1);
      if (s.card) document.getElementById('subCard').value = s.card;
      const scEl = document.getElementById('subCompanyCovered'); if (scEl) scEl.checked = !!s.companyCovered;
      updateSubTomanPreview();
    }
    function submitSub(e) {
      e.preventDefault();
      const editId = (document.getElementById('subEditId') || {}).value || '';
      const title = document.getElementById('subTitle').value.trim();
      const cur = document.getElementById('subCurrency').value || 'IRT';
      const rawVal = document.getElementById('subAmount').value;
      const amt = cur === 'IRT' ? parseNum(rawVal) : (Number(toEn(rawVal).replace(/[^0-9.]/g, '')) || 0);
      const renewDay = Math.min(30, Math.max(1, parseInt(toEn(normFa(document.getElementById('subRenewDay').value)), 10) || 1));
      const card = document.getElementById('subCard').value || '';
      const companyCovered = !!(document.getElementById('subCompanyCovered') && document.getElementById('subCompanyCovered').checked);
      if (!title || amt <= 0) return;
      const list = getSubs();
      if (editId) {
        const idx = list.findIndex(x => x.id === editId);
        if (idx >= 0) list[idx] = Object.assign({}, list[idx], { title: title, amount: amt, currency: cur, renewDay: renewDay, card: card, companyCovered: companyCovered });
        else list.push({ id: editId, title: title, amount: amt, currency: cur, renewDay: renewDay, card: card, companyCovered: companyCovered, active: true });
      } else {
        list.push({ id: genId('sub'), title: title, amount: amt, currency: cur, renewDay: renewDay, card: card, companyCovered: companyCovered, active: true });
      }
      saveSubs(list);
      document.getElementById('subEditId').value = '';
      closeSheet('subSheet');
      showToast(editId ? ('اشتراک «' + title + '» ویرایش شد') : ('اشتراک «' + title + '» اضافه و در شیت ذخیره شد'));
    }
    function deleteSub(id) {
      saveSubs(getSubs().filter(s => s.id !== id));
      showToast('اشتراک حذف شد');
    }
    let subsCalcPeriod = 1;
    let subsExcludedIds = new Set();

    function setSubsCalcPeriod(months) {
      subsCalcPeriod = (months === 12) ? 12 : 1;
      [1, 12].forEach(m => {
        const btn = document.getElementById('subPer' + m);
        if (btn) btn.classList.toggle('active', m === subsCalcPeriod);
      });
      renderWalletSubsPane();
    }
    function toggleSubSelect(id) {
      if (subsExcludedIds.has(id)) subsExcludedIds.delete(id);
      else subsExcludedIds.add(id);
      renderWalletSubsPane();
    }
    function toggleSelectAllSubs() {
      const subs = getSubs();
      const allSelected = subs.every(s => !subsExcludedIds.has(s.id));
      if (allSelected) subs.forEach(s => subsExcludedIds.add(s.id));
      else subsExcludedIds.clear();
      renderWalletSubsPane();
    }
    // ---- تاریخچه ماهانه اشتراک (منبع حقیقت) + فیلدهای قدیمی برای سازگاری ----
    const SUB_MONTH_BLANK = { status: 'personal', paidTxId: '', paidAmount: 0, paidCard: '', reimbTxIds: [], reimbAmount: 0, reimbCard: '' };
    function subSyncLegacy(sub) {
      const h = sub.history || {};
      const ym = Object.keys(h).sort().pop() || '';
      const e = ym ? h[ym] : null;
      sub.paidMonth = e ? ym : '';
      sub.lastPaidTxId = e ? (e.paidTxId || '') : '';
      sub.lastPaidAmount = e ? (Number(e.paidAmount) || 0) : 0;
      sub.lastPaidCard = e ? (e.paidCard || '') : '';
      sub.companyDirectPaidMonth = (e && e.status === 'company') ? ym : '';
      const rIds = e && Array.isArray(e.reimbTxIds) ? e.reimbTxIds.slice() : [];
      sub.reimbursedMonth = rIds.length ? ym : '';
      sub.reimbursedAmount = e ? (Number(e.reimbAmount) || 0) : 0;
      sub.reimbursedTxIds = rIds;
      sub.reimbursedCard = e ? (e.reimbCard || '') : '';
    }
    function subHistSet(sub, ym, patch) {
      const h = getSubHistory(sub);
      h[ym] = Object.assign({}, SUB_MONTH_BLANK, h[ym] || {}, patch);
      const keys = Object.keys(h).sort();
      while (keys.length > 24) delete h[keys.shift()];
      sub.history = h;
      subSyncLegacy(sub);
    }
    function subHistDel(sub, ym) {
      const h = getSubHistory(sub);
      delete h[ym];
      sub.history = h;
      subSyncLegacy(sub);
    }
    function subMonthEntry(sub, ym) { return getSubHistory(sub)[ym] || null; }

    // پرداخت اشتراک از حساب خودم. برای اشتراک شرکتی: mode = 'awaiting' (شرکت برمی‌گرداند) یا 'personal' (شرکت نمی‌پردازد)
    function paySubNow(id, mode) {
      const list = getSubs();
      const sub = list.find(s => s.id === id);
      if (!sub) return;
      const curM = monthKeyFromDate(todayJalali());
      if (subMonthEntry(sub, curM)) return;
      const toman = subAmountToToman(sub);
      if (toman <= 0) {
        showToast('ابتدا نرخ روز ارز را بروزرسانی یا دستی وارد کن');
        return;
      }
      const acc = resolveActiveCardName(sub.card);
      if (!acc) { showToast('هیچ کارت فعالی نیست؛ ابتدا یک کارت بانکی تعریف کن'); return; }
      const status = sub.companyCovered ? (mode === 'personal' ? 'personal' : 'awaiting') : 'personal';
      const txId = genId('tx');
      const note = (status === 'awaiting' ? 'پرداخت اشتراک شرکتی ' : 'تمدید اشتراک ') + sub.title + (sub.currency !== 'IRT' ? (' (' + formatSubOrigPrice(sub) + ')') : '');
      enqueueOp('addTransaction', {
        id: txId, date: todayJalali(), type: 'هزینه', category: 'قسط و قبض',
        fromAccount: acc, toAccount: '', client: '', amount: toman, notes: note
      }, status === 'awaiting'
        ? ('پرداخت «' + sub.title + '» ثبت شد؛ تا بازپرداخت شرکت، طلب از شرکت حساب می‌شود (خرج تو نیست)')
        : ('هزینه اشتراک «' + sub.title + '» (' + fmt(toman) + ' ت) ثبت شد'));
      subHistSet(sub, curM, { status: status, paidTxId: txId, paidAmount: toman, paidCard: acc, reimbTxIds: [], reimbAmount: 0, reimbCard: '' });
      saveSubs(list);
    }
    function markSubCompanyDirectPaid(id) {
      const list = getSubs();
      const sub = list.find(s => s.id === id);
      if (!sub) return;
      const curM = monthKeyFromDate(todayJalali());
      if (subMonthEntry(sub, curM)) return;
      subHistSet(sub, curM, { status: 'company' });
      saveSubs(list);
      showToast('اشتراک «' + sub.title + '» را شرکت مستقیم پرداخت کرد (نه خرج تو، نه درآمد)');
    }
    function undoSubCompanyDirectPaid(id) {
      const list = getSubs();
      const sub = list.find(s => s.id === id);
      if (!sub) return;
      const curM = monthKeyFromDate(todayJalali());
      const e = subMonthEntry(sub, curM);
      if (e && e.status === 'company') subHistDel(sub, curM);
      saveSubs(list);
      showToast('وضعیت پرداخت شرکتی لغو شد');
    }
    // شرکت این ماه را نمی‌پردازد → پرداخت، خرج شخصی من می‌شود (و برعکس)
    function setSubCompanyRefusedOn(id) { setSubCompanyRefused(id, true); }
    function setSubCompanyRefusedOff(id) { setSubCompanyRefused(id, false); }
    function setSubCompanyRefused(id, refused) {
      const list = getSubs();
      const sub = list.find(s => s.id === id);
      if (!sub) return;
      const curM = monthKeyFromDate(todayJalali());
      const e = subMonthEntry(sub, curM);
      if (!e || !e.paidTxId) return;
      if ((e.reimbTxIds || []).length) return showToast('اول بازپرداخت را لغو کن');
      subHistSet(sub, curM, { status: refused ? 'personal' : 'awaiting' });
      saveSubs(list);
      showToast(refused ? ('«' + sub.title + '» این ماه خرج شخصی تو حساب شد') : ('«' + sub.title + '» دوباره منتظر بازپرداخت شرکت است'));
    }
    function applySubReimbursementRecord(subId, amt, txId, cardName) {
      const list = getSubs();
      const sub = list.find(s => s.id === subId);
      if (!sub) return false;
      const h = getSubHistory(sub);
      // آخرین ماهی که من پرداخت کرده‌ام و کامل برنگشته (اولویت با ماه جاری)
      const curM = monthKeyFromDate(todayJalali());
      const open = Object.keys(h).sort().reverse().filter(ym => h[ym].paidTxId && h[ym].status !== 'company' && (Number(h[ym].reimbAmount) || 0) < (Number(h[ym].paidAmount) || 0));
      const ym = open.includes(curM) ? curM : (open[0] || curM);
      const e = h[ym] || {};
      subHistSet(sub, ym, {
        status: 'reimbursed',
        reimbTxIds: (Array.isArray(e.reimbTxIds) ? e.reimbTxIds : []).concat(txId ? [txId] : []),
        reimbAmount: (Number(e.reimbAmount) || 0) + (Number(amt) || 0),
        reimbCard: cardName || e.reimbCard || sub.card || ''
      });
      saveSubs(list);
      return true;
    }

    function undoSubReimburse(id) {
      const list = getSubs();
      const sub = list.find(s => s.id === id);
      if (!sub) return;
      const curM = monthKeyFromDate(todayJalali());
      const e = subMonthEntry(sub, curM);
      if (!e) return;
      const txIds = Array.isArray(e.reimbTxIds) ? e.reimbTxIds.slice() : [];
      const exactReimb = Number(e.reimbAmount) || 0;
      subHistSet(sub, curM, { status: sub.companyCovered ? 'awaiting' : 'personal', reimbTxIds: [], reimbAmount: 0, reimbCard: '' });
      saveSubs(list);
      let deletedCount = 0;
      txIds.forEach(tid => {
        if (tid && state.transactions.some(t => t.id === tid)) {
          enqueueOp('deleteTransaction', { id: tid }, '');
          deletedCount++;
        }
      });
      showToast(deletedCount > 0 ? ('بازپرداخت ' + fmt(exactReimb) + ' ت لغو شد؛ دوباره منتظر بازپرداخت شرکت است') : 'وضعیت بازپرداخت لغو شد');
    }

    function unpaySubNow(id) {
      const list = getSubs();
      const sub = list.find(s => s.id === id);
      if (!sub) return;
      const curM = monthKeyFromDate(todayJalali());
      const e = subMonthEntry(sub, curM) || {};
      const txId = e.paidTxId || '';
      const reimbIds = Array.isArray(e.reimbTxIds) ? e.reimbTxIds.slice() : [];
      const exactAmt = Number(e.paidAmount) || 0;
      const cardName = e.paidCard || sub.card || '';
      const hasTx = txId && state.transactions.some(t => t.id === txId);
      subHistDel(sub, curM);
      saveSubs(list);
      reimbIds.forEach(rid => {
        if (rid && state.transactions.some(t => t.id === rid)) enqueueOp('deleteTransaction', { id: rid }, '');
      });
      if (hasTx) {
        enqueueOp('deleteTransaction', { id: txId }, 'پرداخت لغو شد و عیناً ' + fmt(exactAmt) + ' ت به کارت ' + cardName + ' برگشت');
      } else {
        showToast('وضعیت اشتراک به پرداخت‌نشده برگشت');
      }
    }
    function daysUntilRenewDay(day) {
      const p = parseJalaliParts(todayJalali());
      if (!p) return 0;
      const [jy, jm, jd] = p;
      const want = Math.max(1, Number(day) || 1);
      const curDays = jalaliMonthDays(jy, jm);
      const dCur = Math.min(curDays, want);
      if (dCur >= jd) return dCur - jd;
      const ny = jm === 12 ? jy + 1 : jy, nm = jm === 12 ? 1 : jm + 1;
      const dNext = Math.min(jalaliMonthDays(ny, nm), want);
      return (curDays - jd) + dNext;
    }
    function renderWalletSubsPane() {
      reconcileSubsWithTransactions();
      const kpiBox = document.getElementById('subsSummaryKpis');
      const fxBox = document.getElementById('fxRateBar');
      const listBox = document.getElementById('walletSubsInline');
      const selAllBtn = document.getElementById('btnToggleAllSubs');
      const subs = getSubs();
      const selectedSubs = subs.filter(s => !subsExcludedIds.has(s.id));
      const selMonthly = selectedSubs.reduce((sum, s) => sum + subAmountToToman(s), 0);
      const personalSubs = subs.filter(s => !s.companyCovered);
      const personalMonthly = personalSubs.reduce((sum, s) => sum + subAmountToToman(s), 0);
      const hasCompanySubs = subs.some(s => !!s.companyCovered);
      const perLbl = subsCalcPeriod === 12 ? 'سالانه' : 'ماهانه';
      const fx = getFxRates();
      if (selAllBtn) {
        const allSel = subs.length > 0 && selectedSubs.length === subs.length;
        selAllBtn.textContent = allSel ? 'لغو همه' : 'انتخاب همه';
        selAllBtn.style.display = subs.length > 1 ? '' : 'none';
      }
      if (kpiBox) {
        kpiBox.innerHTML =
          '<div class="kpi-card"><div class="kpi-label">انتخابی (' + toFa(selectedSubs.length) + ' از ' + toFa(subs.length) + ')، ' + perLbl + '</div><div class="kpi-val" style="color:var(--danger);">' + maskAmt(fmt(selMonthly * subsCalcPeriod)) + ' <span style="font-size:10px;">تومان</span></div></div>' +
          '<div class="kpi-card"><div class="kpi-label">' + (hasCompanySubs ? ('سهم شخصی تو، ' + perLbl) : ('جمع کل، ' + perLbl)) + '</div><div class="kpi-val" style="color:var(--warn);">' + maskAmt(fmt(personalMonthly * subsCalcPeriod)) + ' <span style="font-size:10px;">تومان</span></div></div>' +
          (getCompanyReceivable() > 0 ? '<div class="kpi-card" style="grid-column:1/-1;"><div class="kpi-label">طلب از شرکت (پرداخت‌شده، هنوز برنگشته)</div><div class="kpi-val" style="color:var(--primary);">' + maskAmt(fmt(getCompanyReceivable())) + ' <span style="font-size:10px;">تومان</span></div></div>' : '');
      }
      if (fxBox) {
        fxBox.innerHTML =
          '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
            '<span>دلار: <strong>' + (fx.usd > 0 ? (fmt(fx.usd) + ' ت') : 'تنظیم‌نشده') + '</strong></span>' +
            '<span>یورو: <strong>' + (fx.eur > 0 ? (fmt(fx.eur) + ' ت') : 'تنظیم‌نشده') + '</strong></span>' +
            (fx.source ? '<span style="font-size:10px;color:var(--muted);">(' + escapeHtml(fx.source) + ')</span>' : '') +
          '</div>' +
          '<div style="display:flex;gap:6px;">' +
            '<button type="button" class="mini-btn" onclick="refreshFxRates(true)">نرخ روز ↻</button>' +
            '<button type="button" class="mini-btn" onclick="openManualFxPrompt()">دستی</button>' +
          '</div>';
      }
      if (listBox) {
        if (!subs.length) {
          listBox.innerHTML = '<div class="card empty-state" style="padding:18px;">هنوز اشتراکی ثبت نکردی (مثلاً اینترنت، باشگاه، فضای ابری ۱۹.۹۹ دلار).</div>';
          return;
        }
        const curM = monthKeyFromDate(todayJalali());
        listBox.innerHTML = '<div class="tx-group-box">' + subs.map(s => {
          const toman = subAmountToToman(s);
          const periodAmt = toman * subsCalcPeriod;
          const isFx = s.currency && s.currency !== 'IRT';
          const me = subMonthEntry(s, curM);
          const st = me ? (me.status === 'personal' || me.status === 'company' ? me.status : ((Number(me.reimbAmount) || 0) > 0 ? 'reimbursed' : 'awaiting')) : '';
          const paidAmt = me ? (Number(me.paidAmount) || toman) : 0;
          const reimbAmt = me ? (Number(me.reimbAmount) || 0) : 0;
          const netCost = Math.max(0, paidAmt - reimbAmt);
          const isSel = !subsExcludedIds.has(s.id);
          const dLeft = daysUntilRenewDay(s.renewDay);
          const renewTxt = dLeft === 0 ? 'تمدید امروز!' : (toFa(dLeft) + ' روز تا تمدید');
          const B = (lbl, fn, col) => '<button type="button" class="mini-btn"' + (col ? ' style="color:' + col + ';"' : '') + ' onclick="' + fn + '(\'' + s.id + '\')">' + lbl + '</button>';
          const BX = (lbl, code) => '<button type="button" class="mini-btn btn-unpaid-red" onclick="' + code + '">' + lbl + '</button>';
          const sid = "'" + s.id + "'";

          let statusPill = '', subDetailLine = '', primaryBtns = '';
          if (!st) {
            subDetailLine = 'روز ' + toFa(s.renewDay || 1) + ' (' + renewTxt + ')' + (s.card ? ('، ' + escapeHtml(s.card)) : '');
            primaryBtns = s.companyCovered
              ? '<div style="display:flex;gap:4px;flex-wrap:wrap;">' +
                  B('شرکت پرداخت کرد', 'markSubCompanyDirectPaid', 'var(--primary)') +
                  '<button type="button" class="mini-btn" style="color:var(--success);" onclick="paySubNow(' + sid + ',\'awaiting\')">من پرداختم، شرکت برمی‌گرداند</button>' +
                  '<button type="button" class="mini-btn" onclick="paySubNow(' + sid + ',\'personal\')">شرکت نمی‌پردازد</button>' +
                '</div>'
              : '<button type="button" class="mini-btn" style="color:var(--success);" onclick="paySubNow(' + sid + ')">پرداخت شد</button>';
          } else if (st === 'company') {
            statusPill = '<span class="sub-reimb-pill">✓ شرکت پرداخت کرد</span>';
            subDetailLine = '<span style="color:var(--primary);font-weight:600;">نه خرج تو، نه درآمد، اثر روی حساب: ۰ ت</span>';
            primaryBtns = BX('لغو', 'undoSubCompanyDirectPaid(' + sid + ')');
          } else if (st === 'awaiting') {
            statusPill = '<span class="sub-partial-pill">منتظر بازپرداخت</span>';
            subDetailLine = 'پرداخت ' + maskAmt(fmt(paidAmt)) + ' ت از ' + escapeHtml(me.paidCard || s.card || '') + '، <span style="color:var(--primary);">طلب از شرکت، خرج تو نیست</span>';
            primaryBtns = '<div style="display:flex;gap:4px;flex-wrap:wrap;">' +
              '<button type="button" class="mini-btn" style="color:var(--primary);" onclick="openReimburseModal(\'sub\',' + sid + ')">بازپرداخت رسید</button>' +
              B('شرکت نمی‌پردازد', 'setSubCompanyRefusedOn') +
              BX('لغو پرداخت', 'unpaySubNow(' + sid + ')') + '</div>';
          } else if (st === 'reimbursed') {
            statusPill = netCost === 0 ? '<span class="sub-reimb-pill">✓ بازپرداخت شد</span>' : '<span class="sub-partial-pill">سهم تو: ' + maskAmt(fmt(netCost)) + ' ت</span>';
            subDetailLine = netCost === 0
              ? '<span style="color:var(--success);font-weight:600;">نه خرج تو، نه درآمد</span>، ' + maskAmt(fmt(reimbAmt)) + ' ت به ' + escapeHtml(me.reimbCard || me.paidCard || s.card || 'کارت') + ' برگشت'
              : 'پرداخت ' + maskAmt(fmt(paidAmt)) + ' ت، بازپرداخت ' + maskAmt(fmt(reimbAmt)) + ' ت، منتظر ' + maskAmt(fmt(netCost)) + ' ت دیگر';
            primaryBtns = '<div style="display:flex;gap:4px;flex-wrap:wrap;">' +
              (netCost > 0 ? '<button type="button" class="mini-btn" style="color:var(--primary);" onclick="openReimburseModal(\'sub\',' + sid + ')">بازپرداخت بقیه</button>' : '') +
              BX('لغو بازپرداخت', 'undoSubReimburse(' + sid + ')') + '</div>';
          } else {
            statusPill = '<span style="font-size:10.5px;color:var(--success);font-weight:700;">✓ پرداخت شد</span>';
            subDetailLine = 'خرج تو: ' + maskAmt(fmt(paidAmt)) + ' ت از ' + escapeHtml(me.paidCard || s.card || '') + (s.companyCovered ? '، شرکت این ماه نپرداخت' : '');
            primaryBtns = '<div style="display:flex;gap:4px;flex-wrap:wrap;">' +
              (s.companyCovered ? B('شرکت بالاخره برمی‌گرداند', 'setSubCompanyRefusedOff', 'var(--primary)') : '') +
              BX('پرداخت نشده', 'unpaySubNow(' + sid + ')') + '</div>';
          }

          return '<div class="row-card fintech-item">' +
            '<div class="fintech-item-top">' +
              '<div class="fintech-item-main">' +
                '<button type="button" class="sub-check-btn' + (isSel ? ' checked' : '') + '" style="margin-top:2px;" onclick="toggleSubSelect(\'' + s.id + '\')" title="محاسبه در جمع انتخابی">' + (isSel ? '✓' : '') + '</button>' +
                '<div class="fintech-item-body">' +
                  '<div class="fintech-item-title-row">' +
                    '<span class="fintech-item-title">' + escapeHtml(s.title) + '</span>' +
                    (isFx ? '<span class="sub-cur-badge">' + escapeHtml(formatSubOrigPrice(s)) + '</span>' : '') +
                    (s.companyCovered ? '<span class="sub-co-tag">شرکتی</span>' : '') +
                    statusPill +
                  '</div>' +
                  '<div class="fintech-item-sub">' + subDetailLine + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="fintech-item-amt" style="color:var(--text);">' + (toman > 0 ? ((isFx ? '≈ ' : '') + maskAmt(fmt(toman)) + ' <span style="font-size:10px;font-weight:500;color:var(--muted);">ت</span>') : '<span style="font-size:11px;color:var(--warn);">نرخ؟</span>') + '</div>' +
            '</div>' +
            '<div class="fintech-item-foot">' +
              '<div class="fintech-item-acts">' + primaryBtns + '</div>' +
              '<div class="fintech-item-acts">' +
                '<button type="button" class="mini-btn" onclick="editSub(\'' + s.id + '\')">ویرایش</button>' +
                '<button type="button" class="mini-btn del" onclick="deleteSub(\'' + s.id + '\')">حذف</button>' +
              '</div>' +
            '</div>' +
          '</div>';
        }).join('') + '</div>';
      }
    }

    function computeDailyAllowance() {
      const p = parseJalaliParts(todayJalali()) || [1405, 1, 1];
      const sc = getSalaryConfig();
      const payDay = sc && sc.payDay >= 1 && sc.payDay <= 30 ? Number(sc.payDay) : 0;
      const mDays = jalaliMonthDays(p[0], p[1]);
      let daysLeft = Math.max(1, mDays - p[2] + 1);
      let targetLbl = 'تا پایان ماه';
      if (payDay > 0) {
        if (payDay > p[2]) daysLeft = payDay - p[2];
        else daysLeft = Math.max(1, (mDays - p[2]) + payDay);
        targetLbl = 'تا حقوق بعدی (روز ' + toFa(payDay) + ')';
      }
      const totalBal = getActiveTotalBalance();
      const spendable = Math.max(0, totalBal - getTotalLockedThisMonth());
      const daily = Math.floor(spendable / daysLeft);
      return { daily: daily, daysLeft: daysLeft, spendable: spendable, targetLbl: targetLbl };
    }
    function renderDailyAllowanceCard() {
      const box = document.getElementById('dailyAllowanceCard');
      if (!box) return;
      const info = computeDailyAllowance();
      box.innerHTML =
        '<div class="daily-allow-card">' +
          '<div>' +
            '<div style="font-size:11.5px;color:var(--muted);margin-bottom:3px;">سهمیه مجاز خرج امروز</div>' +
            '<div style="font-size:20px;font-weight:700;color:var(--success);">' + maskAmt(fmt(info.daily)) + ' <span style="font-size:11px;font-weight:500;">تومان</span></div>' +
            '<div style="font-size:11px;color:var(--muted);margin-top:3px;">' + toFa(info.daysLeft) + ' روز ' + (info.targetLbl || 'تا پایان ماه') + '، از ' + maskAmt(fmt(info.spendable)) + ' ت قابل خرج</div>' +
          '</div>' +
          '<div class="daily-allow-ico"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></div>' +
        '</div>';
    }

    
    // ==================== v39: قرض و دنگ، باکس بلوبانک، لمس کارت، خرج‌های پرتکرار و کپی متن فاکتور ====================
    const DEBTS_KEY = 'cutkif_debts_v1';
    let filterTxBucket = '';

    function getDebts() {
      try { const a = JSON.parse(localStorage.getItem(DEBTS_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
    }
    function saveDebts(arr) {
      try { localStorage.setItem(DEBTS_KEY, JSON.stringify(arr)); } catch (e) {}
      queueCloudExtrasSync('debts', arr);
      if (typeof renderWalletPlanPane === 'function') renderWalletPlanPane();
    }
    function updateDebtCardWrap() {
      const mode = (document.getElementById('debtCardMode') || {}).value || 'apply';
      const type = (document.getElementById('debtType') || {}).value || 'owed_to_me';
      const locked = type === 'owed_by_me' && !!(document.getElementById('debtLocked') && document.getElementById('debtLocked').checked);
      const wrap = document.getElementById('debtCardWrap');
      if (wrap) wrap.style.display = (mode === 'apply' || locked) ? '' : 'none';
    }
    function setDebtType(val) {
      document.getElementById('debtType').value = val;
      document.querySelectorAll('#debtTypePills .pill').forEach(p => p.classList.toggle('active', p.dataset.val === val));
      const lockRow = document.getElementById('debtLockRow');
      const lockChk = document.getElementById('debtLocked');
      if (lockRow) lockRow.style.display = val === 'owed_by_me' ? '' : 'none';
      if (lockChk && val !== 'owed_by_me') lockChk.checked = false;
      const lbl = document.getElementById('debtDueDateLbl');
      if (lbl) lbl.textContent = val === 'owed_by_me' ? 'تاریخ پرداخت بدهی (اختیاری)' : 'تاریخ بازگشت طلب (اختیاری)';
      updateDebtCardWrap();
    }
    function setDebtCardMode(val) {
      document.getElementById('debtCardMode').value = val;
      document.querySelectorAll('#debtCardModePills .pill').forEach(p => p.classList.toggle('active', p.dataset.val === val));
      updateDebtCardWrap();
    }
    function openDebtModal() {
      const sel = document.getElementById('debtCard');
      const accs = getOrderedCards(state.accounts.filter(a => !a.archived));
      if (sel) sel.innerHTML = accs.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + '</option>').join('');
      document.getElementById('debtEditId').value = '';
      document.getElementById('debtPerson').value = '';
      document.getElementById('debtAmount').value = '';
      document.getElementById('debtNotes').value = '';
      const dd = document.getElementById('debtDueDate'); if (dd) dd.value = '';
      const dl = document.getElementById('debtLocked'); if (dl) dl.checked = false;
      setDebtType('owed_to_me');
      setDebtCardMode('apply');
      openSheet('debtSheet');
    }
    function toggleDebtLock(id) {
      const list = getDebts();
      const d = list.find(x => x.id === id);
      if (!d || d.settled || d.type !== 'owed_by_me') return;
      d.locked = !d.locked;
      if (d.locked && !d.card) d.card = resolveActiveCardName('');
      saveDebts(list);
      renderHome();
      renderWalletPlanPane();
      showToast(d.locked ? ('مبلغ بدهی به «' + d.person + '» روی کارت قفل شد') : ('قفل بدهی به «' + d.person + '» برداشته شد'));
    }
    function submitDebt(e) {
      e.preventDefault();
      const type = document.getElementById('debtType').value || 'owed_to_me';
      const person = document.getElementById('debtPerson').value.trim();
      const amount = parseNum(document.getElementById('debtAmount').value);
      const cardMode = document.getElementById('debtCardMode').value || 'apply';
      const locked = type === 'owed_by_me' && !!(document.getElementById('debtLocked') && document.getElementById('debtLocked').checked);
      const selectedCard = (document.getElementById('debtCard') || {}).value || '';
      const card = (cardMode === 'apply' || locked) ? selectedCard : '';
      const dueRaw = (document.getElementById('debtDueDate') || {}).value || '';
      const dueDate = dueRaw.trim() ? normalizeDateStr(dueRaw, true) : '';
      if (dueRaw.trim() && !dueDate) return showToast('فرمت تاریخ سررسید معتبر نیست (YYYY/MM/DD)');
      const notes = document.getElementById('debtNotes').value.trim();
      if (!person || amount <= 0) return;
      const list = getDebts();
      const id = genId('db');
      list.unshift({ id, type, person, amount, card, dueDate, locked, date: todayJalali(), notes, settled: false });
      saveDebts(list);
      closeSheet('debtSheet');
      renderHome();
      renderHomeDueBanner();
      if (cardMode === 'apply' && card) {
        const isLend = type === 'owed_to_me';
        enqueueOp('addTransaction', {
          id: genId('tx'), date: todayJalali(),
          type: isLend ? 'هزینه' : 'درآمد',
          category: 'قرض و دنگ',
          fromAccount: isLend ? card : '',
          toAccount: isLend ? '' : card,
          client: '', amount: amount,
          notes: (isLend ? 'قرض به ' : 'قرض از ') + person + (notes ? ('، ' + notes) : '')
        }, 'قرض ثبت و موجودی کارت ' + card + ' بروزرسانی شد');
      } else {
        showToast('قرض ثبت شد (بدون تغییر در موجودی کارت)');
      }
    }
    function settleDebt(id, preferredCard) {
      const list = getDebts();
      const d = list.find(x => x.id === id);
      if (!d || d.settled) return;
      const accs = getOrderedCards(state.accounts.filter(a => !a.archived));
      const card = preferredCard || d.card || (accs[0] ? accs[0].name : '');
      d.settled = true;
      d.locked = false;
      d.settledDate = todayJalali();
      saveDebts(list);
      const rems = getReminders();
      let rCh = false;
      rems.forEach(r => { if (!r.done && r.linkedDebtId === d.id) { r.done = true; rCh = true; } });
      if (rCh) { saveReminders(rems); renderReminders(); }
      renderHomeDueBanner();
      if (card) {
        const isLend = d.type === 'owed_to_me';
        enqueueOp('addTransaction', {
          id: genId('tx'), date: todayJalali(),
          type: isLend ? 'درآمد' : 'هزینه',
          category: 'قرض و دنگ',
          fromAccount: isLend ? '' : card,
          toAccount: isLend ? card : '',
          client: '', amount: d.amount,
          notes: (isLend ? 'تسویه طلب از ' : 'بازپرداخت بدهی به ') + d.person
        }, 'تسویه شد و ' + fmt(d.amount) + ' ت روی کارت ' + card + ' اعمال شد');
      } else {
        showToast('قرض تسویه شد ✓');
      }
    }
    function deleteDebt(id) {
      saveDebts(getDebts().filter(x => x.id !== id));
      const rems = getReminders();
      if (rems.some(r => r.linkedDebtId === id && !r.done)) saveReminders(rems.map(r => (r.linkedDebtId === id && !r.done) ? Object.assign({}, r, { done: true }) : r));
      renderHome();
      renderHomeDueBanner();
      showToast('مورد قرض حذف شد');
    }

    function setGoalMode(mode) {
      const m = mode === 'box' ? 'box' : 'card';
      const inp = document.getElementById('goalMode'); if (inp) inp.value = m;
      document.querySelectorAll('#goalModePills .pill').forEach(p => p.classList.toggle('active', p.dataset.val === m));
      const cWrap = document.getElementById('goalCardWrap'); if (cWrap) cWrap.style.display = m === 'card' ? '' : 'none';
      const bWrap = document.getElementById('goalBoxSavedWrap'); if (bWrap) bWrap.style.display = m === 'box' ? '' : 'none';
      const lRow = document.getElementById('goalLockRow');
      const lChk = document.getElementById('goalLocked');
      if (lRow) lRow.style.display = m === 'card' ? '' : 'none';
      if (lChk && m === 'box') lChk.checked = false;
      updateGoalLockAmtWrap();
    }
    function updateGoalLockAmtWrap() {
      const w = document.getElementById('goalLockAmtWrap');
      const c = document.getElementById('goalLocked');
      const m = (document.getElementById('goalMode') || {}).value || 'card';
      if (w) w.style.display = (c && c.checked && m !== 'box') ? '' : 'none';
    }
    function toggleGoalLock(id) {
      const list = getGoals();
      const g = list.find(x => x.id === id);
      if (!g || g.mode === 'box') return;
      g.locked = !g.locked;
      saveGoals(list);
      renderGoalsList();
      renderHome();
      showToast(g.locked ? ('هدف «' + g.title + '» روی کارت قفل شد') : ('قفل هدف «' + g.title + '» برداشته شد'));
    }
    function adjustGoalBox(id, sign) {
      const list = getGoals();
      const g = list.find(x => x.id === id);
      if (!g) return;
      const raw = prompt(sign > 0 ? ('مبلغ واریز به باکس «' + g.title + '» (تومان):') : ('مبلغ برداشت از باکس «' + g.title + '» (تومان):'));
      if (raw === null) return;
      const amt = parseNum(raw);
      if (amt <= 0) return;
      g.savedAmount = Math.max(0, (Number(g.savedAmount) || 0) + (sign * amt));
      saveGoals(list);
      renderGoalsList();
      showToast(sign > 0 ? (fmt(amt) + ' ت به باکس «' + g.title + '» اضافه شد') : (fmt(amt) + ' ت از باکس «' + g.title + '» کم شد'));
    }

    function openCardTransactions(cardName) {
      switchView('wallet');
      setWalletSubTab('tx');
      const sel = document.getElementById('filterTxAccount');
      if (sel) sel.value = cardName;
      filterTxCategory = '';
      filterTxBucket = '';
      resetTxPage();
      renderWallet();
    }
    function clearCardFilter() {
      const sel = document.getElementById('filterTxAccount');
      if (sel) sel.value = '';
      resetTxPage();
      renderWallet();
    }
    function renderWalletCardFilterBanner(accName) {
      const el = document.getElementById('walletCardFilterBanner');
      if (!el) return;
      if (!accName) { el.style.display = 'none'; el.innerHTML = ''; return; }
      const acc = state.accounts.find(a => a.name === accName);
      if (!acc) { el.style.display = 'none'; return; }
      el.style.display = 'flex';
      el.className = 'card-filter-banner';
      const safeNum = cardDigits(acc.cardNumber);
      el.innerHTML =
        '<div style="min-width:0;">' +
          '<div style="font-size:12.5px;font-weight:700;">کارت ' + escapeHtml(acc.name) + '، ' + maskAmt(fmtSigned(acc.currentBalance)) + ' ت</div>' +
          (safeNum.length >= 4 ? '<div style="font-size:11px;color:var(--muted);direction:ltr;text-align:right;margin-top:2px;">•••• ' + safeNum.slice(-4) + '</div>' : '') +
        '</div>' +
        '<div style="display:flex;gap:5px;flex-shrink:0;">' +
          (safeNum.length >= 4 ? '<button type="button" class="mini-btn" style="color:var(--primary);" onclick="copyText(\'' + safeNum + '\', \'شماره کارت کپی شد\')">کپی شماره کارت</button>' : '') +
          '<button type="button" class="mini-btn" onclick="clearCardFilter()">همه ×</button>' +
        '</div>';
    }

    function setTxFilterBucket(bucket) {
      filterTxCategory = '';
      filterTxBucket = bucket || '';
      resetTxPage();
      setWalletSubTab('tx');
      renderWallet();
    }
    function clearTxCategoryAndBucket() {
      filterTxCategory = '';
      filterTxBucket = '';
      resetTxPage();
      renderWallet();
    }

    function getTopFrequentExpenses() {
      const freq = {};
      (state.transactions || []).forEach(t => {
        if (t.type !== 'هزینه' || t.category === 'قرض و دنگ') return;
        const lbl = normFa(t.notes || '').trim();
        if (!lbl || lbl.length < 2) return;
        if (!freq[lbl]) freq[lbl] = { count: 0, amount: t.amount, category: t.category, account: t.fromAccount, label: lbl };
        freq[lbl].count++;
      });
      return Object.values(freq).sort((a, b) => b.count - a.count).slice(0, 3);
    }
    function renderFreqChips(containerId, targetMode) {
      const box = document.getElementById(containerId);
      if (!box) return;
      const top3 = getTopFrequentExpenses();
      if (!top3.length) { box.style.display = 'none'; box.innerHTML = ''; return; }
      box.style.display = 'flex';
      box.innerHTML = top3.map((f, i) => {
        const txt = escapeHtml(f.label) + ' (' + fmt(f.amount) + ')';
        return '<button type="button" class="freq-chip" onclick="applyFreqChip(' + i + ', \'' + targetMode + '\')">' + txt + '</button>';
      }).join('');
    }
    function applyFreqChip(idx, targetMode) {
      const top3 = getTopFrequentExpenses();
      const f = top3[idx];
      if (!f) return;
      if (targetMode === 'voice') {
        const txt = f.amount + ' تومن از ' + (f.account || 'بلو') + ' بابت ' + f.label;
        document.getElementById('aiInputText').value = txt;
        runAiParse(false);
      } else {
        setTxType('هزینه', f.category);
        if (f.account) document.getElementById('txAccount').value = f.account;
        setMoneyInput('txAmount', f.amount);
        document.getElementById('txNotes').value = f.label;
      }
    }

    function copyInvoicePlainText() {
      const c = state.clients.find(x => x.id === (activeInvoiceClientId || activeClientId));
      if (!c) return;
      const period = document.getElementById('invPeriod').value;
      const showPending = document.getElementById('invShowPending').checked;
      // همان محاسبه بوم فاکتور: مانده قبلی + کارکرد دوره − دریافتی دوره
      const allWorks = state.workItems.filter(w => w.client === c.name);
      const allPays = state.payments.filter(p => p.client === c.name);
      let ws = allWorks.filter(w => w.status !== 'لغو شده'), ps = allPays, priorBalance = 0;
      if (period) {
        ws = ws.filter(w => monthKeyFromDate(w.date) === period);
        ps = allPays.filter(p => monthKeyFromDate(p.date) === period);
        const priorBilled = allWorks.filter(w => { const mk = monthKeyFromDate(w.date); return mk && mk < period && (w.status === 'تحویل شده' || w.status === 'انجام شده'); }).reduce((s, w) => s + w.amount, 0);
        const priorPaid = allPays.filter(p => { const mk = monthKeyFromDate(p.date); return mk && mk < period; }).reduce((s, p) => s + p.amount, 0);
        priorBalance = priorBilled - priorPaid;
      }
      const billed = ws.filter(w => w.status === 'تحویل شده' || w.status === 'انجام شده');
      const periodBilledTotal = billed.reduce((s, w) => s + w.amount, 0);
      const periodPaidTotal = ps.reduce((s, p) => s + p.amount, 0);
      const finalTotalBalance = priorBalance + periodBilledTotal - periodPaidTotal;
      const lines = ['صورت‌حساب ' + getInvoiceBrandName() + ' — ' + c.name + (period ? (' (' + formatMonthLabel(period) + ')') : '')];
      if (period && priorBalance !== 0) lines.push('مانده از قبل: ' + fmt(priorBalance) + ' تومان');
      billed.forEach((w, i) => lines.push(toFa(i + 1) + '. ' + w.title + ' — ' + fmt(w.amount) + ' تومان'));
      if (showPending) {
        ws.filter(w => w.status !== 'تحویل شده' && w.status !== 'انجام شده').forEach(w => lines.push('• در جریان: ' + w.title));
      }
      if (period && periodPaidTotal > 0) lines.push('دریافتی این دوره: ' + fmt(periodPaidTotal) + ' تومان');
      lines.push('مانده قابل پرداخت: ' + fmt(Math.max(0, finalTotalBalance)) + ' تومان');
      const mode = (document.getElementById('invCardMode') || {}).value || 'none';
      if (mode === 'saved') {
        const selVal = (document.getElementById('invSavedCardSelect') || {}).value || '';
        if (selVal && !selVal.includes('هنوز شماره کارتی')) lines.push('شماره کارت: ' + selVal);
      } else if (mode === 'manual') {
        const manVal = (document.getElementById('invCardManual') || {}).value || '';
        if (manVal) lines.push('شماره کارت: ' + manVal);
      }
      copyText(lines.join('\n'), 'متن آماده صورت‌حساب کپی شد');
    }

    function reconcileSubsWithTransactions() {
      if (!state || !Array.isArray(state.transactions)) return;
      // تا وقتی داده سرور نرسیده، چیزی را «حذف‌شده» فرض نکن (ولی حذف واقعی آخرین تراکنش باید اعمال شود)
      if (!state.transactions.length && !isTxDataReady()) return;
      const list = getSubs();
      const byId = {};
      state.transactions.forEach(t => { byId[t.id] = t; });
      let changed = false;
      list.forEach(sub => {
        const h = getSubHistory(sub);
        const before = JSON.stringify(h);
        Object.keys(h).forEach(ym => {
          const e = Object.assign({}, SUB_MONTH_BLANK, h[ym]);
          if (e.status !== 'company' && e.paidTxId && !byId[e.paidTxId]) { delete h[ym]; return; }
          if (e.paidTxId && byId[e.paidTxId]) e.paidAmount = Number(byId[e.paidTxId].amount) || 0;
          const alive = (e.reimbTxIds || []).filter(id => byId[id]);
          e.reimbTxIds = alive;
          e.reimbAmount = alive.reduce((a, id) => a + (Number(byId[id].amount) || 0), 0);
          if (e.status === 'reimbursed' && !alive.length) e.status = sub.companyCovered ? 'awaiting' : 'personal';
          h[ym] = e;
        });
        if (JSON.stringify(h) !== before || !sub.history) {
          sub.history = h;
          subSyncLegacy(sub);
          changed = true;
        }
      });
      if (changed) {
        try { localStorage.setItem(SUBS_KEY, JSON.stringify(list)); } catch (e) {}
        queueCloudExtrasSync('subscriptions', list);
      }
    }

    let activeWalletSubTab = 'tx';
    let filterTxCategory = '';

    function setSafeModeExplicit(on) {
      try { localStorage.setItem('cutkif_safe_mode', on ? '1' : '0'); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      const sw = document.getElementById('swSafeMode');
      if (sw) sw.classList.toggle('on', on);
      renderHome();
    }

    function setWalletSubTab(tab) {
      activeWalletSubTab = tab || 'tx';
      ['tx', 'plan', 'subs', 'report'].forEach(t => {
        const cap = t.charAt(0).toUpperCase() + t.slice(1);
        const btn = document.getElementById('segWallet' + cap);
        const pane = document.getElementById('walletPane' + cap);
        if (btn) btn.classList.toggle('active', t === activeWalletSubTab);
        if (pane) pane.style.display = (t === activeWalletSubTab) ? '' : 'none';
      });
      if (activeWalletSubTab === 'plan') renderWalletPlanPane();
      if (activeWalletSubTab === 'subs') {
        renderWalletSubsPane();
        const fx = getFxRates();
        if (!fx.usd && !fx.eur && navigator.onLine && config.apiUrl) refreshFxRates(false);
      }
      if (activeWalletSubTab === 'report') renderDailyAllowanceCard();
    }

    function setTxFilterCategory(cat) {
      filterTxCategory = cat || '';
      resetTxPage();
      setWalletSubTab('tx');
      renderWallet();
    }

    function renderWalletPlanPane() {
      const gBox = document.getElementById('walletGoalsInline');
      const lBox = document.getElementById('walletLockedInline');
      if (gBox) {
        const goals = getGoals();
        if (!goals.length) {
          gBox.innerHTML = '<div class="card empty-state" style="padding:16px;">هنوز هدفی نساختی (مثلاً خرید لپ‌تاپ ۵۰ میلیون متصل به کارت پس‌انداز).</div>';
        } else {
          const remByCard = {};
          state.accounts.forEach(a => { remByCard[a.name] = Math.max(0, (a.currentBalance || 0) - getBaseLockedForCard(a.name)); });
          gBox.innerHTML = goals.map(g => {
            const target = Math.max(1, Number(g.target) || 1);
            const isBox = g.mode === 'box';
            let alloc = 0;
            if (isBox) {
              alloc = Math.min(target, Math.max(0, Number(g.savedAmount) || 0));
            } else {
              const avail = remByCard[g.card] || 0;
              alloc = Math.min(avail, target);
              remByCard[g.card] = Math.max(0, avail - alloc);
            }
            const pct = Math.min(100, Math.round((alloc / target) * 100));
            const left = Math.max(0, target - alloc);
            return '<div class="goal-card">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
                '<div><div style="font-size:13.5px;font-weight:700;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' + escapeHtml(g.title) + (!isBox && g.locked ? '<span class="sub-partial-pill">قفل: ' + maskAmt(fmtCompact(goalLockWant(g))) + ' ت</span>' : '') + '</div><div style="font-size:11px;color:var(--muted);">' + (isBox ? 'باکس بلوبانک (مبلغ جداگانه)' : ('متصل به کارت ' + escapeHtml(g.card))) + '</div></div>' +
                '<div style="display:flex;align-items:center;gap:5px;"><span style="font-size:12px;font-weight:700;color:var(--primary);">' + toFa(pct) + '٪</span>' + (!isBox ? '<button type="button" class="mini-btn" onclick="toggleGoalLock(\'' + g.id + '\')">' + (g.locked ? 'باز کردن قفل' : 'قفل') + '</button>' : '') + '<button type="button" class="mini-btn" onclick="editGoal(\'' + g.id + '\')">ویرایش</button><button type="button" class="mini-btn" onclick="deleteGoal(\'' + g.id + '\')">حذف</button></div>' +
              '</div>' +
              '<div class="goal-bar-track"><div class="goal-bar-fill" style="width:' + pct + '%"></div></div>' +
              '<div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--muted);">' +
                '<span>جمع‌شده: ' + maskAmt(fmt(alloc)) + ' ت</span>' +
                (isBox ? '<div style="display:flex;gap:4px;"><button type="button" class="mini-btn" style="color:var(--success);" onclick="adjustGoalBox(\'' + g.id + '\', 1)">+ واریز</button><button type="button" class="mini-btn" onclick="adjustGoalBox(\'' + g.id + '\', -1)">− برداشت</button></div>' : ('<span>' + (left > 0 ? ('مانده: ' + maskAmt(fmt(left)) + ' ت') : 'تکمیل شد ✓') + '</span>')) +
              '</div>' +
            '</div>';
          }).join('');
        }
      }
      if (lBox) {
        reconcileLockedBillsWithTransactions();
        const bills = getLockedBills();
        const curM = monthKeyFromDate(todayJalali());
        if (!bills.length) {
          lBox.innerHTML = '<div class="card empty-state" style="padding:16px;">هنوز مبلغ قفل‌شده‌ای ثبت نشده (مثلاً قسط وام یا دارو).</div>';
        } else {
          lBox.innerHTML = '<div class="tx-group-box">' + bills.map(b => {
            const dueInf = billDueInfo(b);
            const paid = dueInf.paid;
            const isLocked = b.locked !== false;
            const accObj = state.accounts.find(a => !a.archived && a.name === b.card);
            const accBal = accObj ? Math.max(0, accObj.currentBalance || 0) : 0;
            const deficit = (!paid && isLocked && b.amount > accBal) ? (b.amount - accBal) : 0;
            return '<div class="row-card fintech-item">' +
              '<div class="fintech-item-top">' +
                '<div class="fintech-item-body">' +
                  '<div class="fintech-item-title-row">' +
                    '<span class="fintech-item-title">' + escapeHtml(b.title) + '</span>' +
                    (paid ? '<span class="sub-reimb-pill">✓ پرداخت شد</span>' : (isLocked ? '<span class="sub-partial-pill">قفل روی کارت</span>' : '<span class="sub-co-tag">فقط یادآور</span>')) +
                  '</div>' +
                  '<div class="fintech-item-sub">کارت ' + escapeHtml(b.card) + '، <span style="' + (!paid && dueInf.daysLeft < 0 ? 'color:var(--danger);font-weight:700;' : '') + '">' + billDueTag(dueInf) + '</span>' + (deficit > 0 ? ('، <span style="color:var(--danger);font-weight:700;">کسری کارت: ' + maskAmt(fmt(deficit)) + ' ت</span>') : '') + '</div>' +
                '</div>' +
                '<div class="fintech-item-amt" style="color:' + (paid ? 'var(--success)' : 'var(--warn)') + ';">' + maskAmt(fmt(b.amount)) + ' <span style="font-size:10px;font-weight:500;color:var(--muted);">ت</span></div>' +
              '</div>' +
              '<div class="fintech-item-foot">' +
                '<div class="fintech-item-acts">' +
                  (!paid ? '<button type="button" class="mini-btn" style="color:var(--success);border-color:rgba(34,197,94,0.35);" onclick="payLockedBill(\'' + b.id + '\')">پرداخت شد</button>' : '<button type="button" class="mini-btn btn-unpaid-red" onclick="unpayLockedBill(\'' + b.id + '\')">پرداخت نشده</button>') +
                  (!paid ? '<button type="button" class="mini-btn" onclick="toggleLockedBillLock(\'' + b.id + '\')">' + (isLocked ? 'برداشتن قفل' : 'قفل روی کارت') + '</button>' : '') +
                '</div>' +
                '<div class="fintech-item-acts">' +
                  '<button type="button" class="mini-btn" onclick="editLockedBill(\'' + b.id + '\')">ویرایش</button>' +
                  '<button type="button" class="mini-btn del" onclick="deleteLockedBill(\'' + b.id + '\')">حذف</button>' +
                '</div>' +
              '</div>' +
            '</div>';
          }).join('') + '</div>';
        }
      }
    
      const dBox = document.getElementById('walletDebtsInline');
      if (dBox) {
        const debts = getDebts().filter(d => !d.settled);
        if (!debts.length) {
          dBox.innerHTML = '<div class="card empty-state" style="padding:14px;">قرض یا دنگ بازی نداری ✓</div>';
        } else {
          dBox.innerHTML = '<div class="tx-group-box">' + debts.map(d => {
            const isLend = d.type === 'owed_to_me';
            return '<div class="row-card fintech-item">' +
              '<div class="fintech-item-top">' +
                '<div class="fintech-item-body">' +
                  '<div class="fintech-item-title-row">' +
                    '<span class="fintech-item-title">' + (isLend ? 'طلب از ' : 'بدهی به ') + escapeHtml(d.person) + '</span>' +
                    (!isLend && d.locked ? '<span class="sub-partial-pill">قفل روی کارت</span>' : '') +
                  '</div>' +
                  (d.notes || d.card || d.dueDate ? '<div class="fintech-item-sub">' + [d.card ? ('کارت ' + escapeHtml(d.card)) : '', d.dueDate ? ('سررسید ' + toFa(d.dueDate)) : '', d.notes ? escapeHtml(d.notes) : ''].filter(Boolean).join('، ') + '</div>' : '') +
                '</div>' +
                '<div class="fintech-item-amt" style="color:' + (isLend ? 'var(--success)' : 'var(--danger)') + ';">' + maskAmt(fmt(d.amount)) + ' <span style="font-size:10px;font-weight:500;color:var(--muted);">ت</span></div>' +
              '</div>' +
              '<div class="fintech-item-foot">' +
                '<div class="fintech-item-acts">' +
                  '<button type="button" class="mini-btn" style="color:var(--success);border-color:rgba(34,197,94,0.35);" onclick="settleDebt(\'' + d.id + '\')">تسویه شد</button>' +
                  (!isLend ? '<button type="button" class="mini-btn" onclick="toggleDebtLock(\'' + d.id + '\')">' + (d.locked ? 'برداشتن قفل' : 'قفل روی کارت') + '</button>' : '') +
                '</div>' +
                '<div class="fintech-item-acts">' +
                  '<button type="button" class="mini-btn del" onclick="deleteDebt(\'' + d.id + '\')">حذف</button>' +
                '</div>' +
              '</div>' +
            '</div>';
          }).join('') + '</div>';
        }
      }
    }
    function renderTasksTodayFocus() {
      const box = document.getElementById('tasksTodayFocus');
      if (!box) return;
      const items = [];
      (state.workItems || []).forEach(w => {
        if (w.status === 'تحویل شده' || !w.dueDate) return;
        const diff = daysUntilJalali(w.dueDate);
        if (diff <= 1) {
          items.push({
            diff: diff,
            title: w.title + ' (' + w.client + ')',
            tag: diff < 0 ? ('عقب‌افتاده ' + toFa(Math.abs(diff)) + ' روز') : (diff === 0 ? 'تحویل امروز' : 'تحویل فردا'),
            cls: diff < 0 ? 'late' : (diff === 0 ? 'today' : 'soon'),
            onClick: "openEditWork('" + w.id + "')"
          });
        }
      });
      getLockedBills().forEach(b => {
        const inf = billDueInfo(b);
        if (inf.paid || inf.daysLeft > 1) return;
        const diff = inf.daysLeft;
        items.push({
          diff: diff,
          title: b.title + (b.amount > 0 ? ('، ' + maskAmt(fmt(b.amount)) + ' ت') : ''),
          tag: diff < 0 ? ('گذشته ' + toFa(Math.abs(diff)) + ' روز') : (diff === 0 ? 'امروز' : 'فردا'),
          cls: diff < 0 ? 'late' : (diff === 0 ? 'today' : 'soon'),
          onClick: "setTasksSubTab('reminders')"
        });
      });
      getDebts().forEach(d => {
        if (d.settled || !d.dueDate) return;
        const diff = daysUntilJalali(d.dueDate);
        if (diff > 1) return;
        items.push({
          diff: diff,
          title: debtDueTitle(d) + (d.amount > 0 ? ('، ' + maskAmt(fmt(d.amount)) + ' ت') : ''),
          tag: diff < 0 ? ('گذشته ' + toFa(Math.abs(diff)) + ' روز') : (diff === 0 ? 'امروز' : 'فردا'),
          cls: diff < 0 ? 'late' : (diff === 0 ? 'today' : 'soon'),
          onClick: "setTasksSubTab('reminders')"
        });
      });
      (getReminders() || []).forEach(r => {
        if (r.done || !r.dueDate || remMergedIntoBill(r)) return;
        const diff = daysUntilJalali(r.dueDate);
        if (diff <= 1) {
          items.push({
            diff: diff,
            title: r.title + (r.amount > 0 ? ('، ' + maskAmt(fmt(r.amount)) + ' ت') : ''),
            tag: diff < 0 ? ('گذشته ' + toFa(Math.abs(diff)) + ' روز') : (diff === 0 ? 'امروز' : 'فردا'),
            cls: diff < 0 ? 'late' : (diff === 0 ? 'today' : 'soon'),
            onClick: "setTasksSubTab('reminders')"
          });
        }
      });
      items.sort((a, b) => a.diff - b.diff);
      if (!items.length) {
        box.innerHTML = '<div class="today-focus-card" style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;"><span style="font-size:12px;font-weight:700;">اولویت امروز</span><span style="font-size:11.5px;color:var(--success);font-weight:600;">کار فوری یا قسطی برای امروز نداری ✓</span></div>';
        return;
      }
      box.innerHTML = '<div class="today-focus-card">' +
        '<div class="today-focus-head"><span>اولویت امروز و فردا</span><span style="font-size:11px;color:var(--muted);">' + toFa(items.length) + ' مورد</span></div>' +
        items.slice(0, 5).map(it =>
          '<div class="today-focus-item" style="cursor:pointer;" onclick="' + it.onClick + '">' +
            '<span style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(it.title) + '</span>' +
            '<span class="today-focus-pill ' + it.cls + '">' + it.tag + '</span>' +
          '</div>'
        ).join('') +
      '</div>';
    }

    function renderGroupedTxHtml(txList, withActions) {
      if (!txList.length) return '';
      const today = todayJalali();
      const yest = shiftJalaliDate(today, -1);
      const groups = [];
      const map = {};
      txList.forEach(t => {
        const key = t.date || 'بدون تاریخ';
        if (!map[key]) { map[key] = []; groups.push(key); }
        map[key].push(t);
      });
      const dayNum = d => jalaliToApproxDays(d) || -1;
      groups.sort((x, y) => dayNum(y) - dayNum(x));
      return groups.map(d => {
        const arr = map[d];
        let inc = 0, exp = 0;
        arr.forEach(t => {
          const amt = Number(t.amount) || 0;
          if (t.type === 'هزینه') {
            if (t.category !== 'قرض و دنگ') exp += Math.max(0, amt - companyCoveredAmount(t));
          } else if (t.type === 'درآمد') {
            const co = getCompanyLinkInfo(t);
            if (!isReimbursementTx(t) && t.category !== 'قرض و دنگ' && !(co && co.role === 'reimb')) inc += amt - incomeLiabilityOf(t);
          }
        });
        const lbl = d === today ? 'امروز' : (d === yest ? 'دیروز' : dayLabelFa(d));
        const net = (inc > 0 ? '<span class="dn-inc">+' + maskAmt(fmt(inc)) + '</span>' : '') + (exp > 0 ? '<span class="dn-exp">−' + maskAmt(fmt(exp)) + '</span>' : '');
        return '<div class="tx-group-date"><span><span class="tx-day-lbl">' + lbl + '</span><span class="tx-day-cnt">' + toFa(arr.length) + ' مورد</span></span><span class="tx-day-net">' + net + '</span></div>' +
          '<div class="tx-group-box">' + arr.map(t => renderTxCardHtml(t, withActions)).join('') + '</div>';
      }).join('');
    }

    
    // ==================== تاریخ امروز هدر و تقویم ماهانه شمسی ====================
    const JALALI_WEEKDAYS = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'];
    let mcalYear = 1405, mcalMonth = 1, mcalSelectedDay = 1;

    function getTodayPersianDisplay() {
      const tStr = todayJalali();
      const p = parseJalaliParts(tStr) || [1405, 1, 1];
      const [gy, gm, gd] = jalaliToGregorian(p[0], p[1], p[2]);
      const wd = JALALI_WEEKDAYS[new Date(gy, gm - 1, gd).getDay()] || '';
      const mName = JALALI_MONTHS[p[1] - 1] || '';
      return {
        short: wd + '، ' + toFa(p[2]) + ' ' + mName,
        full: wd + ' ' + toFa(p[2]) + ' ' + mName + ' ' + toFa(p[0])
      };
    }

    function renderHeaderTodayDate() {
      const el = document.getElementById('headerTodayDate');
      if (el) el.textContent = getTodayPersianDisplay().short.replace('، ', ' ');
    }

    function openMiniCalSheet() {
      const p = parseJalaliParts(todayJalali()) || [1405, 1, 1];
      mcalYear = p[0]; mcalMonth = p[1]; mcalSelectedDay = p[2];
      renderMiniCal();
      openSheet('miniCalSheet');
    }

    function stepMiniCalMonth(delta) {
      mcalMonth += delta;
      if (mcalMonth > 12) { mcalMonth = 1; mcalYear++; }
      else if (mcalMonth < 1) { mcalMonth = 12; mcalYear--; }
      mcalSelectedDay = 1;
      renderMiniCal();
    }

    function jumpMiniCalToday() {
      const p = parseJalaliParts(todayJalali()) || [1405, 1, 1];
      mcalYear = p[0]; mcalMonth = p[1]; mcalSelectedDay = p[2];
      renderMiniCal();
    }

    function selectMiniCalDay(day) {
      mcalSelectedDay = day;
      renderMiniCal();
    }

    function pad2(n) { return String(n).padStart(2, '0'); }

    function getMiniCalEventsForDay(jy, jm, jd) {
      const dStr = jy + '/' + pad2(jm) + '/' + pad2(jd);
      const bills = [];
      const calYm = jy + '/' + pad2(jm);
      const mDays = jalaliMonthDays(jy, jm);
      getLockedBills().forEach(b => {
        if (Math.min(mDays, Math.max(1, Number(b.payDay || b.dueDay) || 15)) === jd) {
          const isPaid = isBillPaid(b, calYm);
          const kLbl = isPaid ? '✓ قسط پرداخت‌شده' : (b.locked === false ? 'یادآور قسط' : 'قفل‌شده');
          bills.push({ kind: kLbl, isPaid: isPaid, isCompany: false, title: b.title + ' (' + b.card + ')', amount: b.amount });
        }
      });
      getSubs().filter(s => s.active !== false).forEach(s => {
        if (Math.min(mDays, Math.max(1, Number(s.renewDay) || 1)) === jd) bills.push({ kind: s.companyCovered ? 'اشتراک شرکتی' : 'اشتراک', isCompany: !!s.companyCovered, title: s.title + (s.currency !== 'IRT' ? ('، ' + formatSubOrigPrice(s)) : ''), amount: s.companyCovered ? 0 : subAmountToToman(s) });
      });
      const tasks = [];
      (state.workItems || []).forEach(w => {
        if (w.dueDate === dStr && w.status !== 'تحویل شده' && w.status !== 'انجام شده' && w.status !== 'لغو شده') {
          tasks.push({ kind: 'تحویل کار', title: w.title + ' (' + w.client + ')', amount: w.amount || 0 });
        }
      });
      getReminders().forEach(r => {
        if (r.dueDate === dStr && !r.done && !remMergedIntoBill(r)) tasks.push({ kind: 'یادآور', title: r.title, amount: r.amount || 0 });
      });
      getDebts().filter(d => !d.settled && d.dueDate === dStr).forEach(d => {
        tasks.push({ kind: d.type === 'owed_to_me' ? 'طلب' : 'بدهی', title: (d.type === 'owed_to_me' ? 'طلب از ' : 'بدهی به ') + d.person, amount: d.amount || 0 });
      });
      const txs = (state.transactions || []).filter(t => t.date === dStr);
      return { bills, tasks, txs };
    }

    function renderMiniCal() {
      const titleEl = document.getElementById('mcalMonthTitle');
      const gridEl = document.getElementById('mcalGrid');
      const detEl = document.getElementById('mcalDayDetails');
      if (!gridEl) return;
      if (titleEl) titleEl.textContent = (JALALI_MONTHS[mcalMonth - 1] || '') + ' ' + toFa(mcalYear);

      const todayP = parseJalaliParts(todayJalali()) || [0, 0, 0];
      const totalDays = jalaliMonthDays(mcalYear, mcalMonth);
      const [gy1, gm1, gd1] = jalaliToGregorian(mcalYear, mcalMonth, 1);
      // شنبه = 0 ... جمعه = 6
      const startOffset = (new Date(gy1, gm1 - 1, gd1).getDay() + 1) % 7;

      const wkHeaders = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'].map(w => '<div class="mcal-wk">' + w + '</div>').join('');
      let cells = '';
      for (let i = 0; i < startOffset; i++) cells += '<div class="mcal-cell empty"></div>';
      for (let d = 1; d <= totalDays; d++) {
        const ev = getMiniCalEventsForDay(mcalYear, mcalMonth, d);
        const isToday = (mcalYear === todayP[0] && mcalMonth === todayP[1] && d === todayP[2]);
        const isSel = (d === mcalSelectedDay);
        const dots =
          (ev.bills.length ? '<span class="mcal-dot bill"></span>' : '') +
          (ev.tasks.length ? '<span class="mcal-dot task"></span>' : '') +
          (ev.txs.length ? '<span class="mcal-dot tx"></span>' : '');
        cells += '<button type="button" class="mcal-cell' + (isToday ? ' today' : '') + (isSel ? ' selected' : '') + '" onclick="selectMiniCalDay(' + d + ')"><span>' + toFa(d) + '</span><span class="mcal-dots">' + dots + '</span></button>';
      }
      gridEl.innerHTML = wkHeaders + cells;

      if (detEl) {
        const selEv = getMiniCalEventsForDay(mcalYear, mcalMonth, mcalSelectedDay);
        const selTitle = toFa(mcalSelectedDay) + ' ' + (JALALI_MONTHS[mcalMonth - 1] || '') + ' ' + toFa(mcalYear);
        const rows = [];
        const mcalRow = (badgeTxt, badgeCol, titleTxt, amtHtml) => (
          '<div class="row-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 12px;">' +
            '<div class="mcal-ev-main">' +
              '<span class="mcal-ev-badge" style="color:' + badgeCol + ';">' + escapeHtml(badgeTxt) + '</span> ' +
              '<span class="mcal-ev-title">' + escapeHtml(titleTxt) + '</span>' +
            '</div>' +
            (amtHtml || '') +
          '</div>'
        );
        selEv.bills.forEach(b => rows.push(mcalRow(
          b.kind,
          b.isPaid ? 'var(--success)' : (b.isCompany ? 'var(--primary)' : 'var(--danger)'),
          b.title,
          '<strong style="font-size:12px;white-space:nowrap;' + ((b.isCompany || b.isPaid) ? 'color:var(--muted);' : '') + '">' + (b.isCompany ? 'سهم تو: ۰ ت' : (maskAmt(fmt(b.amount)) + ' ت')) + '</strong>'
        )));
        selEv.tasks.forEach(tk => rows.push(mcalRow(
          tk.kind,
          'var(--warn)',
          tk.title,
          tk.amount ? '<strong style="font-size:12px;white-space:nowrap;">' + maskAmt(fmt(tk.amount)) + ' ت</strong>' : ''
        )));
        const zeroAmt = '<strong style="font-size:12px;white-space:nowrap;color:var(--muted);">۰ ت</strong>';
        selEv.txs.forEach(tx => {
          const link = getCompanyLinkInfo(tx);
          if (link && link.role === 'paid') {
            if (link.status === 'reimbursed' && link.covered >= tx.amount) {
              rows.push(mcalRow('تسویه شرکتی', 'var(--primary)', 'اشتراک ' + link.title + ' — پرداخت و بازپرداخت شد (نه خرج، نه درآمد)', zeroAmt));
            } else if (link.status === 'awaiting' || link.status === 'reimbursed') {
              const rest = tx.amount - link.covered;
              rows.push(mcalRow('طلب از شرکت', 'var(--primary)', 'اشتراک ' + link.title + ' — منتظر بازپرداخت (' + maskAmt(fmt(link.status === 'awaiting' ? tx.amount : tx.amount - link.reimbSum)) + ' ت)', rest > 0 ? '<strong style="font-size:12px;white-space:nowrap;color:var(--danger);">−' + maskAmt(fmt(rest)) + ' ت</strong>' : zeroAmt));
            } else {
              rows.push(mcalRow('هزینه', 'var(--danger)', tx.notes || tx.category, '<strong style="font-size:12px;white-space:nowrap;color:var(--danger);">−' + maskAmt(fmt(tx.amount)) + ' ت</strong>'));
            }
            return;
          }
          if (link && link.role === 'reimb') {
            // اگر پرداختش هم همین روز است، همان یک ردیف «تسویه شرکتی» کافی است
            if (selEv.txs.some(x => x.id === link.paidTxId)) return;
            rows.push(mcalRow('بازپرداخت شرکت', 'var(--primary)', 'اشتراک ' + link.title + ' (جبران پرداخت قبلی — درآمد نیست)', zeroAmt));
            return;
          }
          const isReimbTx = isReimbursementTx(tx);
          const lbl = isReimbTx ? 'بازپرداخت' : tx.type;
          const col = isReimbTx ? 'var(--primary)' : (tx.type === 'درآمد' ? 'var(--success)' : (tx.type === 'انتقال' ? 'var(--primary)' : 'var(--danger)'));
          const sign = isReimbTx ? '↺ ' : (tx.type === 'درآمد' ? '+' : (tx.type === 'انتقال' ? '⇄ ' : '−'));
          rows.push(mcalRow(lbl, col, tx.notes || tx.category, '<strong style="font-size:12px;white-space:nowrap;color:' + col + ';">' + sign + maskAmt(fmt(tx.amount)) + ' ت</strong>'));
        });
        detEl.innerHTML = '<div style="font-size:12px;font-weight:700;margin-bottom:6px;color:var(--muted);">رویدادهای ' + selTitle + '</div>' +
          (rows.length ? '<div class="tx-group-box">' + rows.join('') + '</div>' : '<div class="card empty-state" style="padding:12px;font-size:12px;">موردی برای این روز ثبت نشده است.</div>');
      }
    }

    // ==================== v54: ابزارهای رابط کاربری (سیستم طراحی) ====================
    function haptic(ms) {
      try {
        if (!navigator.vibrate) return;
        // قبل از اولین لمس کاربر، مرورگر لرزش را مسدود می‌کند و خطا در کنسول می‌نویسد
        if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
        navigator.vibrate(ms || 12);
      } catch (e) {}
    }
    // مبلغ فشرده: ۵۰٫۶ میلیون / ۱٫۲ میلیارد / ۸۵۰ هزار
    function fmtCompact(n) {
      const num = Number(n) || 0, v = Math.abs(num), sign = num < 0 ? '−' : '';
      const one = x => toFa(String(Math.round(x * 10) / 10).replace('.', '٫'));
      if (v >= 1e9) return sign + one(v / 1e9) + ' میلیارد';
      if (v >= 1e6) return sign + one(v / 1e6) + ' میلیون';
      if (v >= 1e4) return sign + toFa(Math.round(v / 1e3)) + ' هزار';
      return sign + fmt(v);
    }
    function cardDigits(num) { return toEn(String(num || '')).replace(/\D/g, ''); }
    const V54_COPY_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
    const V54_CAT_ICONS = {
      food: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>',
      ride: '<path d="M5 17h14v-5l-2-5H7l-2 5z"/><circle cx="7.5" cy="17.5" r="1.6"/><circle cx="16.5" cy="17.5" r="1.6"/><line x1="5" y1="12" x2="19" y2="12"/>',
      health: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
      shop: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
      bill: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
      work: '<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
      loan: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
      other: '<circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/><circle cx="5" cy="12" r="1.4"/>',
      salary: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
      project: '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
      interest: '<line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
      income: '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>',
      transfer: '<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
      reimb: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>'
    };
    const V54_CAT_COLORS = { food: '#F97316', ride: '#0EA5E9', health: '#EC4899', shop: '#A855F7', bill: '#F59E0B', work: '#6366F1', loan: '#14B8A6', other: '#94A3B8', salary: '#22C55E', project: '#22C55E', interest: '#22C55E', income: '#22C55E', transfer: '#4F7CFF', reimb: '#4F7CFF' };
    function v54Soft(hex, a) {
      const n = parseInt(String(hex).replace('#', ''), 16) || 0;
      return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
    }
    function catKeyFor(cat, kind) {
      const c = String(cat || '');
      if (kind === 'tr') return 'transfer';
      if (kind === 'reimb') return 'reimb';
      if (kind === 'inc') {
        if (/حقوق/.test(c)) return 'salary';
        if (/پروژه|کارفرما/.test(c)) return 'project';
        if (/سود/.test(c)) return 'interest';
        if (/قرض|دنگ/.test(c)) return 'loan';
        if (/بازپرداخت/.test(c)) return 'reimb';
        return 'income';
      }
      if (/کارت به کارت/.test(c)) return 'transfer';
      if (/قرض|دنگ/.test(c)) return 'loan';
      if (/خوراک|غذا|رستوران|کافه|ناهار|شام|میوه|سوپر/.test(c)) return 'food';
      if (/رفت|تاکسی|اسنپ|بنزین|مترو|ماشین/.test(c)) return 'ride';
      if (/دارو|درمان|پزشک|دکتر/.test(c)) return 'health';
      if (/خرید|پوشاک|لباس/.test(c)) return 'shop';
      if (/قسط|قبض|اشتراک|اینترنت|اجاره/.test(c)) return 'bill';
      if (/تجهیزات|کار/.test(c)) return 'work';
      return 'other';
    }
    function catIconHtml(key) {
      const col = V54_CAT_COLORS[key] || V54_CAT_COLORS.other;
      return '<div class="tx-ico-circle cat-ico" style="background:' + v54Soft(col, 0.16) + ';color:' + col + ';">' +
        '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' + (V54_CAT_ICONS[key] || V54_CAT_ICONS.other) + '</svg></div>';
    }
    const V54_WEEKDAYS = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'];
    const V54_MONTHS = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
    function dayLabelFa(d) {
      const p = parseJalaliParts(d);
      if (!p) return toFa(d || 'بدون تاریخ');
      let wd = '';
      try { const g = jalaliToGregorian(p[0], p[1], p[2]); wd = V54_WEEKDAYS[new Date(g[0], g[1] - 1, g[2]).getDay()] || ''; } catch (e) {}
      const cur = parseJalaliParts(todayJalali());
      return (wd ? wd + ' ' : '') + toFa(p[2]) + ' ' + (V54_MONTHS[p[1] - 1] || '') + (cur && cur[0] !== p[0] ? ' ' + toFa(p[0]) : '');
    }
    const V54_EMPTY_ICONS = {
      card: '<rect x="2.5" y="5" width="19" height="14" rx="3"/><line x1="2.5" y1="10" x2="21.5" y2="10"/>',
      tx: '<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>',
      user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
      task: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
      search: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'
    };
    function emptyStateHtml(icon, text, btnLabel, btnJs) {
      return '<div class="card empty-state v54-empty">' +
        '<div class="v54-empty-ico"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (V54_EMPTY_ICONS[icon] || V54_EMPTY_ICONS.tx) + '</svg></div>' +
        '<div class="v54-empty-txt">' + text + '</div>' +
        (btnLabel ? '<button type="button" class="btn btn-primary btn-sm" onclick="' + btnJs + '">' + btnLabel + '</button>' : '') +
      '</div>';
    }
    function avatarColorFor(name) {
      const pal = ['#4F7CFF', '#22C55E', '#F97316', '#A855F7', '#EC4899', '#14B8A6', '#F59E0B', '#0EA5E9'];
      let h = 0; const s = String(name || '');
      for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 9973;
      return pal[h % pal.length];
    }

    // ---- دکمه + : لمس = منوی ثبت سریع، نگه‌داشتن = ضبط صدا ----
    function startVoiceCapture() {
      openAiVoiceSheet();
      try { toggleVoiceRec(); } catch (e) {}
    }
    function startVoiceFromQuick() { closeSheet('quickSheet'); startVoiceCapture(); }
    let _fabLongFired = false;
    function fabTap(e) {
      if (_fabLongFired) { _fabLongFired = false; if (e) e.preventDefault(); return; }
      openQuickMenu();
    }
    function setupFabLongPress() {
      const fab = document.getElementById('fabCenter');
      if (!fab || fab.dataset.lpBound === '1') return;
      fab.dataset.lpBound = '1';
      let timer = null, sx = 0, sy = 0;
      const fire = () => { timer = null; _fabLongFired = true; haptic(30); startVoiceCapture(); };
      const cancel = () => { if (timer) { clearTimeout(timer); timer = null; } };
      fab.addEventListener('touchstart', function(e) {
        const t = e.touches[0]; sx = t.clientX; sy = t.clientY;
        _fabLongFired = false; cancel(); timer = setTimeout(fire, 480);
      }, { passive: true });
      fab.addEventListener('touchmove', function(e) {
        const t = e.touches[0];
        if (Math.abs(t.clientX - sx) > 12 || Math.abs(t.clientY - sy) > 12) cancel();
      }, { passive: true });
      fab.addEventListener('touchend', function(e) {
        cancel();
        // کلیک مصنوعی بعد از نگه‌داشتن نباید روی پس‌زمینه شیت بیفتد و آن را ببندد
        if (_fabLongFired) { e.preventDefault(); setTimeout(() => { _fabLongFired = false; }, 450); }
      });
      fab.addEventListener('touchcancel', cancel);
      fab.addEventListener('mousedown', function(e) { if (e.button !== 0) return; _fabLongFired = false; cancel(); timer = setTimeout(fire, 520); });
      fab.addEventListener('mouseup', cancel);
      fab.addEventListener('mouseleave', cancel);
      fab.addEventListener('contextmenu', function(e) { e.preventDefault(); });
    }
    setupFabLongPress();

    // ---- سوایپ تراکنش‌ها: به چپ = ویرایش، به راست = حذف ----
    (function setupTxSwipe() {
      const OPEN = 84;
      let st = null;
      function closeAll(except) {
        document.querySelectorAll('.tx-swipe.sw-open').forEach(w => {
          if (w === except) return;
          w.classList.remove('sw-open'); w.dataset.off = '0';
          setTimeout(() => { if (!w.classList.contains('sw-open')) w.classList.remove('sw-active'); }, 260);
          const r = w.querySelector('.tx-row-tap'); if (r) r.style.transform = '';
        });
      }
      window.closeTxSwipes = closeAll;
      document.addEventListener('touchstart', function(e) {
        const tgt = e.target && e.target.closest ? e.target : null;
        const row = tgt ? tgt.closest('.tx-swipe > .tx-row-tap') : null;
        if (!row) { if (!tgt || !tgt.closest('.tx-swipe-act')) closeAll(null); st = null; return; }
        const t = e.touches[0], w = row.parentNode;
        st = { w: w, row: row, x0: t.clientX, y0: t.clientY, lock: '', off: 0, base: w.classList.contains('sw-open') ? (parseFloat(w.dataset.off) || 0) : 0 };
      }, { passive: true });
      document.addEventListener('touchmove', function(e) {
        if (!st) return;
        const t = e.touches[0], dx = t.clientX - st.x0, dy = t.clientY - st.y0;
        if (!st.lock) {
          if (Math.abs(dx) < 9 && Math.abs(dy) < 9) return;
          st.lock = Math.abs(dx) > Math.abs(dy) * 1.25 ? 'x' : 'y';
          if (st.lock === 'x') { closeAll(st.w); st.row.style.transition = 'none'; st.w.classList.add('sw-active'); }
        }
        if (st.lock !== 'x') return;
        const off = Math.max(-OPEN * 1.35, Math.min(OPEN * 1.35, st.base + dx));
        st.off = off;
        st.row.style.transform = 'translateX(' + off + 'px)';
      }, { passive: true });
      function end() {
        if (!st) return;
        const s = st; st = null;
        if (s.lock !== 'x') return;
        s.row.style.transition = '';
        window._txSwipeSuppressUntil = Date.now() + 380;
        let snap = 0;
        if (s.off <= -OPEN * 0.5) snap = -OPEN;
        else if (s.off >= OPEN * 0.5) snap = OPEN;
        s.row.style.transform = snap ? 'translateX(' + snap + 'px)' : '';
        s.w.dataset.off = String(snap);
        s.w.classList.toggle('sw-open', !!snap);
        if (!snap) setTimeout(() => { if (!s.w.classList.contains('sw-open')) s.w.classList.remove('sw-active'); }, 260);
        if (snap) haptic(8);
      }
      document.addEventListener('touchend', end, { passive: true });
      document.addEventListener('touchcancel', end, { passive: true });
      document.addEventListener('click', function(e) {
        const tgt = e.target && e.target.closest ? e.target : null;
        if (!tgt) return;
        const inSwipe = tgt.closest('.tx-swipe');
        if (inSwipe && !tgt.closest('.tx-swipe-act') && Date.now() < (window._txSwipeSuppressUntil || 0)) { e.stopPropagation(); e.preventDefault(); return; }
        if (tgt.closest('.tx-swipe.sw-open > .tx-row-tap')) { e.stopPropagation(); e.preventDefault(); closeAll(null); return; }
        if (tgt.closest('.tx-swipe-act')) setTimeout(() => closeAll(null), 0);
      }, true);
    })();

    // ---- فیلترهای کیف پول (شیت + چیپ‌های فعال) ----
    function renderTxFilterChips(fMonth, fAcc) {
      const typeNames = { 'هزینه': 'فقط هزینه‌ها', 'درآمد': 'فقط درآمدها', 'انتقال': 'فقط انتقال‌ها' };
      const bucketNames = { work: 'هزینه کاری', bills: 'قسط و اشتراک', daily: 'خرج روزمره', income: 'کل درآمد' };
      const chips = [];
      if (fMonth) chips.push(['month', formatMonthLabel(fMonth)]);
      if (activeTxFilterType) chips.push(['type', typeNames[activeTxFilterType] || activeTxFilterType]);
      if (filterTxCategory) chips.push(['cat', 'دسته: ' + filterTxCategory]);
      else if (filterTxBucket) chips.push(['bucket', bucketNames[filterTxBucket] || filterTxBucket]);
      const n = chips.length + (fAcc ? 1 : 0);
      const box = document.getElementById('txActiveChips');
      if (box) box.innerHTML = chips.map(c => '<button type="button" class="achip" onclick="clearTxFilterChip(\'' + c[0] + '\')">' + escapeHtml(c[1]) + ' <b>×</b></button>').join('') +
        (n > 1 ? '<button type="button" class="achip clear-all" onclick="clearAllTxFilters()">پاک کردن همه</button>' : '');
      const btn = document.getElementById('txFilterBtn');
      if (btn) btn.classList.toggle('has', n > 0);
      const cnt = document.getElementById('txFilterCount');
      if (cnt) cnt.textContent = n ? toFa(n) : '';
      return n;
    }
    function clearTxFilterChip(k) {
      if (k === 'type') { setTxFilterType(''); return; }
      if (k === 'month') { const el = document.getElementById('filterTxMonth'); if (el) el.value = ''; }
      else { filterTxCategory = ''; filterTxBucket = ''; }
      resetTxPage(); renderWallet();
    }
    function clearAllTxFilters(withSearch) {
      ['filterTxMonth', 'filterTxAccount'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
      filterTxCategory = ''; filterTxBucket = '';
      if (withSearch) { const s = document.getElementById('searchTx'); if (s) s.value = ''; }
      setTxFilterType('');
    }
    // ---- فیلترهای کارها ----

    function renderHome() {
      renderHeaderTodayDate();
      renderHomeDueBanner();
      const visibleAccs = state.accounts.filter(a => !a.archived);
      const cards = getOrderedCards(visibleAccs);
      renderNewMonthBanner();
      const safeOn = isSafeModeOn();
      const totalLocked = getTotalLockedThisMonth();
      const totalBal = getActiveTotalBalance();
      const heroDeficit = Math.max(0, totalLocked - Math.max(0, totalBal));
      const heroDisp = safeOn ? Math.max(0, totalBal - totalLocked) : totalBal;
      const curM = monthKeyFromDate(todayJalali());
      const curMTxs = state.transactions.filter(x => monthKeyFromDate(x.date) === curM);
      const mInc = realIncomeOf(curMTxs);
      const mExp = netExpenseOf(curMTxs);

      const optAll = document.getElementById('safeOptAll');
      const optFree = document.getElementById('safeOptFree');
      const hLbl = document.getElementById('heroBalLabel');
      if (optAll) optAll.classList.toggle('active', !safeOn);
      if (optFree) optFree.classList.toggle('active', safeOn);
      if (hLbl) hLbl.textContent = safeOn ? 'موجودی قابل خرج' : 'جمع کل موجودی';
      const hLockSub = document.getElementById('heroLockedSub');
      if (hLockSub) {
        if (safeOn && totalLocked > 0) {
          hLockSub.style.display = 'inline-flex';
          hLockSub.textContent = heroDeficit > 0
            ? ('کسری تا تکمیل قفل‌شده‌ها: ' + maskAmt(fmt(heroDeficit)) + ' تومان')
            : (maskAmt(fmt(totalLocked)) + ' تومان قفل‌شده کسر شده');
        } else {
          hLockSub.style.display = 'none';
          hLockSub.textContent = '';
        }
      }
      document.getElementById('heroTotal').innerHTML = maskAmt(fmtSigned(heroDisp)) + ' <span class="hero-unit">تومان</span>';
      document.getElementById('heroMonthInc').textContent = maskAmt(fmt(mInc)) + ' ' + 'تومان';
      document.getElementById('heroMonthExp').textContent = maskAmt(fmt(mExp)) + ' ' + 'تومان';
      const da = computeDailyAllowance();
      const tAmt = document.getElementById('heroTodayAmt');
      if (tAmt) {
        tAmt.innerHTML = maskAmt(fmt(da.daily)) + ' <span class="hero-unit">تومان</span>';
        tAmt.classList.toggle('is-zero', da.daily <= 0);
      }
      const tSub = document.getElementById('heroTodaySub');
      if (tSub) tSub.textContent = !cards.length
        ? 'برای محاسبه، اول کارت‌هایت را اضافه کن'
        : (da.spendable > 0
          ? (toFa(da.daysLeft) + ' روز ' + (da.targetLbl || 'تا پایان ماه') + '، ' + maskAmt(fmtCompact(da.spendable)) + ' تومان قابل خرج')
          : 'فعلاً موجودی آزاد نداری؛ قفل‌شده‌ها از موجودی بیشتر است');

      const cardsBox = document.getElementById('bankCardsList');
      cardsBox.innerHTML = !cards.length
        ? emptyStateHtml('card', 'هنوز کارتی ثبت نشده؛ کارت‌هایت را اضافه کن تا موجودی و «قابل خرج امروز» حساب شود.', '+ افزودن کارت', "openAccountModal('کارت بانکی')")
        : cards.map((a, idx) => {
          const lk = getLockedForCard(a.name);
          const bal = Number(a.currentBalance) || 0;
          const cDef = Math.max(0, lk - Math.max(0, bal));
          const dispBal = safeOn ? Math.max(0, bal - lk) : bal;
          const digits = cardDigits(a.cardNumber);
          const nameJs = escapeHtml(a.name).replace(/'/g, "\\'");
          const idJs = escapeHtml(a.id).replace(/'/g, "\\'");
          // شماره کارت چهار رقم چهار رقم؛ در حالت مخفی فقط ۴ رقم آخر
          const numTxt = digits.length >= 4
            ? (isPrivacyOn ? '•••• ' + digits.slice(-4) : digits.replace(/(\d{4})(?=\d)/g, '$1 '))
            : '';
          const pill = lk > 0
            ? (cDef > 0
                ? '<div class="lock-pill def">کسری قسط: ' + maskAmt(fmt(cDef)) + ' ت</div>'
                : '<div class="lock-pill">قفل‌شده: ' + maskAmt(fmt(lk)) + ' ت' + (safeOn ? ' (کسر شده)' : '') + '</div>')
            : '';
          return '<div class="bank-card ' + cardThemeClass(a.name, a.cardNumber) + '" onclick="openCardTransactions(\'' + nameJs + '\')">' +
            '<div class="bank-card-top">' +
              '<div class="bank-id-row">' + bankBadgeSvg(a.name, a.cardNumber) + '<div class="bank-name">' + escapeHtml(a.name) + '</div>' +
                (a.type === 'باکس بلو' ? '<span class="bank-tag">باکس</span>' : '') + '</div>' +
              '<button type="button" class="bank-edit-btn" onclick="event.stopPropagation(); openEditAccountById(\'' + idJs + '\')">ویرایش</button>' +
            '</div>' +
            (numTxt
              ? '<div class="bank-card-num-line"><span>' + numTxt + '</span>' +
                  '<button type="button" class="bank-copy-btn" aria-label="کپی شماره کارت" title="کپی شماره کامل کارت" onclick="event.stopPropagation(); copyText(\'' + digits + '\', \'شماره کارت کپی شد\')">' + V54_COPY_SVG + '</button>' +
                '</div>'
              : '') +
            '<div class="bank-balance' + (dispBal < 0 ? ' neg' : '') + '">' + maskAmt(fmtSigned(dispBal)) + ' <span style="font-size:11px;font-weight:500;">تومان</span></div>' +
            pill +
            (cardReorderMode
              ? '<div class="card-order-bar">' +
                  '<button type="button" class="card-order-btn" onclick="event.stopPropagation(); moveCardOrder(\'' + idJs + '\', -1)"' + (idx === 0 ? ' disabled' : '') + '>→ جلوتر</button>' +
                  '<button type="button" class="card-order-btn" onclick="event.stopPropagation(); moveCardOrder(\'' + idJs + '\', 1)"' + (idx === cards.length - 1 ? ' disabled' : '') + '>← عقب‌تر</button>' +
                '</div>'
              : '<div class="bank-actions">' +
                  '<button type="button" class="bank-act-btn" onclick="event.stopPropagation(); quickCardExpenseById(\'' + idJs + '\')">− خرج</button>' +
                  '<button type="button" class="bank-act-btn" onclick="event.stopPropagation(); quickCardTransferById(\'' + idJs + '\')">⇄ انتقال</button>' +
                '</div>') +
          '</div>';
        }).join('');
      cardsBox.classList.toggle('single', cards.length === 1);
      const dotsEl = document.getElementById('bankCardsDots');
      if (dotsEl) dotsEl.innerHTML = cards.length > 1
        ? cards.map((_, i) => '<span class="cdot' + (i === 0 ? ' active' : '') + '"></span>').join('')
        : '';
      cardsBox.scrollLeft = 0;

      const totalClientBal = state.clients.reduce((s, c) => s + c.balance, 0);
      const totalPending = state.clients.reduce((s, c) => s + c.pendingCount, 0);
      const overdueCount = state.workItems.filter(isWorkOverdue).length;

      const clientKpiLabel = totalClientBal < 0 ? 'بستانکاری پیج‌ها' : 'بدهی کارفرماها';
      const clientKpiColor = totalClientBal > 0 ? 'var(--success)' : (totalClientBal < 0 ? 'var(--warn)' : 'var(--text)');
      const owedTotal = state.clients.filter(c => c.balance > 0).reduce((s, c) => s + c.balance, 0);
      const pendingW = state.workItems.filter(w => w.status === 'ضبط شده' || w.status === 'در حال ادیت').length;
      const projEl = document.getElementById('homeProjectKpis');
      if (projEl) {
        if (owedTotal > 0 || pendingW > 0) {
          projEl.innerHTML =
            '<button type="button" class="home-client-bar" onclick="switchView(\'clients\')">' +
              '<div>' +
                '<div style="font-size:11px;color:var(--muted);margin-bottom:2px;">وضعیت ' + L('orgs') + '</div>' +
                '<div style="font-size:13.5px;font-weight:700;">' +
                  (owedTotal > 0 ? ('طلب: <span style="color:var(--success);">' + maskAmt(fmt(owedTotal)) + ' ت</span>') : ('همه ' + L('orgs') + ' تسویه')) +
                  (pendingW > 0 ? ('<span style="color:var(--muted);font-weight:500;">، ' + toFa(pendingW) + ' کار در جریان</span>') : '') +
                '</div>' +
              '</div>' +
              '<span style="color:var(--primary);font-size:12px;font-weight:700;">مشاهده ←</span>' +
            '</button>';
        } else {
          projEl.innerHTML = '';
        }
      }

      const recentBox = document.getElementById('homeRecentTx');
      const recent4 = state.transactions.slice(0, 4);
      recentBox.innerHTML = recent4.length
        ? renderGroupedTxHtml(recent4, false)
        : emptyStateHtml('tx', 'هنوز تراکنشی ثبت نشده؛ دکمه + را بزن یا نگه دار و بگو چی خرج کردی.', 'ثبت اولین تراکنش', 'openQuickMenu()');
    }

    
    const CLIENT_ORDER_KEY = 'cutkif_client_order_v47';
    let clientReorderMode = false;
    function getSavedClientOrder() {
      try { const a = JSON.parse(localStorage.getItem(CLIENT_ORDER_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
    }
    function saveClientOrder(ids) {
      try { localStorage.setItem(CLIENT_ORDER_KEY, JSON.stringify(ids)); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
    }
    // پیش‌فرض: هر کس بدهی بیشتری دارد بالاتر. اگر کاربر با نگه‌داشتن و کشیدن چیده باشد، همان چیدمان (برای همه کارفرماها) اعمال می‌شود
    function getOrderedClients(list) {
      const order = getSavedClientOrder();
      const byDebt = (a, b) => {
        const diff = (Number(b.balance) || 0) - (Number(a.balance) || 0);
        if (diff !== 0) return diff;
        return String(a.name || '').localeCompare(String(b.name || ''), 'fa');
      };
      const all = (list || []).slice();
      if (!order.length) {
        const sorted = all.sort(byDebt);
        return sorted.filter(c => (Number(c.balance) || 0) !== 0).concat(sorted.filter(c => !(Number(c.balance) || 0)));
      }
      const idxMap = {};
      order.forEach((id, i) => { idxMap[id] = i; });
      const known = all.filter(c => c.id in idxMap).sort((a, b) => idxMap[a.id] - idxMap[b.id]);
      // کارفرمای جدید (در چیدمان نیست): بدهکارها بالای لیست، بقیه پایین
      const fresh = all.filter(c => !(c.id in idxMap)).sort(byDebt);
      return fresh.filter(c => (Number(c.balance) || 0) > 0).concat(known, fresh.filter(c => (Number(c.balance) || 0) <= 0));
    }
    function resetClientOrderToDebt() {
      saveClientOrder([]);
      renderClients();
      showToast('کارفرماها بر اساس بیشترین بدهی مرتب شدند');
    }
    function setupClientLongPressDrag() {
      const box = document.getElementById('clientsSubCards');
      if (!box || box.dataset.dragBound === '1') return;
      box.dataset.dragBound = '1';
      let timer = null, dragEl = null, startY = 0, startX = 0, movedOrder = false;

      function clearTimer() { if (timer) { clearTimeout(timer); timer = null; } }
      function endDrag(commit) {
        clearTimer();
        if (!dragEl) return;
        dragEl.classList.remove('client-card-drag-active');
        dragEl = null;
        window._clientSuppressClickUntil = Date.now() + 500;
        if (commit && movedOrder) {
          const ids = Array.from(box.querySelectorAll('[data-act="openClient"][data-draggable="1"]')).map(el => el.dataset.id).filter(Boolean);
          if (ids.length) {
            saveClientOrder(ids);
            renderClients();
            showToast('چیدمان کارفرماها ذخیره شد');
          }
        }
        movedOrder = false;
      }
      function moveAtY(clientY) {
        if (!dragEl) return;
        const cards = Array.from(box.querySelectorAll('[data-act="openClient"][data-draggable="1"]'));
        for (let i = 0; i < cards.length; i++) {
          const c = cards[i];
          if (c === dragEl) continue;
          const r = c.getBoundingClientRect();
          const mid = r.top + r.height / 2;
          if (clientY < mid && c.compareDocumentPosition(dragEl) & Node.DOCUMENT_POSITION_FOLLOWING) {
            box.insertBefore(dragEl, c);
            movedOrder = true;
            break;
          } else if (clientY > mid && c.compareDocumentPosition(dragEl) & Node.DOCUMENT_POSITION_PRECEDING) {
            box.insertBefore(dragEl, c.nextSibling);
            movedOrder = true;
            break;
          }
        }
      }

      box.addEventListener('contextmenu', function(e) {
        if (e.target.closest('[data-act="openClient"]')) e.preventDefault();
      });
      box.addEventListener('touchstart', function(e) {
        if (e.touches.length !== 1) return;
        const card = e.target.closest('[data-act="openClient"]');
        if (!card || e.target.closest('button')) return;
        if (card.dataset.draggable !== '1') return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        movedOrder = false;
        clearTimer();
        timer = setTimeout(function() {
          dragEl = card;
          dragEl.classList.add('client-card-drag-active');
          window._clientSuppressClickUntil = Date.now() + 1000;
          if (navigator.vibrate) { try { navigator.vibrate(25); } catch (_) {} }
        }, 350);
      }, { passive: true });

      box.addEventListener('touchmove', function(e) {
        if (!e.touches.length) return;
        const t = e.touches[0];
        if (!dragEl) {
          if (Math.abs(t.clientY - startY) > 10 || Math.abs(t.clientX - startX) > 10) clearTimer();
          return;
        }
        e.preventDefault();
        moveAtY(t.clientY);
      }, { passive: false });

      box.addEventListener('touchend', function() { endDrag(true); }, { passive: true });
      box.addEventListener('touchcancel', function() { endDrag(false); }, { passive: true });

      box.addEventListener('mousedown', function(e) {
        if (e.button !== 0) return;
        const card = e.target.closest('[data-act="openClient"]');
        if (!card || e.target.closest('button')) return;
        if (card.dataset.draggable !== '1') return;
        startX = e.clientX; startY = e.clientY; movedOrder = false;
        clearTimer();
        timer = setTimeout(function() {
          dragEl = card;
          dragEl.classList.add('client-card-drag-active');
          window._clientSuppressClickUntil = Date.now() + 1000;
        }, 350);
      });
      window.addEventListener('mousemove', function(e) {
        if (!dragEl) {
          if (timer && (Math.abs(e.clientY - startY) > 10 || Math.abs(e.clientX - startX) > 10)) clearTimer();
          return;
        }
        e.preventDefault();
        moveAtY(e.clientY);
      });
      window.addEventListener('mouseup', function() { endDrag(true); });
    }
    function toggleClientReorderMode() {
      clientReorderMode = !clientReorderMode;
      const btn = document.getElementById('btnClientOrderToggle');
      if (btn) btn.textContent = clientReorderMode ? 'اتمام چیدمان ✓' : 'چیدمان';
      renderClients();
    }
    function moveClientOrder(id, delta) {
      const ids = getOrderedClients(state.clients).map(c => c.id);
      const idx = ids.indexOf(id);
      const next = idx + delta;
      if (idx < 0 || next < 0 || next >= ids.length) return;
      const tmp = ids[idx]; ids[idx] = ids[next]; ids[next] = tmp;
      saveClientOrder(ids);
      renderClients();
    }

    function renderClients() {
      const box = document.getElementById('clientsSubCards');
      if (!state.clients.length) { box.innerHTML = emptyStateHtml('user', 'هنوز ' + L('org') + 'ی ثبت نشده است.', '+ ' + L('org') + ' جدید', 'openClientModal()'); return; }
      const curM = monthKeyFromDate(todayJalali());
      setupClientLongPressDrag();
      const rstBtn = document.getElementById('btnClientDebtReset');
      const hasSavedOrder = getSavedClientOrder().length > 0;
      if (rstBtn) rstBtn.style.display = hasSavedOrder ? '' : 'none';
      const orderedClients = getOrderedClients(state.clients);
      box.innerHTML = orderedClients.map((c, cIdx) => {
        const bal = Number(c.balance) || 0;
        const settled = bal === 0;
        const badgeCls = bal > 0 ? 'badge-debt' : (bal < 0 ? 'badge-credit' : 'badge-even');
        const amtCol = bal > 0 ? 'var(--c-inc)' : (bal < 0 ? 'var(--c-lock)' : 'var(--c-zero)');
        const amtLbl = bal > 0 ? 'طلب تو' : (bal < 0 ? 'اعتبار نزد تو' : 'تسویه');
        const aging = agingBadgeHtml(computeClientAgingDays(c));
        const prof = (state.clientProfiles || {})[c.name] || {};
        const monthVids = state.workItems.filter(w => w.client === c.name && w.type === 'ویدیو' && w.status !== 'لغو شده' && monthKeyFromDate(w.date) === curM).reduce((s, w) => s + (Number(w.qty) || 1), 0);
        const pkgHtml = prof.monthlyPackageQuota > 0
          ? '<span class="badge ' + (monthVids > prof.monthlyPackageQuota ? 'badge-warn' : 'badge-blue') + '">پکیج: ' + toFa(monthVids) + '/' + toFa(prof.monthlyPackageQuota) + '</span>'
          : '';
        const avCol = avatarColorFor(c.name);
        const initial = Array.from(String(c.name || '').trim())[0] || '؟';
        const idJs = escapeHtml(c.id).replace(/'/g, "\\'");
        const prevSettled = cIdx > 0 && !(Number(orderedClients[cIdx - 1].balance) || 0);
        const sep = (!hasSavedOrder && settled && !prevSettled && cIdx > 0) ? '<div class="clients-settled-sep">تسویه‌شده‌ها</div>' : '';
        return sep +
          '<div class="card clickable client-row' + (settled ? ' settled' : '') + '" data-act="openClient" data-id="' + escapeHtml(c.id) + '" data-draggable="1">' +
            '<div class="client-row-main">' +
              '<div class="client-av" style="background:' + v54Soft(avCol, 0.18) + ';color:' + avCol + ';">' + escapeHtml(initial) + '</div>' +
              '<div class="client-row-info">' +
                '<h3 class="client-row-name">' + escapeHtml(c.name) + '</h3>' +
                '<div class="client-row-sub">' +
                  '<span class="badge ' + badgeCls + '">' + escapeHtml(c.status) + '</span>' + pkgHtml + aging +
                  (c.pendingCount > 0 ? '<span class="client-row-meta">' + toFa(c.pendingCount) + ' کار در جریان</span>' : '') +
                '</div>' +
              '</div>' +
              '<div class="client-row-amt"><strong style="color:' + amtCol + ';">' + (settled ? '—' : maskAmt(fmt(bal))) + '</strong><span>' + amtLbl + '</span></div>' +
            '</div>' +
          (clientReorderMode ? (
            '<div class="client-order-bar" onclick="event.stopPropagation()">' +
              '<button type="button" class="mini-btn" ' + (cIdx <= 0 ? 'disabled style="opacity:0.35;"' : '') + ' onclick="event.stopPropagation(); moveClientOrder(\'' + idJs + '\', -1)">↑ بالا</button>' +
              '<button type="button" class="mini-btn" ' + (cIdx >= orderedClients.length - 1 ? 'disabled style="opacity:0.35;"' : '') + ' onclick="event.stopPropagation(); moveClientOrder(\'' + idJs + '\', 1)">↓ پایین</button>' +
            '</div>'
          ) : '') +
        '</div>';
      }).join('');
    }

    function renderWorkCardHtml(i) {
      const isPend = i.status === 'ضبط شده' || i.status === 'در حال ادیت';
      const overdue = isWorkOverdue(i);
      return (
        '<div class="row-card">' +
          '<div class="row-top">' +
            '<div>' +
              '<p class="row-title">' + escapeHtml(i.title) + '</p>' +
              '<div class="row-sub">' + escapeHtml(i.client) + '، ' + escapeHtml(i.type) + '، ' + toFa(escapeHtml(i.date)) + (i.dueDate ? '، مهلت: ' + toFa(escapeHtml(i.dueDate)) : '') + '</div>' +
            '</div>' +
            '<div style="display:flex;gap:4px;align-items:center;">' +
              (overdue ? '<span class="badge badge-debt">دیرکرد</span>' : '') +
              '<span class="badge ' + (isPend ? 'badge-warn' : 'badge-credit') + '">' + escapeHtml(i.status) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="row-foot">' +
            '<strong style="font-size:13px;">' + fmt(i.amount) + ' تومان</strong>' +
            '<div style="display:flex;gap:5px;align-items:center;">' +
              (isPend ? '<button class="btn btn-primary btn-sm" style="flex:0 0 auto;" data-act="deliverWork" data-id="' + escapeHtml(i.id) + '">ثبت تحویل</button>' : '') +
              '<button class="mini-btn" data-act="editWork" data-id="' + escapeHtml(i.id) + '">ویرایش</button>' +
              '<button class="mini-btn del" data-act="delWork" data-id="' + escapeHtml(i.id) + '">حذف</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    function resetWorkPage() { workLimit = PAGE_SIZE; }
    function loadMoreWorks() { workLimit += PAGE_SIZE; renderWorks(); }

    function renderWorks() {
      renderTasksTodayFocus();
      const q = normFa(document.getElementById('searchWorks').value);
      const fClient = document.getElementById('filterWorkClient').value;
      const fMode = document.getElementById('filterWorkMode').value;
      const sortMode = document.getElementById('sortWorkMode').value;
      let list = state.workItems.slice();
      if (fClient) list = list.filter(i => i.client === fClient);
      if (fMode === 'pending') list = list.filter(i => i.status === 'ضبط شده' || i.status === 'در حال ادیت');
      else if (fMode === 'overdue') list = list.filter(isWorkOverdue);
      else if (fMode === 'delivered') list = list.filter(i => i.status === 'تحویل شده');
      if (q) list = list.filter(i => normFa(i.title + ' ' + i.client + ' ' + i.type + ' ' + i.notes).includes(q));
      if (sortMode === 'deadline') {
        list.sort((a, b) => (jalaliToApproxDays(a.dueDate) || 9999999) - (jalaliToApproxDays(b.dueDate) || 9999999));
      }

      const nWorkFilters = renderWorkFilterChips(fClient, fMode, sortMode);
      const box = document.getElementById('worksList');
      const moreBtn = document.getElementById('worksMoreBtn');
      if (!list.length) {
        box.innerHTML = (q || nWorkFilters)
          ? emptyStateHtml('search', 'موردی پیدا نشد.', 'پاک کردن جستجو و فیلترها', 'clearAllWorkFilters(true)')
          : emptyStateHtml('task', 'ویدیوی تحویل‌نشده‌ای نداری.', '+ ثبت کار جدید', "openActionForm('work')");
        moreBtn.style.display = 'none';
        return;
      }
      box.innerHTML = list.slice(0, workLimit).map(renderWorkCardHtml).join('');
      moreBtn.style.display = list.length > workLimit ? 'block' : 'none';
    }

    function setTxFilterType(val) {
      activeTxFilterType = val;
      document.querySelectorAll('#txTypeChips .fchip').forEach(c => c.classList.toggle('active', c.dataset.val === val));
      resetTxPage(); renderWallet();
    }
    function resetTxPage() { txLimit = PAGE_SIZE; }
    function loadMoreTx() { txLimit += PAGE_SIZE; renderWallet(); }

    function buildDeltaPill(curr, prev, invertGood) {
      if (!prev || prev === 0) return '';
      const pct = Math.round(((curr - prev) / Math.abs(prev)) * 100);
      if (pct === 0) return '';
      const isUp = pct > 0, isGood = invertGood ? !isUp : isUp;
      return '<div class="delta-pill ' + (isGood ? 'delta-up' : 'delta-down') + '">' + (isUp ? '▲ ' : '▼ ') + toFa(Math.abs(pct)) + '٪ نسبت به ماه قبل</div>';
    }

    function renderWallet() {
      const q = normFa(document.getElementById('searchTx').value);
      const fMonth = document.getElementById('filterTxMonth').value;
      const fAcc = document.getElementById('filterTxAccount').value;

      let scope = state.transactions.slice();
      if (fMonth) scope = scope.filter(t => monthKeyFromDate(t.date) === fMonth);
      if (fAcc) scope = scope.filter(t => t.fromAccount === fAcc || t.toAccount === fAcc);

      const netCats = computeNetExpensesByCat(scope);
      const byCat = netCats.byCat;
      const workInc = scope.filter(t => t.type === 'درآمد' && (t.category === 'درآمد پروژه' || t.client)).reduce((s, t) => s + t.amount - incomeLiabilityOf(t), 0);
      const workExp = byCat['تجهیزات و کار'] || 0;
      const billExp = byCat['قسط و قبض'] || 0;
      const totInc = realIncomeOf(scope);
      const dailyExp = Math.max(0, netCats.total - workExp - billExp);
      const netAllExp = netCats.total;
      const netSave = totInc - netAllExp;

      document.getElementById('walletProfitKpis').innerHTML =
        '<div class="kpi-card kpi-tap" onclick="setTxFilterBucket(\'work\')"><div class="kpi-label">هزینه کاری</div><div class="kpi-val" style="color:var(--danger)">' + maskAmt(fmt(workExp)) + '</div></div>' +
        '<div class="kpi-card kpi-tap" onclick="setTxFilterBucket(\'bills\')"><div class="kpi-label">قسط و اشتراک</div><div class="kpi-val" style="color:var(--warn)">' + maskAmt(fmt(billExp)) + '</div></div>' +
        '<div class="kpi-card kpi-tap" onclick="setTxFilterBucket(\'daily\')"><div class="kpi-label">خرج روزمره</div><div class="kpi-val" style="color:var(--danger)">' + maskAmt(fmt(dailyExp)) + '</div></div>';

      document.getElementById('walletPersonalKpis').innerHTML =
        '<div class="kpi-card kpi-tap" onclick="setTxFilterBucket(\'income\')"><div class="kpi-label">کل درآمد</div><div class="kpi-val" style="color:var(--success)">' + maskAmt(fmt(totInc)) + ' <span style="font-size:10px;">تومان</span></div></div>' +
        '<div class="kpi-card"><div class="kpi-label">خالص پس‌انداز (درآمد − خرج)</div><div class="kpi-val" style="color:' + (netSave >= 0 ? 'var(--success)' : 'var(--danger)') + '">' + maskAmt(fmtSigned(netSave)) + ' <span style="font-size:10px;">تومان</span></div></div>';

      const catCard = document.getElementById('catBreakdownCard');
      const expEntries = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
      if (expEntries.length && netCats.total > 0) {
        const expTot = netCats.total;
        const extraCols = ['#94A3B8', '#84CC16', '#06B6D4', '#E11D48', '#64748B', '#D946EF'];
        let extraIdx = 0;
        const usedCols = {};
        const colOf = {};
        expEntries.forEach(([cat]) => {
          let cc = V54_CAT_COLORS[catKeyFor(cat, 'exp')] || V54_CAT_COLORS.other;
          if (usedCols[cc]) cc = extraCols[(extraIdx++) % extraCols.length];
          usedCols[cc] = true;
          colOf[cat] = cc;
        });
        let accPct = 0;
        const rings = expEntries.map(([cat, amt]) => {
          const p = (amt / expTot) * 100;
          const seg = '<circle cx="21" cy="21" r="15.915" fill="none" stroke="' + colOf[cat] + '" stroke-width="5.2" stroke-dasharray="' + p.toFixed(2) + ' ' + (100 - p).toFixed(2) + '" stroke-dashoffset="' + (-accPct).toFixed(2) + '"/>';
          accPct += p;
          return seg;
        }).join('');
        const donutBox = document.getElementById('catDonutBox');
        if (donutBox) donutBox.innerHTML =
          '<div class="cat-donut-wrap">' +
            '<div class="cat-donut"><svg viewBox="0 0 42 42"><circle cx="21" cy="21" r="15.915" fill="none" style="stroke:var(--surface-3);" stroke-width="5.2"/>' + rings + '</svg>' +
              '<div class="cat-donut-center"><b>' + maskAmt(fmtCompact(expTot)) + '</b><span>کل خرج خالص</span></div></div>' +
            '<div class="cat-legend">' + expEntries.slice(0, 5).map(([cat, amt]) =>
              '<div class="cat-legend-row" onclick="setTxFilterCategory(\'' + escapeHtml(cat).replace(/'/g, "\\'") + '\')"><span class="cl-dot" style="background:' + colOf[cat] + ';"></span><span class="cl-name">' + escapeHtml(cat) + '</span><span class="cl-pct">' + toFa(Math.round((amt / expTot) * 100)) + '٪</span></div>'
            ).join('') + '</div>' +
          '</div>';
        const perLbl = document.getElementById('catPeriodLbl');
        if (perLbl) perLbl.textContent = fMonth ? ('(' + formatMonthLabel(fMonth) + ')') : '(همه ماه‌ها)';
        document.getElementById('catBreakdownBars').innerHTML = expEntries.map(([cat, amt]) => {
          const pct = expTot > 0 ? Math.round((amt / expTot) * 100) : 0;
          return '<div class="bar-row" style="cursor:pointer;" onclick="setTxFilterCategory(\'' + escapeHtml(cat).replace(/'/g, "\\'") + '\')"><div class="bar-top"><span>' + escapeHtml(cat) + '</span><span>' + maskAmt(fmt(amt)) + ' (' + toFa(pct) + '٪)</span></div><div class="bar-track"><div class="bar-fill" style="width:' + pct + '%;background:' + colOf[cat] + ';"></div></div></div>';
        }).join('');
        catCard.style.display = 'block';
      } else catCard.style.display = 'none';
      renderWalletSmartCompare(fMonth);

      let list = scope;
      if (activeTxFilterType) list = list.filter(t => t.type === activeTxFilterType);
      if (filterTxCategory) list = list.filter(t => t.category === filterTxCategory);
      if (filterTxBucket === 'work') list = list.filter(t => t.type === 'هزینه' && t.category === 'تجهیزات و کار');
      else if (filterTxBucket === 'bills') list = list.filter(t => t.type === 'هزینه' && t.category === 'قسط و قبض');
      else if (filterTxBucket === 'daily') list = list.filter(t => t.type === 'هزینه' && t.category !== 'تجهیزات و کار' && t.category !== 'قسط و قبض' && t.category !== 'قرض و دنگ' && t.category !== 'سهم مجموعه');
      else if (filterTxBucket === 'income') list = list.filter(t => t.type === 'درآمد' && !isReimbursementTx(t) && t.category !== 'قرض و دنگ');
      renderWalletCardFilterBanner(fAcc);
      const cfBar = document.getElementById('activeCatFilterBar');
      if (cfBar) { cfBar.style.display = 'none'; cfBar.innerHTML = ''; }
      const nTxFilters = renderTxFilterChips(fMonth, fAcc);
      if (q) list = list.filter(t => normFa(t.category + ' ' + t.notes + ' ' + t.fromAccount + ' ' + t.toAccount + ' ' + t.client).includes(q));
      const sumStrip = document.getElementById('walletFilteredSummary');
      if (sumStrip) {
        const netFilt = computeNetExpensesByCat(list);
        const rawInc = list.filter(t => t.type === 'درآمد' && !isReimbursementTx(t) && t.category !== 'قرض و دنگ').reduce((s, t) => s + t.amount, 0);
        const dispSum = (filterTxBucket === 'income') ? rawInc : (netFilt.total || rawInc);
        sumStrip.innerHTML = '<span>' + toFa(list.length) + ' تراکنش</span>' +
          ((filterTxCategory || filterTxBucket || q) ? ('<span style="font-weight:700;color:var(--text);">جمع خالص: ' + maskAmt(fmt(dispSum)) + ' ت</span>') : '');
      }

      const box = document.getElementById('transactionsList');
      const moreBtn = document.getElementById('txMoreBtn');
      if (!list.length) {
        box.innerHTML = (q || nTxFilters)
          ? emptyStateHtml('search', 'تراکنشی در این فیلتر ثبت نشده است.', 'پاک کردن جستجو و فیلترها', 'clearAllTxFilters(true)')
          : emptyStateHtml('tx', 'هنوز تراکنشی ثبت نشده است.', 'ثبت تراکنش', 'openQuickMenu()');
        moreBtn.style.display = 'none';
        return;
      }
      const dNum = d => jalaliToApproxDays(d) || -1;
      list = list.slice().sort((x, y) => dNum(y.date) - dNum(x.date));
      box.innerHTML = renderGroupedTxHtml(list.slice(0, txLimit), true);
      moreBtn.style.display = list.length > txLimit ? 'block' : 'none';
    }

    // ==================== تعرفه‌ها و هزینه‌های ثابت ====================
    function renderPresetBars() {
      const makeHtml = id => (state.presets || []).map(p =>
        '<button type="button" class="preset-pill" onclick="setMoneyInput(\'' + id + '\',' + p.amount + ')">' +
          escapeHtml(p.label) + ' (' + fmt(p.amount) + ')' +
        '</button>'
      ).join('');
      document.getElementById('wPresetsBar').innerHTML = makeHtml('wAmount');
      document.getElementById('bPresetsBar').innerHTML = makeHtml('bVidPrice');
    }

    function renderPresetsManage() {
      const box = document.getElementById('presetsManageList');
      const list = state.presets || [];
      box.innerHTML = list.length ? list.map((p, i) => (
        '<div class="row-card" style="display:flex;justify-content:space-between;align-items:center;padding:8px 11px;">' +
          '<div><strong>' + escapeHtml(p.label) + '</strong><div class="row-sub">' + fmt(p.amount) + ' تومان</div></div>' +
          '<div style="display:flex;gap:5px;">' +
            '<button class="mini-btn" onclick="editPreset(' + i + ')">ویرایش</button>' +
            '<button class="mini-btn del" onclick="removePreset(' + i + ')">حذف</button>' +
          '</div>' +
        '</div>'
      )).join('') : '<div class="empty-state">تعرفه‌ای ثبت نشده است.</div>';
    }

    function editPreset(idx) {
      const p = (state.presets || [])[idx];
      if (!p) return;
      document.getElementById('prEditIdx').value = String(idx);
      document.getElementById('prLabel').value = p.label;
      setMoneyInput('prAmount', p.amount);
      document.getElementById('prSubmitBtn').textContent = 'ذخیره ویرایش تعرفه';
    }

    function handleSavePreset(e) {
      e.preventDefault();
      const idxStr = document.getElementById('prEditIdx').value;
      const label = normFa(document.getElementById('prLabel').value);
      const amount = parseNum(document.getElementById('prAmount').value);
      if (!label || amount <= 0) return showToast('عنوان و مبلغ معتبر وارد کن');
      const updated = (state.presets || []).slice();
      if (idxStr !== '') updated[Number(idxStr)] = { ...updated[Number(idxStr)], label, amount };
      else updated.push({ id: genId('pr'), label, amount, type: 'ویدیو' });
      document.getElementById('prEditIdx').value = '';
      document.getElementById('prLabel').value = '';
      document.getElementById('prAmount').value = '';
      document.getElementById('prSubmitBtn').textContent = 'افزودن تعرفه';
      enqueueOp('savePresets', { presets: updated }, 'تعرفه‌ها ذخیره شد');
    }

    function removePreset(idx) {
      const updated = (state.presets || []).filter((_, i) => i !== idx);
      enqueueOp('savePresets', { presets: updated }, 'تعرفه حذف شد');
    }

    function renderFixedBillsManage() {
      const box = document.getElementById('fixedBillsList');
      const list = state.fixedBills || [];
      document.getElementById('applyAllBillsBtn').style.display = list.length ? 'block' : 'none';
      box.innerHTML = list.length ? list.map((b, i) => (
        '<div class="row-card" style="padding:9px 11px;">' +
          '<div class="row-top">' +
            '<div><strong>' + escapeHtml(b.label) + '</strong><div class="row-sub">' + escapeHtml(b.category) + '، ' + escapeHtml(b.fromAccount) + '</div></div>' +
            '<strong>' + fmt(b.amount) + ' تومان</strong>' +
          '</div>' +
          '<div class="row-foot" style="justify-content:flex-end;">' +
            '<button class="btn btn-primary btn-sm" style="flex:0 0 auto;" onclick="applySingleFixedBill(' + i + ')">ثبت برای امروز</button>' +
            '<button class="mini-btn" onclick="editFixedBill(' + i + ')">ویرایش</button>' +
            '<button class="mini-btn del" onclick="removeFixedBill(' + i + ')">حذف</button>' +
          '</div>' +
        '</div>'
      )).join('') : '<div class="empty-state">هنوز هزینه ثابت ماهانه‌ای تعریف نکردی.</div>';
    }

    function editFixedBill(idx) {
      const b = (state.fixedBills || [])[idx];
      if (!b) return;
      document.getElementById('fbEditIdx').value = String(idx);
      document.getElementById('fbLabel').value = b.label;
      setMoneyInput('fbAmount', b.amount);
      document.getElementById('fbCat').value = b.category;
      document.getElementById('fbAccount').value = b.fromAccount;
      document.getElementById('fbSubmitBtn').textContent = 'ذخیره ویرایش هزینه ثابت';
    }

    function handleSaveFixedBill(e) {
      e.preventDefault();
      const idxStr = document.getElementById('fbEditIdx').value;
      const label = normFa(document.getElementById('fbLabel').value);
      const amount = parseNum(document.getElementById('fbAmount').value);
      const category = document.getElementById('fbCat').value;
      const fromAccount = document.getElementById('fbAccount').value;
      if (!label || amount <= 0 || !fromAccount) return showToast('اطلاعات هزینه ثابت را کامل کن');
      const updated = (state.fixedBills || []).slice();
      if (idxStr !== '') updated[Number(idxStr)] = { ...updated[Number(idxStr)], label, amount, category, fromAccount };
      else updated.push({ id: genId('fb'), label, amount, category, fromAccount });
      document.getElementById('fbEditIdx').value = '';
      document.getElementById('fbLabel').value = '';
      document.getElementById('fbAmount').value = '';
      document.getElementById('fbSubmitBtn').textContent = '+ افزودن هزینه ثابت';
      enqueueOp('saveFixedBills', { bills: updated }, 'هزینه‌های ثابت ذخیره شد');
    }

    function removeFixedBill(idx) {
      const updated = (state.fixedBills || []).filter((_, i) => i !== idx);
      enqueueOp('saveFixedBills', { bills: updated }, 'حذف شد');
    }

    function applySingleFixedBill(idx) { const b = (state.fixedBills || [])[idx]; if (b) applyBills([b], '«' + b.label + '» ثبت شد'); }
    function applyAllFixedBills() { const l = state.fixedBills || []; if (l.length) applyBills(l, 'همه هزینه‌های ثابت ثبت شدند'); }

    function applyBills(bills, msg) {
      const d = todayJalali();
      const prepared = bills.map(b => ({ ...b, txId: genId('tx') }));
      closeSheet('settingsSheet');
      enqueueOp('applyFixedBillsBatch', { date: d, bills: prepared }, msg);
    }

    // ==================== CRUD فرم‌ها (همه مبتنی بر UUID) ====================
    function setWorkType(val) {
      document.getElementById('wType').value = val;
      document.querySelectorAll('#wTypePills .pill').forEach(p => p.classList.toggle('active', p.dataset.val === val));
      document.getElementById('wTitleLbl').textContent = val === 'ویدیو' ? 'عنوان ویدیو' : (val === 'روز ضبط' ? 'شرح روز ضبط' : 'لیست تجهیزات');
      if (!document.getElementById('wEditId').value) setWorkStatus(val === 'ویدیو' ? 'ضبط شده' : 'انجام شده');
    }
    function setWorkStatus(val) {
      document.getElementById('wStatus').value = val;
      document.querySelectorAll('#wStatusPills .pill').forEach(p => p.classList.toggle('active', p.dataset.val === val));
    }
    let __txCatManualLock = false;
    function setTxType(val, selectedCat) {
      __txCatManualLock = !!selectedCat;
      document.getElementById('txType').value = val;
      document.querySelectorAll('#txTypePills .pill').forEach(p => p.classList.toggle('active', p.dataset.val === val));
      document.getElementById('txAccLbl').textContent = val === 'هزینه' ? 'برداشت از کارت' : 'واریز به کارت';
      const cats = (val === 'هزینه' ? getExpenseCats() : getIncomeCats()).slice();
      setTimeout(() => { if (typeof updateSalaryOvertimeHint === 'function') updateSalaryOvertimeHint(); }, 0);
      if (selectedCat && !cats.includes(selectedCat)) cats.push(selectedCat);
      const act = selectedCat && cats.includes(selectedCat) ? selectedCat : cats[0];
      document.getElementById('txCategory').value = act;
      document.getElementById('txCatPills').innerHTML = cats.map(c =>
        '<button type="button" class="pill' + (c === act ? ' active' : '') + '" data-val="' + escapeHtml(c) + '" onclick="setTxCat(\'' + escapeHtml(c).replace(/'/g, "\\'") + '\', true)">' + escapeHtml(c) + '</button>'
      ).join('') + '<button type="button" class="pill pill-add-cat" onclick="promptAddCustomCat()">+ جدید</button>';
    }
    function setTxCat(val, isManual) {
      if (isManual) __txCatManualLock = true;
      document.getElementById('txCategory').value = val;
      document.querySelectorAll('#txCatPills .pill').forEach(p => p.classList.toggle('active', p.dataset.val === val));
    }
    function promptAddCustomCat() {
      const name = prompt('نام دسته‌بندی جدید (مثلاً: ورزش، اینترنت، هدیه):');
      const clean = normFa(name || '').trim();
      if (!clean || clean.length < 2) return;
      const t = document.getElementById('txType').value || 'هزینه';
      const cur = getCustomCats();
      const list = t === 'هزینه' ? cur.expense : cur.income;
      if (!list.includes(clean)) {
        list.push(clean);
        saveCustomCats(cur);
      }
      setTxType(t, clean);
      showToast('دسته «' + clean + '» اضافه و در شیت ذخیره شد');
    }
    function inferExpenseCategoryFromText(rawText) {
      const txt = normFa(rawText || '');
      if (!txt || txt.length < 2) return '';
      const learned = getLearnedCatMap();
      const lcat = window.JibEngine ? JibEngine.matchLearned(txt, learned) : '';
      if (lcat) return lcat;
      const cust = getCustomCats().expense;
      for (const c of cust) {
        if (c && txt.includes(normFa(c))) return c;
      }
      if (/(دارو|داروخانه|قرص|شربت|پزشک|دکتر|ویزیت|آزمایش|دندان|دندون|درمان|بیمارستان|نسخه|مکمل|ویتامین|آنتی‌بیوتیک|کلینیک|عینک|تست)/.test(txt)) return 'دارو و درمان';
      if (/(ناهار|شام|صبحانه|کافه|غذا|قهوه|چای|بستنی|خوراک|ساندویچ|پیتزا|برگر|رستوران|فست‌فود|فست فود|سوپرمارکت|میوه|نان|نون|آب معدنی|شیرینی|کیک|خوراکی|آجیل|خرید خونه|بقالی|نوشیدنی|آبمیوه)/.test(txt)) return 'خوراک';
      if (/(اسنپ|تپسی|بنزین|پمپ بنزین|تاکسی|مترو|اتوبوس|رفت‌وآمد|کرایه|پارکینگ|تعمیرگاه|کارواش|روغن|پنچر|بلیت|آژانس|موتور|پیک|عوارض)/.test(txt)) return 'رفت‌وآمد';
      if (/(قسط|وام|قبض|اینترنت|شارژ|اجاره|برق|گاز|قبض آب|بیمه|مالیات|تلفن|موبایل|بسته|شارژ ساختمان|ودیعه|رهن|سیم‌کارت)/.test(txt)) return 'قسط و قبض';
      if (/(تجهیزات|لنز|دوربین|میکروفون|نور|ادیت|هارد|باتری|مموری|کارت حافظه|سه پایه|کابل|پلاگین|اشتراک|فونت|استودیو|پروژه|تدوین|پرینتر|لپ‌تاپ|لپتاپ|مانیتور|کیبورد|موس|آداپتور|رم کامپیوتر|رم سیستم|هارد اکسترنال)/.test(txt)) return 'تجهیزات و کار';
      if (/(لباس|کفش|شلوار|تیشرت|تی‌شرت|پیرهن|کاپشن|عطر|ادکلن|آرایشگاه|اصلاح|باشگاه|ورزش|هدیه|کادو|کتاب|کیف|ساعت|گوشی|شخصی|لوازم بهداشتی|شامپو|مسواک)/.test(txt)) return 'خرید شخصی';
      return '';
    }
    function autoSelectCatFromNote(val) {
      if (__txCatManualLock) return;
      if (document.getElementById('txType').value !== 'هزینه') return;
      const guessed = inferExpenseCategoryFromText(val);
      if (guessed && getExpenseCats().includes(guessed)) {
        setTxCat(guessed, false);
      }
    }

    function submitBatchShoot(e) {
      e.preventDefault();
      const client = document.getElementById('bClient').value;
      const date = normalizeDateStr(document.getElementById('bDate').value, true);
      if (!client || !date) return showToast('کارفرما و تاریخ معتبر (YYYY/MM/DD) وارد کن');

      const hours = parseNum(document.getElementById('bHours').value);
      const shootFee = parseNum(document.getElementById('bShootFee').value);
      const gearDesc = document.getElementById('bGearDesc').value.trim();
      const gearFee = parseNum(document.getElementById('bGearFee').value);
      const gearCard = document.getElementById('bGearPaidSelf').checked ? document.getElementById('bGearCard').value : '';
      const vCount = Math.min(Math.max(Math.round(parseNum(document.getElementById('bVidCount').value)), 0), 30);
      const vPrefix = normFa(document.getElementById('bVidPrefix').value) || 'ریلز';
      const vPrice = parseNum(document.getElementById('bVidPrice').value);
      const dueDate = normalizeDateStr(document.getElementById('bDueDate').value, true);
      if (!dueDate && normFa(document.getElementById('bDueDate').value).trim()) return showToast('تاریخ تحویل معتبر نیست');
      const notes = document.getElementById('bNotes').value.trim();

      const items = [];
      if (shootFee > 0 || hours > 0) {
        items.push({ id: genId('wk'), type: 'روز ضبط', title: hours > 0 ? ('ضبط حضوری ' + toFa(hours) + ' ساعته') : 'ضبط حضوری', qty: hours || 1, status: 'انجام شده', amount: shootFee, notes: notes, dueDate: '' });
      }
      if (gearFee > 0) {
        items.push({ id: genId('wk'), type: 'اجاره تجهیزات', title: gearDesc || 'اجاره تجهیزات روز ضبط', qty: 1, status: 'انجام شده', amount: gearFee, notes: notes, dueDate: '', paidFromAccount: gearCard, linkedTxId: gearCard ? genId('tx') : '' });
      }
      const startSeq = getNextVideoSeqForClient(client, vPrefix);
      for (let i = 0; i < vCount; i++) {
        items.push({ id: genId('wk'), type: 'ویدیو', title: vPrefix + ' ' + (startSeq + i), qty: 1, status: 'ضبط شده', amount: vPrice, notes: notes, dueDate: dueDate });
      }
      if (!items.length) return showToast('حداقل یک مورد وارد کن');

      clearFormDraft('batch');
      closeSheet('batchSheet');
      enqueueOp('addShootDayBatch', { client, date, items }, 'روز ضبط و ' + toFa(vCount) + ' ویدیو ثبت شد');
    }

    function openEditWork(id) {
      const it = state.workItems.find(i => i.id === id);
      if (!it) return;
      populateDropdowns(true);
      document.getElementById('wEditId').value = it.id;
      document.getElementById('workSheetTitle').textContent = 'ویرایش کار / ویدیو';
      document.getElementById('wSubmitBtn').textContent = 'ذخیره تغییرات';
      document.getElementById('wClient').value = it.client;
      setWorkType(it.type);
      document.getElementById('wTitle').value = it.title;
      document.getElementById('wDate').value = it.date;
      document.getElementById('wQty').value = it.qty;
      setWorkStatus(it.status);
      setMoneyInput('wAmount', it.amount);
      document.getElementById('wDueDate').value = it.dueDate || '';
      document.getElementById('wNotes').value = it.notes || '';
      document.getElementById('wPaidSelfWrap').style.display = 'none';
      document.getElementById('wCardWrap').style.display = 'none';
      renderPresetBars();
      openSheet('workSheet');
    }

    function submitWork(e) {
      e.preventDefault();
      const editId = document.getElementById('wEditId').value;
      const date = normalizeDateStr(document.getElementById('wDate').value, true);
      if (!date) return showToast('فرمت تاریخ باید YYYY/MM/DD باشد');
      if (normFa(document.getElementById('wDueDate').value).trim() && !normalizeDateStr(document.getElementById('wDueDate').value, true)) return showToast('تاریخ تحویل معتبر نیست');
      const paidSelf = !editId && document.getElementById('wPaidSelf').checked;
      const payload = {
        id: editId || genId('wk'),
        client: document.getElementById('wClient').value,
        type: document.getElementById('wType').value,
        title: normFa(document.getElementById('wTitle').value),
        date: date,
        qty: parseNum(document.getElementById('wQty').value) || 1,
        status: document.getElementById('wStatus').value,
        amount: parseNum(document.getElementById('wAmount').value),
        dueDate: normalizeDateStr(document.getElementById('wDueDate').value, true),
        notes: document.getElementById('wNotes').value.trim(),
        paidFromAccount: paidSelf ? document.getElementById('wPaidCard').value : '',
        linkedTxId: paidSelf ? genId('tx') : ''
      };
      clearFormDraft('work');
      closeSheet('workSheet');
      enqueueOp(editId ? 'updateWorkItem' : 'addWorkItem', payload, editId ? 'تغییرات ذخیره شد' : 'ثبت شد');
    }

    function handleDeleteWork(id) {
      enqueueOp('deleteWorkItem', { id: id }, null, { label: 'کار حذف شد', delayMs: 5000 });
      // بعد از پایان مهلت «برگرداندن»، اگر کار واقعاً حذف شده بود، لینک یادآورها پاک شود
      setTimeout(() => { if (!state.workItems.some(w => w.id === id)) clearReminderWorkLinks([id]); }, 5600);
    }
    function clearReminderWorkLinks(ids) {
      const set = new Set(ids || []);
      if (!set.size) return;
      const rems = getReminders();
      let ch = false;
      rems.forEach(r => { if (r.linkedWorkId && set.has(r.linkedWorkId)) { r.linkedWorkId = ''; ch = true; } });
      if (ch) { saveReminders(rems); if (typeof renderReminders === 'function') renderReminders(); }
    }

    function openEditPayment(id) {
      const p = state.payments.find(x => x.id === id);
      if (!p) return;
      populateDropdowns(true);
      document.getElementById('pEditId').value = p.id;
      document.getElementById('paySheetTitle').textContent = 'ویرایش دریافتی کارفرما';
      document.getElementById('pSubmitBtn').textContent = 'ذخیره تغییرات';
      document.getElementById('pClient').value = p.client;
      document.getElementById('pToAccount').value = p.toAccount || '';
      setPaymentDepositMode(p.toAccount ? 'new' : 'existing');
      document.getElementById('pDate').value = p.date;
      document.getElementById('pMethod').value = p.method || 'کارت به کارت';
      setMoneyInput('pAmount', p.amount);
      document.getElementById('pNotes').value = p.notes || '';
      updateSettleBtn();
      openSheet('paymentSheet');
    }

    function setPaymentDepositMode(mode) {
      const m = mode === 'existing' ? 'existing' : 'new';
      const inp = document.getElementById('pDepositMode'); if (inp) inp.value = m;
      document.querySelectorAll('#pDepositModePills .pill').forEach(p => p.classList.toggle('active', p.dataset.val === m));
      const wrap = document.getElementById('pToAccountWrap'); if (wrap) wrap.style.display = m === 'new' ? '' : 'none';
      const hint = document.getElementById('pExistingHint'); if (hint) hint.style.display = m === 'existing' ? 'block' : 'none';
    }
    function submitPayment(e) {
      e.preventDefault();
      const editId = document.getElementById('pEditId').value;
      const date = normalizeDateStr(document.getElementById('pDate').value, true);
      const amount = parseNum(document.getElementById('pAmount').value);
      const clientName = document.getElementById('pClient').value;
      if (!clientName) return showToast('ابتدا یک کارفرما اضافه کن');
      if (!date || amount <= 0) return showToast('تاریخ و مبلغ معتبر وارد کن');
      const depMode = (document.getElementById('pDepositMode') || {}).value || 'new';
      const toAccount = depMode === 'existing' ? '' : document.getElementById('pToAccount').value;
      let notes = document.getElementById('pNotes').value.trim();
      if (depMode === 'existing' && !notes) notes = 'پیش‌پرداخت قبلی (لحاظ‌شده در موجودی کارت)';
      const payload = {
        id: editId || genId('py'),
        client: document.getElementById('pClient').value,
        toAccount: toAccount,
        linkedTxId: toAccount ? genId('tx') : '',
        date: date,
        method: document.getElementById('pMethod').value.trim(),
        amount: amount,
        notes: notes
      };
      closeSheet('paymentSheet');
      enqueueOp(editId ? 'updatePayment' : 'addPayment', payload, editId ? 'واریزی بروزرسانی شد' : (depMode === 'existing' ? 'پیش‌پرداخت قبلی در حساب کارفرما ثبت شد' : 'دریافتی ثبت شد'));
    }

    function handleDeletePayment(id) {
      enqueueOp('deletePayment', { id: id }, null, { label: 'واریزی حذف شد', delayMs: 5000 });
    }

    function openEditTx(id) {
      const t = state.transactions.find(x => x.id === id);
      if (!t) return;
      populateDropdowns(true);
      if (t.type === 'انتقال') {
        document.getElementById('trEditId').value = t.id;
        document.getElementById('trSheetTitle').textContent = 'ویرایش انتقال';
        document.getElementById('trSubmitBtn').textContent = 'ذخیره تغییرات';
        document.getElementById('trFrom').value = t.fromAccount;
        document.getElementById('trTo').value = t.toAccount;
        setMoneyInput('trAmount', t.amount);
        document.getElementById('trDate').value = t.date;
        document.getElementById('trNotes').value = t.notes || '';
        openSheet('transferSheet');
      } else {
        document.getElementById('txEditId').value = t.id;
        document.getElementById('txSheetTitle').textContent = 'ویرایش تراکنش';
        document.getElementById('txSubmitBtn').textContent = 'ذخیره تغییرات';
        setTxType(t.type, t.category);
        document.getElementById('txAccount').value = t.type === 'هزینه' ? t.fromAccount : t.toAccount;
        setMoneyInput('txAmount', t.amount);
        document.getElementById('txDate').value = t.date;
        document.getElementById('txNotes').value = t.notes || '';
        renderFreqChips('txFreqChips', 'tx'); openSheet('txSheet');
      }
    }

    function submitTx(e) {
      e.preventDefault();
      const editId = document.getElementById('txEditId').value;
      const date = normalizeDateStr(document.getElementById('txDate').value, true);
      const amount = parseNum(document.getElementById('txAmount').value);
      if (!date || amount <= 0) return showToast('تاریخ و مبلغ معتبر وارد کن');
      const type = document.getElementById('txType').value;
      const acc = document.getElementById('txAccount').value;
      if (!acc) return showToast('ابتدا یک کارت بانکی تعریف کن');
      const existingTx = editId ? state.transactions.find(x => x.id === editId) : null;
      let txNotesVal = document.getElementById('txNotes').value.trim();
      if (!editId && type === 'درآمد' && document.getElementById('txCategory').value === 'حقوق ماهانه') {
        const sc = getSalaryConfig();
        if (sc && sc.amount > 0 && amount > sc.amount && !txNotesVal.includes('اضافه‌کار')) {
          txNotesVal = (txNotesVal || 'حقوق ماهانه') + ' (اضافه‌کار: +' + fmt(amount - sc.amount) + ' ت)';
        }
      }
      const payload = {
        id: editId || genId('tx'),
        date: date, type: type, category: document.getElementById('txCategory').value,
        fromAccount: type === 'هزینه' ? acc : '', toAccount: type === 'درآمد' ? acc : '',
        client: existingTx ? (existingTx.client || '') : '', amount: amount, notes: txNotesVal
      };
      if (type === 'هزینه' && payload.notes && (__txCatManualLock || (existingTx && existingTx.category !== payload.category))) learnVoiceCategory(payload.notes, payload.category);
      if (editId) {
        if (!updateTxSmart(payload, 'تراکنش ویرایش شد')) return;
        closeSheet('txSheet');
        return;
      }
      closeSheet('txSheet');
      setLastTrackedTxId(payload.id);
      enqueueOp('addTransaction', payload, 'تراکنش ثبت شد');
    }

    function submitTransfer(e) {
      e.preventDefault();
      const editId = document.getElementById('trEditId').value;
      const date = normalizeDateStr(document.getElementById('trDate').value, true);
      const fromAcc = document.getElementById('trFrom').value;
      const toAcc = document.getElementById('trTo').value;
      const amount = parseNum(document.getElementById('trAmount').value);
      if (!date || amount <= 0 || fromAcc === toAcc) return showToast('حساب مبدأ/مقصد و مبلغ معتبر وارد کن');
      const toObj = state.accounts.find(a => a.name === toAcc);
      const payload = {
        id: editId || genId('tx'),
        date: date, type: 'انتقال', category: (toObj && toObj.type === 'باکس بلو') ? 'انتقال به باکس' : 'کارت به کارت',
        fromAccount: fromAcc, toAccount: toAcc, client: '', amount: amount, notes: document.getElementById('trNotes').value.trim()
      };
      closeSheet('transferSheet');
      enqueueOp(editId ? 'updateTransaction' : 'addTransaction', payload, editId ? 'انتقال ویرایش شد' : 'انتقال انجام شد');
    }

    // تراکنشی که از یک دریافتی کارفرما یا کار ساخته شده (refId) باید از همان منبع حذف/ویرایش شود
    function getTxSource(t) {
      if (!t || !t.refId) return null;
      const pay = state.payments.find(p => p.id === t.refId);
      if (pay) return { kind: 'payment', pay: pay };
      const work = state.workItems.find(w => w.id === t.refId);
      if (work) return { kind: 'work', work: work };
      return null;
    }
    // خروجی: true یعنی حذف انجام شد
    function deleteTxSmart(id, toastMsg, undoOptions) {
      const t = state.transactions.find(x => x.id === id);
      const src = getTxSource(t);
      if (src && src.kind === 'work') {
        showToast('این تراکنش مربوط به کار «' + src.work.title + '» (' + src.work.client + ') است؛ از خود کار ویرایش یا حذفش کن');
        return false;
      }
      if (src && src.kind === 'payment') {
        enqueueOp('deletePayment', { id: src.pay.id }, undoOptions ? null : (toastMsg ? toastMsg + ' (دریافتی کارفرما هم حذف شد)' : ''), undoOptions ? Object.assign({}, undoOptions, { label: 'دریافتی ' + src.pay.client + ' و تراکنشش حذف شد' }) : undefined);
        return true;
      }
      enqueueOp('deleteTransaction', { id: id }, undoOptions ? null : toastMsg, undoOptions);
      return true;
    }
    // ویرایش تراکنش متصل به دریافتی: همان دریافتی ویرایش شود تا طلب کارفرما و موجودی کارت هماهنگ بماند
    function updateTxSmart(payload, toastMsg) {
      const t = state.transactions.find(x => x.id === payload.id);
      const src = getTxSource(t);
      if (src && src.kind === 'work') {
        showToast('این تراکنش مربوط به کار «' + src.work.title + '» است؛ از خود کار ویرایشش کن');
        return false;
      }
      if (src && src.kind === 'payment') {
        if (payload.type !== 'درآمد') { showToast('این تراکنش دریافتی کارفرماست و فقط می‌تواند واریز باشد'); return false; }
        enqueueOp('updatePayment', {
          id: src.pay.id, date: payload.date, client: src.pay.client, amount: payload.amount,
          method: src.pay.method || '', notes: payload.notes || src.pay.notes || '', toAccount: payload.toAccount || src.pay.toAccount || ''
        }, toastMsg ? toastMsg + ' (دریافتی کارفرما هم به‌روز شد)' : '');
        return true;
      }
      enqueueOp('updateTransaction', payload, toastMsg);
      return true;
    }
    function handleDeleteTx(id) {
      deleteTxSmart(id, '', { label: 'تراکنش حذف شد', delayMs: 5000 });
    }

    function openAccountModal(defaultType, editObj) {
      if (editObj) {
        document.getElementById('accEditId').value = editObj.id;
        document.getElementById('accName').value = editObj.name;
        setMoneyInput('accInitial', editObj.initialBalance || 0);
        document.getElementById('accCardNum').value = editObj.cardNumber || '';
        document.getElementById('accNotes').value = editObj.notes || '';
        setAccType(editObj.type || 'کارت بانکی', true);
        document.getElementById('accSubmitBtn').textContent = 'ذخیره تغییرات';
        document.getElementById('accArchiveBtn').style.display = 'block';
      } else {
        document.getElementById('accEditId').value = '';
        document.getElementById('accName').value = '';
        document.getElementById('accInitial').value = '0';
        document.getElementById('accCardNum').value = '';
        document.getElementById('accNotes').value = '';
        setAccType(defaultType || 'کارت بانکی', false);
        document.getElementById('accSubmitBtn').textContent = 'ذخیره';
        document.getElementById('accArchiveBtn').style.display = 'none';
      }
      openSheet('accountSheet');
    }
    function openEditAccountById(id) { const a = state.accounts.find(x => x.id === id); if (a) openAccountModal(a.type, a); }

    function setAccType(val, isEdit) {
      document.getElementById('accType').value = 'کارت بانکی';
      document.getElementById('accModalTitle').textContent = isEdit ? 'ویرایش کارت بانکی' : 'افزودن کارت بانکی';
      document.getElementById('accNameLbl').textContent = 'نام کارت بانکی';
      document.getElementById('accCardNumWrap').style.display = 'block';
    }

    function submitAccount(e) {
      e.preventDefault();
      const editId = document.getElementById('accEditId').value;
      const name = normFa(document.getElementById('accName').value);
      if (!name) return showToast('نام حساب الزامی است');
      if (!editId && state.accounts.some(a => a.name === name)) return showToast('این نام از قبل وجود دارد');
      const payload = {
        id: editId || genId('ac'),
        name: name, type: document.getElementById('accType').value,
        initialBalance: parseNum(document.getElementById('accInitial').value),
        cardNumber: document.getElementById('accType').value === 'باکس بلو' ? '' : document.getElementById('accCardNum').value.trim(),
        notes: document.getElementById('accNotes').value.trim()
      };
      const prevAcc = editId ? state.accounts.find(a => a.id === editId) : null;
      const oldAccName = prevAcc ? prevAcc.name : '';
      closeSheet('accountSheet');
      enqueueOp(editId ? 'updateAccount' : 'addAccount', payload, editId ? 'حساب ویرایش شد' : 'حساب اضافه شد');
      if (oldAccName && oldAccName !== name) {
        const subs = getSubs(); let sc = false;
        subs.forEach(s => {
          if (s.card === oldAccName) { s.card = name; sc = true; }
          if (s.lastPaidCard === oldAccName) { s.lastPaidCard = name; sc = true; }
          if (s.reimbursedCard === oldAccName) { s.reimbursedCard = name; sc = true; }
          Object.values(s.history || {}).forEach(e => {
            if (!e) return;
            if (e.paidCard === oldAccName) { e.paidCard = name; sc = true; }
            if (e.reimbCard === oldAccName) { e.reimbCard = name; sc = true; }
          });
        });
        if (sc) saveSubs(subs);
        const lbs = getLockedBills(); let lc = false;
        lbs.forEach(b => { if (b.card === oldAccName) { b.card = name; lc = true; } });
        if (lc) saveLockedBills(lbs);
        const gls = getGoals(); let gc = false;
        gls.forEach(g => { if (g.mode !== 'box' && g.card === oldAccName) { g.card = name; gc = true; } });
        if (gc) saveGoals(gls);
        const dbs = getDebts(); let dc = false;
        dbs.forEach(d => { if (d.card === oldAccName) { d.card = name; dc = true; } });
        if (dc) saveDebts(dbs);
        const rems = getReminders(); let rc = false;
        rems.forEach(r => { if (r.card === oldAccName) { r.card = name; rc = true; } });
        if (rc) saveReminders(rems);
        try {
          const salCfg = getSalaryConfig();
          if (salCfg && salCfg.account === oldAccName) {
            salCfg.account = name;
            localStorage.setItem('cutkif_salary_cfg', JSON.stringify(salCfg));
            queueCloudExtrasSync('appExtras', getAppExtrasObj());
          }
        } catch (e) {}
        try {
          if (localStorage.getItem(INV_CARD_KEY) === oldAccName) {
            localStorage.setItem(INV_CARD_KEY, name);
            queueCloudExtrasSync('appExtras', getAppExtrasObj());
          }
          const cOrd = getSavedCardOrder();
          if (cOrd.includes(oldAccName)) saveCardOrder(cOrd.map(x => x === oldAccName ? name : x));
        } catch (e) {}
      }
    }

    function handleArchiveAccount() {
      const id = document.getElementById('accEditId').value;
      if (!id) return;
      const acc = state.accounts.find(a => a.id === id);
      const hasTx = acc && state.transactions.some(t => t.fromAccount === acc.name || t.toAccount === acc.name);
      closeSheet('accountSheet');
      if (hasTx) {
        if (!confirm('این حساب تراکنش دارد؛ برای حفظ تاریخچه مالی بایگانی (مخفی) شود؟')) return;
        enqueueOp('archiveAccount', { id: id, archived: true }, 'حساب بایگانی شد (تاریخچه محفوظ ماند)');
      } else {
        if (!confirm('این حساب هیچ تراکنشی ندارد؛ حذف شود؟')) return;
        enqueueOp('deleteAccount', { id: id }, 'حساب حذف شد');
      }
    }

    function openClientModal() { document.getElementById('newClientName').value = ''; openSheet('clientSheet'); }
    function submitClient(e) {
      e.preventDefault();
      const name = normFa(document.getElementById('newClientName').value);
      if (!name) return;
      if (state.clients.some(c => c.name === name)) return showToast('این کارفرما از قبل وجود دارد');
      closeSheet('clientSheet');
      enqueueOp('addClient', { id: genId('cl'), name: name }, 'کارفرما اضافه شد');
    }

    // ==================== راه‌اندازی، App Shortcuts و پس‌زمینه ====================
    if (EMBEDDED_ICON_URI && EMBEDDED_ICON_URI.startsWith('data:image')) {
      document.getElementById('headerLogoImg').src = EMBEDDED_ICON_URI;
      document.getElementById('pinLogoImg').src = EMBEDDED_ICON_URI;
    }

    if (navigator.storage && navigator.storage.persist) {
      navigator.storage.persist().catch(() => {});
    }

    let __swReg = null;
    let __swReloaded = false;
    function forceCheckUpdate() {
      if (!('serviceWorker' in navigator)) { location.reload(); return; }
      showToast('در حال بررسی نسخه جدید...');
      Promise.resolve(__swReg ? __swReg.update() : navigator.serviceWorker.getRegistration().then(r => r && r.update()))
        .then(() => {
          if (window.caches) {
            return caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k))));
          }
        })
        .then(() => { location.reload(); })
        .catch(() => { location.reload(); });
    }
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (__swReloaded) return;
        __swReloaded = true;
        location.reload();
      });
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(reg => {
        __swReg = reg;
        if (reg.waiting) reg.waiting.postMessage('SKIP_WAITING');
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              nw.postMessage('SKIP_WAITING');
            }
          });
        });
        reg.update().catch(() => {});
      }).catch(() => {});
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && __swReg) {
          __swReg.update().catch(() => {});
        }
      });
    }

    window.addEventListener('online', () => { showToast('اینترنت وصل شد، در حال همگام‌سازی...'); syncNow(false); });
    window.addEventListener('offline', () => { updateSyncUI('offline', 'حالت آفلاین فعال'); });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        bgHiddenAt = Date.now();
      } else {
        if (bgHiddenAt && (Date.now() - bgHiddenAt) >= getLockTimeoutMs()) openPinLockIfEnabled();
        if (offlineQueue.length && navigator.onLine) scheduleFlush();
      }
    });

    // تایمر ۶۰ ثانیه‌ای برای ارسال خودکار صف آفلاین
    setInterval(() => {
      if (offlineQueue.length && navigator.onLine && !isSyncing) scheduleFlush();
    }, 60000);


    // ==================== ۱. کشیدن به پایین برای همگام‌سازی (Pull-to-Refresh) ====================
    (function setupPullToRefresh() {
      let startY = 0, pulling = false, pulledDist = 0;
      const ind = document.getElementById('ptrIndicator');
      window.addEventListener('touchstart', (e) => {
        if (window.scrollY > 2 || anySheetOpen() || isSyncing) { pulling = false; return; }
        startY = e.touches[0].clientY;
        pulling = true;
        pulledDist = 0;
      }, { passive: true });
      window.addEventListener('touchmove', (e) => {
        if (!pulling) return;
        const dy = e.touches[0].clientY - startY;
        if (dy <= 0) { pulling = false; return; }
        pulledDist = Math.min(dy * 0.45, 76);
        if (pulledDist > 12 && ind) {
          ind.classList.add('visible');
          ind.style.transform = 'translate(-50%, ' + Math.round(pulledDist - 36) + 'px)';
          ind.textContent = pulledDist >= 56 ? '↻ رها کن برای همگام‌سازی' : '↓ بکش برای همگام‌سازی';
        }
      }, { passive: true });
      window.addEventListener('touchend', () => {
        if (!pulling) return;
        pulling = false;
        if (ind) {
          ind.classList.remove('visible');
          ind.style.transform = 'translate(-50%, -48px)';
        }
        if (pulledDist >= 56) syncNow(true);
        pulledDist = 0;
      }, { passive: true });
    })();

    // ==================== ۲. پیش‌نویس خودکار فرم‌ها (Auto-Draft) ====================
    const DRAFT_FIELDS = {
      batch: ['bClient', 'bDate', 'bHours', 'bShootFee', 'bGearDesc', 'bGearFee', 'bVidCount', 'bVidPrefix', 'bVidPrice', 'bDueDate', 'bNotes'],
      work: ['wClient', 'wTitle', 'wQty', 'wAmount', 'wDate', 'wDueDate', 'wNotes']
    };
    function saveFormDraft(kind) {
      if (kind === 'work' && document.getElementById('wEditId').value) return;
      const fields = DRAFT_FIELDS[kind];
      if (!fields) return;
      const data = {};
      let hasAny = false;
      fields.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          data[id] = el.value;
          if (id !== 'bDate' && id !== 'wDate' && id !== 'bVidCount' && id !== 'bVidPrefix' && id !== 'wQty' && String(el.value || '').trim()) hasAny = true;
        }
      });
      try {
        if (hasAny) localStorage.setItem('cutkif_draft_' + kind, JSON.stringify(data));
        else localStorage.removeItem('cutkif_draft_' + kind);
      } catch (e) {}
    }
    function restoreFormDraft(kind) {
      const pill = document.getElementById(kind + 'DraftPill');
      if (pill) pill.classList.remove('show');
      try {
        const raw = localStorage.getItem('cutkif_draft_' + kind);
        if (!raw) return false;
        const data = JSON.parse(raw);
        Object.keys(data || {}).forEach(id => {
          const el = document.getElementById(id);
          if (el && data[id] !== undefined && data[id] !== '') el.value = data[id];
        });
        if (pill) pill.classList.add('show');
        return true;
      } catch (e) { return false; }
    }
    function clearFormDraft(kind) {
      try { localStorage.removeItem('cutkif_draft_' + kind); } catch (e) {}
      const pill = document.getElementById(kind + 'DraftPill');
      if (pill) pill.classList.remove('show');
    }

    // ==================== ۳. خلاصه عملکرد ماهانه ====================
    function openMonthlySummary() {
      const sel = document.getElementById('msMonthSelect');
      const months = new Set([monthKeyFromDate(todayJalali())]);
      state.transactions.forEach(t => { const m = monthKeyFromDate(t.date); if (m) months.add(m); });
      state.workItems.forEach(w => { const m = monthKeyFromDate(w.date); if (m) months.add(m); });
      const sorted = Array.from(months).sort().reverse();
      sel.innerHTML = sorted.map(m => '<option value="' + m + '">' + formatMonthLabel(m) + '</option>').join('');
      renderMonthlySummary();
      openSheet('monthlySummarySheet');
    }
    function renderMonthlySummary() {
      const m = document.getElementById('msMonthSelect').value;
      const txs = state.transactions.filter(t => monthKeyFromDate(t.date) === m);
      const works = state.workItems.filter(w => monthKeyFromDate(w.date) === m && w.status !== 'لغو شده');
      const qSum = arr => arr.reduce((s, w) => s + (Number(w.qty) || 1), 0);
      const deliveredVids = qSum(works.filter(w => w.type === 'ویدیو' && w.status === 'تحویل شده'));
      const pendingVids = qSum(works.filter(w => w.type === 'ویدیو' && (w.status === 'ضبط شده' || w.status === 'در حال ادیت')));
      const salaryInc = txs.filter(t => t.type === 'درآمد' && t.category === 'حقوق ماهانه').reduce((s, t) => s + t.amount, 0);
      const projInc = txs.filter(t => t.type === 'درآمد' && (t.category === 'درآمد پروژه' || t.client)).reduce((s, t) => s + t.amount - incomeLiabilityOf(t), 0);
      const totalInc = realIncomeOf(txs);
      const totalExp = netExpenseOf(txs);
      const netSave = totalInc - totalExp;

      const byClient = {};
      works.filter(w => w.status === 'تحویل شده' || w.status === 'انجام شده').forEach(w => { byClient[w.client] = (byClient[w.client] || 0) + w.amount; });
      const topEntry = Object.entries(byClient).sort((a, b) => b[1] - a[1])[0];

      document.getElementById('msContent').innerHTML =
        '<div class="ms-hero">' +
          '<div class="ms-lbl">پس‌انداز خالص ' + escapeHtml(formatMonthLabel(m)) + '</div>' +
          '<div class="ms-val" style="font-size:22px;color:' + (netSave >= 0 ? 'var(--success)' : 'var(--danger)') + ';">' + maskAmt(fmtSigned(netSave)) + ' تومان</div>' +
        '</div>' +
        '<div class="ms-grid">' +
          '<div class="ms-box"><div class="ms-lbl">درآمد پروژه‌ها</div><div class="ms-val" style="color:var(--success);">' + maskAmt(fmt(projInc)) + '</div></div>' +
          '<div class="ms-box"><div class="ms-lbl">حقوق ماهانه</div><div class="ms-val" style="color:var(--primary);">' + maskAmt(fmt(salaryInc)) + '</div></div>' +
          '<div class="ms-box"><div class="ms-lbl">جمع کل هزینه‌ها</div><div class="ms-val" style="color:var(--danger);">' + maskAmt(fmt(totalExp)) + '</div></div>' +
          (typeof modelWorkStatBox === 'function' ? modelWorkStatBox(works, deliveredVids, pendingVids) : '<div class="ms-box"><div class="ms-lbl">ویدیوهای تحویلی</div><div class="ms-val">' + toFa(deliveredVids) + ' <span style="font-size:11px;color:var(--muted);">(' + toFa(pendingVids) + ' در ادیت)</span></div></div>') +
        '</div>' +
        (topEntry
          ? '<div class="row-card" style="margin-bottom:0;"><div class="row-top" style="align-items:center;"><span class="row-title">برترین کارفرمای ماه</span><strong style="color:var(--primary);">' + escapeHtml(topEntry[0]) + '</strong></div><div class="row-sub">مجموع کار تحویلی: ' + maskAmt(fmt(topEntry[1])) + ' تومان</div></div>'
          : '<div class="row-sub" style="text-align:center;">در این ماه هنوز کار تحویلی ثبت نشده است.</div>') +
        '<div class="row-card" style="margin-top:8px;margin-bottom:0;border-color:var(--primary);">' +
          '<div class="row-head"><span class="row-title">پیش‌بینی مانده پایان ماه</span><strong style="color:var(--primary);">' + maskAmt(fmtSigned(getActiveTotalBalance() + state.clients.reduce((s,c)=>s+Math.max(0,c.balance),0) - getTotalLockedThisMonth())) + ' تومان</strong></div>' +
          '<div class="row-sub">موجودی فعلی + طلب کارفرماها − مبالغ قفل‌شده باقی‌مانده این ماه</div>' +
        '</div>' +
        (typeof monthReviewHtml === 'function' ? monthReviewHtml(m) : '');
    }

    // ==================== ۴. اقساط و یادآورهای سررسید ====================
    const REM_KEY = 'cutkif_reminders_v1';
    function getReminders() {
      try { const a = JSON.parse(localStorage.getItem(REM_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
    }
    function saveReminders(arr) {
      try { localStorage.setItem(REM_KEY, JSON.stringify(arr)); } catch (e) {}
      queueCloudExtrasSync('reminders', arr);
    }
    function daysUntilJalali(dateStr) {
      const p = parseJalaliParts(dateStr);
      if (!p) return 9999;
      const [gy, gm, gd] = jalaliToGregorian(p[0], p[1], p[2]);
      const target = new Date(gy, gm - 1, gd);
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      return Math.round((target - today) / 86400000);
    }
    function setTasksSubTab(tab) {
      document.getElementById('segTaskWorks').classList.toggle('active', tab === 'works');
      document.getElementById('segTaskReminders').classList.toggle('active', tab === 'reminders');
      document.getElementById('tasksWorksPane').style.display = tab === 'works' ? 'block' : 'none';
      document.getElementById('tasksRemindersPane').style.display = tab === 'reminders' ? 'block' : 'none';
      if (tab === 'reminders') renderReminders();
    }
    function openReminderModal() {
      document.getElementById('remTitle').value = '';
      document.getElementById('remAmount').value = '';
      document.getElementById('remDueDate').value = todayJalali();
      const rl = document.getElementById('remLocked');
      if (rl) { rl.checked = false; rl.disabled = false; }
      const sel = document.getElementById('remCard');
      const accs = getOrderedCards(state.accounts.filter(a => !a.archived));
      sel.innerHTML = accs.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + '</option>').join('');
      const linkSel = document.getElementById('remLinkRef');
      if (linkSel) {
        const bills = getLockedBills();
        const works = (state.workItems || []).filter(w => w.status !== 'تحویل شده' && w.status !== 'انجام شده' && w.status !== 'لغو شده');
        let opts = '<option value="">یادآور مستقل (بدون اتصال)</option>';
        if (bills.length) {
          opts += '<optgroup label="اقساط ماهانه ثبت‌شده">' + bills.map(b => '<option value="lb:' + escapeHtml(b.id) + '">قسط: ' + escapeHtml(b.title) + ' (' + fmt(b.amount) + ' ت)</option>').join('') + '</optgroup>';
        }
        const openDebts = getDebts().filter(d => !d.settled);
        if (openDebts.length) {
          opts += '<optgroup label="قرض و دنگ باز">' + openDebts.map(d => '<option value="debt:' + escapeHtml(d.id) + '">' + (d.type === 'owed_to_me' ? 'طلب از ' : 'بدهی به ') + escapeHtml(d.person) + ' (' + fmt(d.amount) + ' ت)</option>').join('') + '</optgroup>';
        }
        if (works.length) {
          opts += '<optgroup label="کارهای در جریان">' + works.slice(0, 20).map(w => '<option value="work:' + escapeHtml(w.id) + '">کار: ' + escapeHtml(w.title) + ' (' + escapeHtml(w.client) + ')</option>').join('') + '</optgroup>';
        }
        linkSel.innerHTML = opts;
        linkSel.value = '';
      }
      openSheet('reminderSheet');
    }
    function onRemLinkRefChange() {
      const linkSel = document.getElementById('remLinkRef');
      const val = linkSel ? linkSel.value : '';
      const rl = document.getElementById('remLocked');
      if (!val) {
        if (rl) rl.disabled = false;
        return;
      }
      if (val.startsWith('lb:')) {
        const bid = val.slice(3);
        const b = getLockedBills().find(x => x.id === bid);
        if (b) {
          document.getElementById('remTitle').value = b.title;
          document.getElementById('remAmount').value = fmt(b.amount);
          const p = parseJalaliParts(todayJalali()) || [1405, 1, 1];
          const day = Math.min(jalaliMonthDays(p[0], p[1]), Number(b.payDay || b.dueDay) || 15);
          document.getElementById('remDueDate').value = p[0] + '/' + pad2(p[1]) + '/' + pad2(day);
          const sel = document.getElementById('remCard');
          if (sel && b.card) sel.value = b.card;
          if (rl) { rl.checked = false; rl.disabled = true; }
        }
      } else if (val.startsWith('debt:')) {
        const did = val.slice(5);
        const d = getDebts().find(x => x.id === did);
        if (d) {
          document.getElementById('remTitle').value = (d.type === 'owed_to_me' ? 'دریافت طلب از ' : 'پرداخت بدهی به ') + d.person;
          document.getElementById('remAmount').value = d.amount ? fmt(d.amount) : '';
          if (d.dueDate) document.getElementById('remDueDate').value = d.dueDate;
          const sel = document.getElementById('remCard');
          if (sel && d.card) sel.value = d.card;
          if (rl) { rl.checked = false; rl.disabled = !!d.locked; }
        }
      } else if (val.startsWith('work:')) {
        const wid = val.slice(5);
        const w = (state.workItems || []).find(x => x.id === wid);
        if (w) {
          document.getElementById('remTitle').value = 'تحویل: ' + w.title + (w.client ? (' (' + w.client + ')') : '');
          document.getElementById('remAmount').value = w.amount ? fmt(w.amount) : '';
          if (w.dueDate) document.getElementById('remDueDate').value = w.dueDate;
          if (rl) { rl.checked = false; rl.disabled = false; }
        }
      }
    }
    // v58: یادآوری که به قسط یا قرض/دنگ وصل است جزو همان مورد است و جدا در هیچ فهرستی نمی‌آید (یک منبع حقیقت)
    function remMergedIntoBill(r) {
      if (!r) return false;
      if (r.autoMerged) return true;
      if (r.linkedBillId && getLockedBills().some(b => b.id === r.linkedBillId)) return true;
      if (r.linkedDebtId && getDebts().some(d => d.id === r.linkedDebtId)) return true;
      return false;
    }
    // یادآورهای قدیمیِ متصل به قرض/دنگ: تاریخشان به خود قرض منتقل می‌شود تا فقط یک مورد بماند
    // بدون پرچم یک‌باره: داده‌ای که بعداً از ابر می‌رسد هم منتقل می‌شود (فقط وقتی کاری برای انجام هست می‌نویسد)
    function migrateDebtLinkedReminders() {
      const rems = getReminders();
      if (!rems.some(r => r.linkedDebtId && !r.done)) return;
      const debts = getDebts();
      let dCh = false;
      rems.forEach(r => {
        if (r.done || !r.linkedDebtId || !r.dueDate) return;
        const d = debts.find(x => x.id === r.linkedDebtId);
        if (d && !d.settled && !d.dueDate) { d.dueDate = r.dueDate; dCh = true; }
      });
      if (dCh) saveDebts(debts);
    }
    function debtDueTitle(d) { return (d.type === 'owed_to_me' ? 'طلب از ' : 'بدهی به ') + d.person; }
    function clearDebtDueDate(id) {
      const list = getDebts();
      const d = list.find(x => x.id === id);
      if (!d) return;
      d.dueDate = '';
      saveDebts(list);
      renderHome(); renderHomeDueBanner(); renderReminders();
      if (typeof renderWalletPlanPane === 'function') renderWalletPlanPane();
      showToast('تاریخ ' + debtDueTitle(d) + ' برداشته شد');
    }
    function submitReminder(e) {
      e.preventDefault();
      const title = document.getElementById('remTitle').value.trim();
      const amount = parseNum(document.getElementById('remAmount').value);
      const dueDate = normalizeDateStr(document.getElementById('remDueDate').value, true);
      const card = document.getElementById('remCard').value;
      const linkVal = (document.getElementById('remLinkRef') || {}).value || '';
      const linkedBillId = linkVal.startsWith('lb:') ? linkVal.slice(3) : '';
      const linkedDebtId = linkVal.startsWith('debt:') ? linkVal.slice(5) : '';
      const linkedWorkId = linkVal.startsWith('work:') ? linkVal.slice(5) : '';
      const locked = !linkedBillId && !linkedDebtId && !!(document.getElementById('remLocked') && document.getElementById('remLocked').checked && amount > 0 && card);
      if (!title) return showToast('عنوان یادآور را وارد کن');
      if (!dueDate) return showToast('تاریخ سررسید معتبر نیست (مثلاً ۱۴۰۵/۰۹/۱۵)');
      if (linkedDebtId) {
        const dl = getDebts();
        const dd = dl.find(x => x.id === linkedDebtId);
        if (dd && !dd.settled) {
          dd.dueDate = dueDate;
          saveDebts(dl);
          closeSheet('reminderSheet');
          renderHome();
          renderHomeDueBanner();
          renderReminders();
          if (typeof renderWalletPlanPane === 'function') renderWalletPlanPane();
          return showToast('یادآور ' + debtDueTitle(dd) + ' روی ' + toFa(dueDate) + ' تنظیم شد');
        }
      }
      const list = getReminders();
      list.push({ id: genId('rem'), title, amount, dueDate, card, locked, linkedBillId, linkedDebtId: '', linkedWorkId, done: false, autoMerged: !!linkedBillId });
      saveReminders(list);
      closeSheet('reminderSheet');
      renderHome();
      renderHomeDueBanner();
      renderReminders();
      showToast(linkedBillId ? 'یادآور داخل همان قسط ماهانه ادغام شد' : ((linkedWorkId ? 'یادآور متصل به کار ثبت شد' : 'یادآور سررسید ثبت شد')));
    }
    function markReminderPaid(id, logExpense) {
      const list = getReminders();
      const item = list.find(x => x.id === id);
      if (!item || item.done) return;
      item.done = true;
      saveReminders(list);
      if (item.linkedBillId) {
        const curM = monthKeyFromDate(todayJalali());
        const b = getLockedBills().find(x => x.id === item.linkedBillId);
        if (b && billUnpaidMonths(b).length && logExpense) {
          payLockedBill(b.id);
          return;
        }
        showToast('یادآور متصل به قسط انجام شد');
      } else if (item.linkedDebtId) {
        const d = getDebts().find(x => x.id === item.linkedDebtId);
        if (d && !d.settled && logExpense) {
          settleDebt(d.id, item.card || d.card);
          return;
        }
        showToast('یادآور متصل به قرض/دنگ انجام شد');
      } else if (item.linkedWorkId) {
        const w = (state.workItems || []).find(x => x.id === item.linkedWorkId);
        if (w && w.status !== 'تحویل شده') {
          enqueueOp('updateWorkStatus', { id: w.id, newStatus: 'تحویل شده', finalAmount: w.amount }, 'یادآور انجام و کار تحویل شد');
        } else {
          showToast('یادآور انجام شد');
        }
      } else if (logExpense && item.amount > 0 && item.card) {
        const remCard = resolveActiveCardName(item.card);
        if (!remCard) {
          showToast('یادآور انجام شد، ولی کارت فعالی برای ثبت هزینه نیست');
        } else {
          enqueueOp('addTransaction', {
            id: genId('tx'), date: todayJalali(), type: 'هزینه', category: 'قسط و قبض',
            amount: item.amount, fromAccount: remCard, toAccount: '', notes: item.title
          }, remCard !== item.card ? ('کارت «' + item.card + '» بایگانی شده؛ پرداخت از ' + remCard + ' کسر شد') : 'پرداخت ثبت و از کارت کسر شد');
        }
      } else {
        showToast('یادآور انجام شد');
      }
      renderHome();
      renderWalletPlanPane();
      renderHomeDueBanner();
      renderReminders();
    }
    function deleteReminder(id) {
      const list = getReminders().filter(x => x.id !== id);
      saveReminders(list);
      renderHome();
      renderWalletPlanPane();
      renderHomeDueBanner();
      renderReminders();
      showToast('یادآور حذف شد');
    }
    function renderHomeDueBanner() {
      const el = document.getElementById('homeDueBanner');
      if (!el) return;
      const curM = monthKeyFromDate(todayJalali());
      const alerts = [];
      reconcileLockedBillsWithTransactions();
      linkDuplicateBillReminders();
      migrateDebtLinkedReminders();
      getReminders().filter(r => !r.done && !remMergedIntoBill(r) && daysUntilJalali(r.dueDate) <= 2).forEach(r => {
        alerts.push({ d: daysUntilJalali(r.dueDate), title: r.title, amount: r.amount || 0, act: "switchView('tasks'); setTasksSubTab('reminders');" });
      });
      getSubs().filter(s => s.active !== false && !subMonthEntry(s, curM)).forEach(s => {
        const d = daysUntilRenewDay(s.renewDay);
        if (d <= 2) alerts.push({ d: d, title: (s.companyCovered ? 'تمدید اشتراک شرکتی ' : 'تمدید اشتراک ') + s.title + (s.currency !== 'IRT' ? (' (' + formatSubOrigPrice(s) + ')') : ''), amount: s.companyCovered ? 0 : subAmountToToman(s), act: "switchView('wallet'); setWalletSubTab('subs');" });
      });
      getLockedBills().forEach(b => {
        const inf = billDueInfo(b);
        if (!inf.paid && inf.daysLeft <= 2) alerts.push({ d: inf.daysLeft, title: (inf.daysLeft < 0 ? 'عقب‌افتاده: ' : 'سررسید ') + b.title, amount: (b.amount || 0) * inf.overdueMonths, act: "switchView('wallet'); setWalletSubTab('plan');" });
      });
      getDebts().filter(d => !d.settled && d.dueDate && daysUntilJalali(d.dueDate) <= 2).forEach(d => {
        alerts.push({ d: daysUntilJalali(d.dueDate), title: (d.type === 'owed_to_me' ? 'طلب از ' : 'بدهی به ') + d.person, amount: d.amount || 0, act: "switchView('wallet'); setWalletSubTab('plan');" });
      });
      if (!alerts.length) { el.innerHTML = ''; return; }
      alerts.sort((a, b) => a.d - b.d);
      const whenOf = d => d < 0 ? (toFa(Math.abs(d)) + ' روز گذشته') : (d === 0 ? 'امروز' : (d === 1 ? 'فردا' : (toFa(d) + ' روز دیگر')));
      el.innerHTML =
        '<div class="due-strip-head"><span>سررسیدهای نزدیک</span><span>' + toFa(alerts.length) + ' مورد</span></div>' +
        '<div class="due-strip">' + alerts.map(a =>
          '<button type="button" class="due-chip' + (a.d < 0 ? ' late' : (a.d === 0 ? ' today' : '')) + '" onclick="' + a.act + '">' +
            '<span class="due-chip-when">' + whenOf(a.d) + '</span>' +
            '<span class="due-chip-title">' + escapeHtml(a.title) + '</span>' +
            (a.amount > 0 ? '<span class="due-chip-amt">' + maskAmt(fmt(a.amount)) + ' ت</span>' : '') +
          '</button>'
        ).join('') + '</div>';
    }
    function renderReminders() {
      renderTasksTodayFocus();
      const curM = monthKeyFromDate(todayJalali());
      linkDuplicateBillReminders();
      migrateDebtLinkedReminders();
      const monthlyPending = getLockedBills().map(b => Object.assign({}, b, { _inf: billDueInfo(b) })).filter(b => !b._inf.paid).sort((a, b) => a._inf.daysLeft - b._inf.daysLeft);
      const list = getReminders();
      const pending = list.filter(r => !r.done && !remMergedIntoBill(r)).sort((a, b) => daysUntilJalali(a.dueDate) - daysUntilJalali(b.dueDate));
      const datedDebts = getDebts().filter(d => !d.settled && d.dueDate).sort((a, b) => daysUntilJalali(a.dueDate) - daysUntilJalali(b.dueDate));
      const totalOpen = monthlyPending.length + datedDebts.length + pending.length;
      const badge = document.getElementById('remCountBadge');
      if (badge) badge.textContent = totalOpen ? ('(' + toFa(totalOpen) + ')') : '';
      const box = document.getElementById('remindersList');
      if (!box) return;
      if (!totalOpen) {
        box.innerHTML = '<div class="row-card" style="text-align:center;color:var(--muted);font-size:12.5px;">هیچ قسط یا یادآور فعالی نداری. اقساط ماهانه از «برنامه‌ریز مالی» خودکار اینجا نمایش داده می‌شوند.</div>';
        return;
      }
      let out = '';
      if (monthlyPending.length) {
        out += '<div class="tx-group-date"><span>اقساط ماهانه (همگام با برنامه‌ریز مالی)</span><span>' + toFa(monthlyPending.length) + ' مورد</span></div><div class="tx-group-box">' +
          monthlyPending.map(b => {
            const d = b._inf.daysLeft;
            const col = d <= 0 ? 'var(--danger)' : (d <= 3 ? 'var(--warn)' : 'var(--primary)');
            const tag = billDueTag(b._inf);
            const isLocked = b.locked !== false;
            return '<div class="row-card fintech-item">' +
              '<div class="fintech-item-top">' +
                '<div class="fintech-item-body">' +
                  '<div class="fintech-item-title-row"><span class="fintech-item-title">' + escapeHtml(b.title) + '</span><span class="' + (isLocked ? 'sub-partial-pill' : 'sub-co-tag') + '">' + (isLocked ? 'قفل‌شده' : 'بدون قفل') + '</span></div>' +
                  '<div class="fintech-item-sub">کارت ' + escapeHtml(b.card) + '، <span style="color:' + col + ';font-weight:700;">' + tag + '</span></div>' +
                '</div>' +
                '<div class="fintech-item-amt" style="color:var(--warn);">' + maskAmt(fmt(b.amount)) + ' <span style="font-size:10px;font-weight:500;color:var(--muted);">ت</span></div>' +
              '</div>' +
              '<div class="fintech-item-foot">' +
                '<div class="fintech-item-acts"><button type="button" class="mini-btn" style="color:var(--success);border-color:rgba(34,197,94,0.35);" onclick="payLockedBill(\'' + escapeHtml(b.id) + '\')">پرداخت شد + کسر یک‌بار</button></div>' +
                '<div class="fintech-item-acts"><button type="button" class="mini-btn" onclick="toggleLockedBillLock(\'' + escapeHtml(b.id) + '\')">' + (isLocked ? 'برداشتن قفل' : 'قفل روی کارت') + '</button></div>' +
              '</div>' +
            '</div>';
          }).join('') + '</div>';
      }
      if (datedDebts.length) {
        out += '<div class="tx-group-date"><span>قرض و دنگ تاریخ‌دار</span><span>' + toFa(datedDebts.length) + ' مورد</span></div><div class="tx-group-box">' +
          datedDebts.map(d => {
            const dl = daysUntilJalali(d.dueDate);
            const col = dl <= 0 ? 'var(--danger)' : (dl <= 3 ? 'var(--warn)' : 'var(--primary)');
            const tag = dl < 0 ? (toFa(Math.abs(dl)) + ' روز تاخیر') : (dl === 0 ? 'سررسید امروز' : (toFa(dl) + ' روز مانده'));
            const isLend = d.type === 'owed_to_me';
            const idJs = escapeHtml(d.id).replace(/'/g, "\\'");
            return '<div class="row-card fintech-item">' +
              '<div class="fintech-item-top">' +
                '<div class="fintech-item-body">' +
                  '<div class="fintech-item-title-row"><span class="fintech-item-title">' + escapeHtml(debtDueTitle(d)) + '</span>' + (!isLend && d.locked ? '<span class="sub-partial-pill">قفل روی کارت</span>' : '') + '</div>' +
                  '<div class="fintech-item-sub">سررسید ' + toFa(d.dueDate) + '، <span style="color:' + col + ';font-weight:700;">' + tag + '</span>' + (d.card ? ('، کارت ' + escapeHtml(d.card)) : '') + '</div>' +
                '</div>' +
                '<div class="fintech-item-amt" style="color:' + (isLend ? 'var(--success)' : 'var(--warn)') + ';">' + maskAmt(fmt(d.amount)) + ' <span style="font-size:10px;font-weight:500;color:var(--muted);">ت</span></div>' +
              '</div>' +
              '<div class="fintech-item-foot">' +
                '<div class="fintech-item-acts"><button type="button" class="mini-btn" style="color:var(--success);border-color:rgba(34,197,94,0.35);" onclick="settleDebt(\'' + idJs + '\'); renderReminders();">' + (isLend ? 'دریافت شد' : 'پرداخت شد') + '</button></div>' +
                '<div class="fintech-item-acts"><button type="button" class="mini-btn" onclick="clearDebtDueDate(\'' + idJs + '\')">برداشتن تاریخ</button></div>' +
              '</div>' +
            '</div>';
          }).join('') + '</div>';
      }
      if (pending.length) {
        out += '<div class="tx-group-date"><span>یادآورهای تاریخ‌دار</span><span>' + toFa(pending.length) + ' مورد</span></div><div class="tx-group-box">' +
          pending.map(r => {
            const d = daysUntilJalali(r.dueDate);
            const col = d <= 0 ? 'var(--danger)' : (d <= 3 ? 'var(--warn)' : 'var(--primary)');
            const tag = d < 0 ? (toFa(Math.abs(d)) + ' روز تاخیر') : (d === 0 ? 'سررسید امروز' : (toFa(d) + ' روز مانده'));
            return '<div class="row-card fintech-item">' +
              '<div class="fintech-item-top">' +
                '<div class="fintech-item-body">' +
                  '<div class="fintech-item-title-row"><span class="fintech-item-title">' + escapeHtml(r.title) + '</span>' + (r.linkedBillId ? '<span class="sub-reimb-pill">متصل به قسط</span>' : (r.linkedDebtId ? '<span class="sub-co-tag">متصل به قرض</span>' : (r.linkedWorkId ? '<span class="sub-co-tag">متصل به کار</span>' : (r.locked ? '<span class="sub-partial-pill">قفل‌شده</span>' : '')))) + '</div>' +
                  '<div class="fintech-item-sub">سررسید ' + toFa(r.dueDate) + '، <span style="color:' + col + ';font-weight:700;">' + tag + '</span>' + (r.card ? ('، کارت ' + escapeHtml(r.card)) : '') + '</div>' +
                '</div>' +
                (r.amount > 0 ? '<div class="fintech-item-amt" style="color:var(--text);">' + maskAmt(fmt(r.amount)) + ' <span style="font-size:10px;font-weight:500;color:var(--muted);">ت</span></div>' : '') +
              '</div>' +
              '<div class="fintech-item-foot">' +
                '<div class="fintech-item-acts">' +
                  (r.amount > 0 ? '<button type="button" class="mini-btn" style="color:var(--success);border-color:rgba(34,197,94,0.35);" onclick="markReminderPaid(\'' + escapeHtml(r.id) + '\', true)">پرداخت شد + ثبت خرج</button>' : '') +
                  '<button type="button" class="mini-btn" onclick="markReminderPaid(\'' + escapeHtml(r.id) + '\', false)">تیک انجام شد</button>' +
                '</div>' +
                '<div class="fintech-item-acts"><button type="button" class="mini-btn del" onclick="deleteReminder(\'' + escapeHtml(r.id) + '\')">حذف</button></div>' +
              '</div>' +
            '</div>';
          }).join('') + '</div>';
      }
      box.innerHTML = out;
    }


    // ==================== ۵. دستیار صوتی/متنی ۱۰۰٪ محلی، آنی (۰ms) و آفلاین ====================
    let speechRec = null, isVoiceRecording = false, aiParsedItems = [], capturedVoice = false;

    function openAiVoiceSheet() {
      aiParsedItems = [];
      document.getElementById('aiInputText').value = '';
      document.getElementById('aiPreviewWrap').style.display = 'none';
      const _qb = document.getElementById('aiQaAnswer'); if (_qb) _qb.style.display = 'none';
      document.getElementById('aiPreviewList').innerHTML = '';
      document.getElementById('aiMicStatus').textContent = 'روی میکروفون بزن یا دستور بنویس';
      renderFreqChips('aiFreqChips', 'voice'); openSheet('aiVoiceSheet');
    }
    function setAiExample(txt) {
      document.getElementById('aiInputText').value = txt;
      runAiParse();
    }
    function stopVoiceRec(keepStatus) {
      if (speechRec && isVoiceRecording) {
        try { speechRec.stop(); } catch (e) {}
      }
      isVoiceRecording = false;
      const btn = document.getElementById('aiMicBtn');
      if (btn) btn.classList.remove('recording');
      if (!keepStatus) {
        const st = document.getElementById('aiMicStatus');
        if (st) st.textContent = 'روی میکروفون بزن یا دستور بنویس';
      }
    }
    function fallbackToKeyboardMic(msg) {
      stopVoiceRec(true);
      const st = document.getElementById('aiMicStatus');
      if (st) st.textContent = msg;
      const ta = document.getElementById('aiInputText');
      if (ta) ta.focus();
      showToast('از میکروفون روی کیبورد گوشی استفاده کن');
    }
    function toggleVoiceRec() {
      if (isVoiceRecording) { stopVoiceRec(); return; }
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        fallbackToKeyboardMic('این محیط (WebView) میکروفون مستقیم ندارد؛ از آیکون میکروفون روی کیبورد گوشی استفاده کن');
        return;
      }
      try {
        speechRec = new SR();
        speechRec.lang = 'fa-IR';
        speechRec.interimResults = true;
        speechRec.continuous = false;
        capturedVoice = false;
        let started = false;
        const baseText = document.getElementById('aiInputText').value.trim();
        const watchdog = setTimeout(() => {
          if (!started) {
            fallbackToKeyboardMic('دسترسی میکروفون در این نسخه بسته است؛ با میکروفون روی کیبورد گوشی صحبت کن');
          }
        }, 1600);
        speechRec.onstart = () => {
          started = true;
          clearTimeout(watchdog);
          isVoiceRecording = true;
          document.getElementById('aiMicBtn').classList.add('recording');
          document.getElementById('aiMicStatus').textContent = 'در حال گوش دادن... صحبت کن';
        };
        speechRec.onresult = (ev) => {
          let tr = '';
          for (let i = 0; i < ev.results.length; i++) tr += ev.results[i][0].transcript;
          if (tr.trim()) capturedVoice = true;
          document.getElementById('aiInputText').value = (baseText ? baseText + ' ' : '') + tr.trim();
        };
        speechRec.onerror = (ev) => {
          started = true;
          clearTimeout(watchdog);
          fallbackToKeyboardMic('میکروفون مستقیم در دسترس نیست (' + (ev.error || 'بسته') + ')؛ از میکروفون کیبورد گوشی استفاده کن');
        };
        speechRec.onend = () => {
          clearTimeout(watchdog);
          stopVoiceRec();
          const curTxt = document.getElementById('aiInputText').value.trim();
          if (capturedVoice && curTxt.length > 2) {
            runAiParse();
          } else if (started && curTxt) {
            document.getElementById('aiMicStatus').textContent = 'ضبط تمام شد؛ دکمه «اجرا» را بزن';
          }
        };
        speechRec.start();
      } catch (e) {
        fallbackToKeyboardMic('امکان باز کردن میکروفون نبود؛ از میکروفون کیبورد گوشی استفاده کن');
      }
    }

    let _liveVoiceTimer = null;
    function scheduleLiveVoiceParse() {
      __lastVoiceParsedRaw = '';
      if (_liveVoiceTimer) clearTimeout(_liveVoiceTimer);
      const val = document.getElementById('aiInputText').value.trim();
      if (val.length < 4) { document.getElementById('aiPreviewWrap').style.display = 'none'; return; }
      _liveVoiceTimer = setTimeout(() => { runAiParse(true); }, 240);
    }

    function normalizeColloquialNums(txt) {
      let s = ' ' + normFa(txt).replace(/,/g, '').replace(/٬/g, '') + ' ';
      s = s.replace(/(\d+)\s*[/٫]\s*(\d+)(?=\s*(?:میلیون|ملیون|هزار|تومن|تومان|تون))/g, '$1.$2');
      // اختصار محاوره‌ای: «۲م» / «۲ م» = ۲ میلیون ، «۵۰۰ت» = ۵۰۰ تومن
      s = s.replace(/(\d+(?:\.\d+)?)\s*م(?=\s|$)/g, '$1 میلیون ').replace(/(\d+(?:\.\d+)?)\s*ت(?=\s|$)/g, '$1 تومن ');
      // تبدیل اعداد حروفی رایج فارسی محاوره‌ای به عدد
      const tens = [
        ['بیست\\s*و\\s*پنج', '25'], ['بیست\\s*و\\s*چهار', '24'], ['بیست\\s*و\\s*سه', '23'], ['بیست\\s*و\\s*دو', '22'], ['بیست\\s*و\\s*یک', '21'],
        ['سی\\s*و\\s*پنج', '35'], ['چهل\\s*و\\s*پنج', '45'], ['پنجاه\\s*و\\s*پنج', '55'],
        ['پانزده|پونزده', '15'], ['شانزده|شونزده', '16'], ['هفده', '17'], ['هجده', '18'], ['نوزده', '19'],
        ['یازده', '11'], ['دوازده', '12'], ['سیزده', '13'], ['چهارده', '14'],
        ['بیست', '20'], ['سی', '30'], ['چهل', '40'], ['پنجاه', '50'], ['شصت', '60'], ['هفتاد', '70'], ['هشتاد', '80'], ['نود', '90'],
        ['نهصد|نوصد', '900'], ['هشتصد', '800'], ['هفتصد', '700'], ['ششصد|شیشصد', '600'], ['پانصد|پونصد', '500'],
        ['چهارصد|چارصد', '400'], ['سیصد', '300'], ['دویست', '200'], ['صد', '100'],
        ['ده', '10'], ['نه', '9'], ['هشت', '8'], ['هفت', '7'], ['شش|شیش', '6'], ['پنج', '5'], ['چهار|چار', '4'], ['سه', '3'], ['دو', '2'], ['یک|یه', '1']
      ];
      s = s
        .replace(/(?:یک|یه)\s*میلیون\s*و\s*نیم|(?:یک|یه)\s*و\s*نیم\s*میلیون/g, ' 1500000 تومان ')
        .replace(/دو\s*میلیون\s*و\s*نیم|دو\s*و\s*نیم\s*میلیون/g, ' 2500000 تومان ')
        .replace(/سه\s*میلیون\s*و\s*نیم|سه\s*و\s*نیم\s*میلیون/g, ' 3500000 تومان ')
        .replace(/چهار\s*میلیون\s*و\s*نیم|چهار\s*و\s*نیم\s*میلیون/g, ' 4500000 تومان ')
        .replace(/نیم\s*میلیون/g, ' 500000 تومان ');
      for (const [pat, rep] of tens) {
        s = s.replace(new RegExp('(?:^|\\s)(?:' + pat + ')(?=\\s+(?:میلیون|ملیون|هزار|تومن|تومان|تون|و\\s))', 'g'), ' ' + rep);
      }
      // بخش دوم مبلغ ترکیبی بدون واحد: «دو میلیون و پونصد» ، «یک میلیون و دویست»
      for (const [pat, rep] of tens) {
        s = s.replace(new RegExp('((?:میلیون|ملیون)\\s*و\\s*)(?:' + pat + ')(?=\\s|$)', 'g'), '$1' + rep + ' ');
      }
      s = s.replace(/\b([1-9]00)\s+و\s+(\d{1,2})\b/g, (_, h, t) => String(parseInt(h, 10) + parseInt(t, 10)));
      return s;
    }

    function extractPersianAmount(txt) {
      const s = normalizeColloquialNums(txt);
      // مبالغ ترکیبی مثل "۲ میلیون و ۵۰۰ هزار" یا "۱۰ میلیون و ۵۰۰"
      const mComp = s.match(/(\d+(?:\.\d+)?)\s*(?:میلیون|ملیون)\s*و\s*(\d+(?:\.\d+)?)\s*(?:هزار|تومن|تومان|تون)?/);
      if (mComp) {
        const sub = parseFloat(mComp[2]);
        return Math.round(parseFloat(mComp[1]) * 1000000 + (sub < 1000 ? sub * 1000 : sub));
      }
      // "۲ و ۵۰۰" یا "۱ و ۲۰۰" در بافت میلیون
      const mMil = s.match(/(\d+(?:\.\d+)?)\s*(?:میلیون|ملیون)/);
      if (mMil) return Math.round(parseFloat(mMil[1]) * 1000000);
      const mHaz = s.match(/(\d+(?:\.\d+)?)\s*(?:هزار\s*(?:تومان|تومن|تون)?|تومن|تومان|تون)/);
      if (mHaz) {
        const val = parseFloat(mHaz[1]);
        if (mHaz[0].includes('هزار')) return Math.round(val * 1000);
        return val < 5000 ? Math.round(val * 1000) : Math.round(val);
      }
      const mNum = s.match(/\b(\d{4,9})\b/);
      if (mNum) return parseInt(mNum[1], 10);
      // عدد ۱ تا ۳ رقمی بدون واحد = هزار تومان («۵۰۰ از بلو ناهار») — به‌جز تعداد، روز، ساعت و تاریخ
      const cands = [];
      const reB = /(^|[^\d\/.])(\d{1,3})(?![\d\/.])(?!\s*(?:تا|عدد|روز|ماه|نفر|ساعت|دقیقه|ریلز|ویدیو|کلیپ|قسط|بار|سال|درصد|٪))/g;
      let mb;
      while ((mb = reB.exec(s))) {
        const before = s.slice(Math.max(0, mb.index - 8), mb.index + mb[1].length);
        if (/(?:روز|ساعت|تاریخ)\s*$/.test(before)) continue;
        const v = parseInt(mb[2], 10);
        if (v >= 5) cands.push(v);
      }
      return cands.length ? Math.max(...cands) * 1000 : 0;
    }

    function shiftJalaliDate(baseStr, deltaDays) {
      const p = parseJalaliParts(baseStr);
      if (!p) return todayJalali();
      const [gy, gm, gd] = jalaliToGregorian(p[0], p[1], p[2]);
      const dt = new Date(gy, gm - 1, gd + deltaDays);
      const res = gregorianToJalali(dt.getFullYear(), dt.getMonth() + 1, dt.getDate());
      if (Array.isArray(res)) return res[0] + '/' + String(res[1]).padStart(2, '0') + '/' + String(res[2]).padStart(2, '0');
      return String(res || todayJalali());
    }

    function detectVoiceDate(txt) {
      const s = normFa(txt);
      if (s.includes('پریروز')) return shiftJalaliDate(todayJalali(), -2);
      if (s.includes('دیروز')) return shiftJalaliDate(todayJalali(), -1);
      if (s.includes('پس‌فردا') || s.includes('پس فردا')) return shiftJalaliDate(todayJalali(), 2);
      if (s.includes('فردا')) return shiftJalaliDate(todayJalali(), 1);
      // تاریخ عددی مستقیم YYYY/MM/DD
      const fullM = s.match(/(\d{4})\/(\d{1,2})\/(\d{1,2})/);
      if (fullM) return fullM[1] + '/' + String(fullM[2]).padStart(2, '0') + '/' + String(fullM[3]).padStart(2, '0');
      // تاریخ ماه فارسی مثل "۱۵ آذر" یا "۵ دی"
      const mNames = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
      for (let i = 0; i < mNames.length; i++) {
        const re = new RegExp('(\\d{1,2})\\s*' + mNames[i]);
        const mm = s.match(re);
        if (mm) {
          const curY = (parseJalaliParts(todayJalali()) || [1405])[0];
          return curY + '/' + String(i + 1).padStart(2, '0') + '/' + String(mm[1]).padStart(2, '0');
        }
      }
      return todayJalali();
    }

    const LAST_VOICE_TX_KEY = 'cutkif_last_voice_tx_v1';
    function getLastTrackedTx() {
      let id = '';
      try { id = localStorage.getItem(LAST_VOICE_TX_KEY) || ''; } catch (e) {}
      if (id) {
        const found = state.transactions.find(t => t.id === id);
        if (found) return found;
      }
      return state.transactions[0] || null;
    }
    function setLastTrackedTxId(id) {
      if (!id) return;
      try { localStorage.setItem(LAST_VOICE_TX_KEY, id); } catch (e) {}
    }
    function runVoiceQaAction(code) {
      closeSheet('aiVoiceSheet');
      if (code === 'openCal') { openMiniCalSheet(); }
      else if (code.startsWith('openCal:')) {
        const parts = parseJalaliParts(code.slice(8));
        if (parts) { mcalYear = parts[0]; mcalMonth = parts[1]; mcalSelectedDay = parts[2]; renderMiniCal(); openSheet('miniCalSheet'); }
        else openMiniCalSheet();
      }
      else if (code.startsWith('copyCard:')) { copyText(code.slice(9), 'شماره کارت کپی شد'); }
      else if (code === 'openReminders') { switchView('tasks'); setTasksSubTab('reminders'); }
      else if (code === 'openTasks') { switchView('tasks'); }
      else if (code === 'openClients') { switchView('clients'); }
      else if (code === 'openSubs') { switchView('wallet'); setWalletSubTab('subs'); }
      else if (code === 'openPlan') { switchView('wallet'); setWalletSubTab('plan'); }
      else if (code === 'openReport') { switchView('wallet'); setWalletSubTab('report'); }
      else if (code.startsWith('cat:')) { switchView('wallet'); setTxFilterCategory(code.slice(4)); }
      else if (code.startsWith('client:')) { switchView('clients'); openClientDetail(code.slice(7)); }
    }

    function parsePersianTargetDate(rawTxt) {
      const t = toEn(normFa(rawTxt || '')).trim();
      const todayStr = todayJalali();
      const tp = parseJalaliParts(todayStr) || [1405, 9, 1];
      if (!t) return null;
      const fullM = t.match(/(1[34]\d{2})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(\d{1,2})/);
      if (fullM) return { jy: +fullM[1], jm: +fullM[2], jd: +fullM[3], label: toFa(+fullM[3]) + ' ' + (JALALI_MONTHS[+fullM[2] - 1] || '') + ' ' + toFa(+fullM[1]) };
      if (t.includes('پس‌فردا') || t.includes('پس فردا')) {
        const s = shiftJalaliDate(todayStr, 2); const p = parseJalaliParts(s);
        return p ? { jy: p[0], jm: p[1], jd: p[2], label: 'پس‌فردا (' + toFa(p[2]) + ' ' + JALALI_MONTHS[p[1] - 1] + ')' } : null;
      }
      if (t.includes('فردا')) {
        const s = shiftJalaliDate(todayStr, 1); const p = parseJalaliParts(s);
        return p ? { jy: p[0], jm: p[1], jd: p[2], label: 'فردا (' + toFa(p[2]) + ' ' + JALALI_MONTHS[p[1] - 1] + ')' } : null;
      }
      if (t.includes('پریروز')) {
        const s = shiftJalaliDate(todayStr, -2); const p = parseJalaliParts(s);
        return p ? { jy: p[0], jm: p[1], jd: p[2], label: 'پریروز (' + toFa(p[2]) + ' ' + JALALI_MONTHS[p[1] - 1] + ')' } : null;
      }
      if (t.includes('دیروز')) {
        const s = shiftJalaliDate(todayStr, -1); const p = parseJalaliParts(s);
        return p ? { jy: p[0], jm: p[1], jd: p[2], label: 'دیروز (' + toFa(p[2]) + ' ' + JALALI_MONTHS[p[1] - 1] + ')' } : null;
      }
      if (t.includes('امروز')) {
        return { jy: tp[0], jm: tp[1], jd: tp[2], label: 'امروز (' + toFa(tp[2]) + ' ' + JALALI_MONTHS[tp[1] - 1] + ')' };
      }
      // نام ماه شمسی + روز (مثلاً «۱۵ آذر» یا «۲۵ دی»)
      const normT = normalizeColloquialNums(t);
      for (let mIdx = 0; mIdx < JALALI_MONTHS.length; mIdx++) {
        const mName = JALALI_MONTHS[mIdx];
        const rx = new RegExp('(\\d{1,2})\\s*(?:ام|م)?\\s*' + mName);
        const mm = normT.match(rx);
        if (mm) {
          const dVal = Math.min(31, Math.max(1, parseInt(mm[1], 10)));
          return { jy: tp[0], jm: mIdx + 1, jd: dVal, label: toFa(dVal) + ' ' + mName };
        }
      }
      // روز عددی ماه جاری (مثلاً «روز ۱۸»، «۱۸ این ماه»، «تاریخ ۲۰»)
      const dayM = normT.match(/(?:روز|تاریخ)\s*(\d{1,2})|(\d{1,2})\s*(?:ام|م)?\s*(?:این ماه|ماه)/);
      if (dayM) {
        const dVal = Math.min(31, Math.max(1, parseInt(dayM[1] || dayM[2], 10)));
        return { jy: tp[0], jm: tp[1], jd: dVal, label: toFa(dVal) + ' ' + JALALI_MONTHS[tp[1] - 1] };
      }
      // روز هفته (شنبه تا جمعه -> نزدیک‌ترین روز پیش‌رو)
      const wkNames = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'];
      const wkAliases = [['یکشنبه', 'یک شنبه'], ['دوشنبه', 'دو شنبه'], ['سه‌شنبه', 'سه شنبه'], ['چهارشنبه', 'چهار شنبه'], ['پنجشنبه', 'پنج شنبه'], ['جمعه'], ['شنبه']];
      for (let wIdx = 0; wIdx < wkAliases.length; wIdx++) {
        if (wkAliases[wIdx].some(al => t.includes(al))) {
          const curDow = new Date().getDay(); // 0=Sun ... 6=Sat
          const diff = (wIdx - curDow + 7) % 7;
          const s = shiftJalaliDate(todayStr, diff);
          const p = parseJalaliParts(s);
          if (p) return { jy: p[0], jm: p[1], jd: p[2], label: wkNames[wIdx] + ' (' + toFa(p[2]) + ' ' + JALALI_MONTHS[p[1] - 1] + ')' };
        }
      }
      return null;
    }

    function parseSingleVoiceClause(rawClause) {
      const txt = normFa(rawClause).replace(/پس\s+انداز/g, 'پس‌انداز').trim();
      if (!txt || txt.length < 3) return null;

      const d = detectVoiceDate(txt);
      const amt = extractPersianAmount(txt);
      const accList = getOrderedCards(state.accounts.filter(a => !a.archived)).map(a => a.name);
      const matchedAcc = accList.find(n =>
        txt.includes(n) ||
        (n.includes('بلو') && /(?:بلو|بولو|بلور)/.test(txt)) ||
        (n.includes('مهر') && /(?:بانک\s*مهر|کارت\s*مهر|از\s*مهر|به\s*مهر|تو\s*مهر|توی\s*مهر|روی\s*مهر|\sمهر$)/.test(' ' + txt)) ||
        (n.includes('پس') && txt.includes('پس‌انداز')) ||
        (n.includes('سود') && txt.includes('سود'))
      ) || fuzzyFindName(txt, accList);
      const matchedClient = fuzzyFindName(txt, state.clients.map(c => c.name));
      const defCard = matchedAcc || accList[0] || 'بلو';


      // -۳.۹) پرسش شماره کارت («شماره کارت بلو چیه؟»)
      if (/(?:شماره\s*کارت)/.test(txt) && matchedAcc) {
        const accObj = state.accounts.find(a => !a.archived && a.name === matchedAcc);
        if (accObj && accObj.cardNumber) {
          return {
            kind: 'qa',
            answer: 'شماره کارت ' + accObj.name + ': ' + toEn(accObj.cardNumber),
            actions: [{ label: 'کپی شماره کارت', code: 'copyCard:' + toEn(accObj.cardNumber) }]
          };
        }
        return { kind: 'qa', answer: 'برای کارت «' + matchedAcc + '» هنوز شماره کارتی ثبت نشده است.' };
      }

      // -۳.۹۵) تیک زدن یادآور موجود («یادآور تمدید دامنه انجام شد» / «تیک یادآور تمدید دامنه رو بزن»)
      if (/یادآور/.test(txt) && /(?:انجام\s*شد|تیک.*بزن|تموم\s*شد|پرداخت\s*شد|حذف\s*کن)/.test(txt)) {
        const openR = getReminders().filter(r => !r.done && !remMergedIntoBill(r) && r.title);
        const remRest = txt.replace(/(?:یادآوری|یادآور|تیک|رو|را|بزن|انجام\s*شد|تموم\s*شد|پرداخت\s*شد|حذف\s*کن)/g, ' ').replace(/\s+/g, ' ').trim();
        const hitR = openR.find(r => txt.includes(normFa(r.title))) ||
          (remRest.length >= 2 ? openR.find(r => normFa(r.title).includes(remRest)) : null) ||
          (fuzzyFindName(txt, openR.map(r => r.title)) ? openR.find(r => r.title === fuzzyFindName(txt, openR.map(x => x.title))) : null);
        if (hitR) return { kind: 'completeReminder', remId: hitR.id, title: hitR.title, amount: Number(hitR.amount) || 0 };
      }

      // -۳.۸۵) پرسش برنامه، قسط، یادآور یا کارهای یک تاریخ مشخص («۱۵ آذر چه برنامه‌ای داریم؟» / «فردا چه قسطی دارم؟» / «پنجشنبه چه کاری دارم؟»)
      const askSchedule = /(?:چه\s*برنامه|برنامه\s*چ|چه\s*قسط|قسطی\s*دار|چه\s*کاری|کارهایی|چه\s*خبر|چه\s*یادآور|سررسید|قرار|تراکنش|خرج.*داشت)/.test(txt) && !/(?:ثبت|اضافه|بذار|قفل کن|پرداخت شد)/.test(txt);
      if (askSchedule) {
        const targetDate = parsePersianTargetDate(txt);
        if (targetDate) {
          const ev = getMiniCalEventsForDay(targetDate.jy, targetDate.jm, targetDate.jd);
          const parts = [];
          if (ev.bills.length) parts.push('اقساط و اشتراک‌ها: ' + ev.bills.map(b => b.title + (b.amount ? (' (' + maskAmt(fmt(b.amount)) + ' ت)') : '')).join('، '));
          if (ev.tasks.length) parts.push('کارها و یادآورها: ' + ev.tasks.map(tk => tk.title + (tk.amount ? (' (' + maskAmt(fmt(tk.amount)) + ' ت)') : '')).join('، '));
          if (ev.txs.length) parts.push('تراکنش‌های ثبت‌شده: ' + toFa(ev.txs.length) + ' مورد');
          const dKey = targetDate.jy + '/' + pad2(targetDate.jm) + '/' + pad2(targetDate.jd);
          return {
            kind: 'qa',
            answer: parts.length
              ? ('برنامه ' + targetDate.label + ':\n' + parts.join('، '))
              : ('برای ' + targetDate.label + ' هیچ قسط، یادآور یا تحویل کاری ثبت نشده است ✓'),
            actions: [{ label: 'مشاهده در تقویم ←', code: 'openCal:' + dKey }]
          };
        }
      }

      // -۳.۸۲) پرسش کلی اقساط، مبالغ قفل‌شده و یادآورهای این ماه («این ماه چه قسط‌هایی دارم؟» / «چقدر قفل شده؟» / «یادآورهام چیه؟»)
      if (/(?:قسط|اقساط|قفل\s*شده|قفل‌شده|یادآور)/.test(txt) && /(?:چی|چیه|چقد|چقدر|کدوم|کی|دارم|داریم|لیست|نشون|بگو)/.test(txt) && !/(?:ثبت|اضافه|قفل کن|پرداخت شد)/.test(txt)) {
        const curM = monthKeyFromDate(todayJalali());
        const unpaidBills = getLockedBills().filter(b => !billDueInfo(b).paid);
        const openRems = getReminders().filter(r => !r.done && !remMergedIntoBill(r));
        const datedDebts = getDebts().filter(d => !d.settled && d.dueDate);
        const totLk = getTotalLockedThisMonth();
        if (!unpaidBills.length && !openRems.length && !datedDebts.length) {
          return { kind: 'qa', answer: 'هیچ قسط یا یادآور باز و پرداخت‌نشده‌ای برای این ماه نداری ✓' };
        }
        const summaryParts = [];
        if (unpaidBills.length) summaryParts.push('اقساط ماهانه (' + toFa(unpaidBills.length) + '): ' + unpaidBills.slice(0, 3).map(b => b.title + ' روز ' + toFa(b.payDay || b.dueDay || 15) + ' (' + maskAmt(fmt(b.amount)) + ' ت)').join(' | '));
        if (datedDebts.length) summaryParts.push('قرض و دنگ (' + toFa(datedDebts.length) + '): ' + datedDebts.slice(0, 3).map(d => debtDueTitle(d) + ' (' + toFa(d.dueDate) + ')').join(' | '));
        if (openRems.length) summaryParts.push('یادآورها (' + toFa(openRems.length) + '): ' + openRems.slice(0, 3).map(r => r.title + ' (' + toFa(r.dueDate) + ')').join(' | '));
        if (totLk > 0) summaryParts.push('کل قفل‌شده: ' + maskAmt(fmt(totLk)) + ' ت');
        return {
          kind: 'qa',
          answer: summaryParts.join('، '),
          actions: [{ label: 'باز کردن برنامه‌ریز مالی ←', code: 'openPlan' }, { label: 'اقساط و یادآورها ←', code: 'openReminders' }]
        };
      }

      // -۳) پرسش فوری صوتی فوق‌هوشمند (کارهای امروز، طلب کارفرماها، خرج شخصی/کل/درآمد/سود، مقایسه، پیش‌بینی، آخرین خرج، سررسید بعدی، نرخ ارز، یادداشت کارفرما)
      // -۳.۸) مشاور خرید فوری («می‌تونم الان یه خرید ۳ میلیونی بکنم؟» / «می‌صرفه ۲ میلیون بخرم؟»)
      if (/(?:میتونم|می‌تونم|می تونم|بخرم|امکانش هست)/.test(txt) && amt > 0 && /(?:خرید|بخرم|خرج|بدم|بگیرم)/.test(txt)) {
        const da = computeDailyAllowance();
        const afterSpend = da.spendable - amt;
        if (afterSpend < 0) {
          return { kind: 'qa', answer: 'پیشنهاد نمیشه: موجودی قابل خرجت ' + maskAmt(fmt(da.spendable)) + ' ت هست و با این خرید ' + maskAmt(fmt(Math.abs(afterSpend))) + ' ت به مبالغ قفل‌شده/قسط‌ها کسری میاری.' };
        }
        const newDaily = Math.floor(afterSpend / Math.max(1, da.daysLeft));
        return {
          kind: 'qa',
          answer: 'بله، شدنیه ✓ بعد از این خرید ' + maskAmt(fmt(afterSpend)) + ' ت قابل خرج برات می‌مونه و سهمیه روزانه‌ات از ' + maskAmt(fmt(da.daily)) + ' ت به ' + maskAmt(fmt(newDaily)) + ' ت میاد (' + toFa(da.daysLeft) + ' روز ' + (da.targetLbl || 'تا پایان ماه') + ').',
          actions: [{ label: 'مشاهده گزارش ←', code: 'openReport' }]
        };
      }

      // -۳.۷) موتور پرس‌وجوی ترکیبی هوشمند (هر بازه زمانی × هر دسته / کارت / کلمه یادداشت / میانگین روزانه / قرض)
      if (/(?:امروز|دیروز|این هفته|هفته پیش|هفته قبل|ماه قبل|ماه پیش|امسال|(?:^|\s)کلا(?:\s|$)|کلاً|میانگین|قرض|طلب.*شخصی)/.test(txt) && /(?:چقدر|چند|جمع|میانگین|دارم|دادم|گرفتم|خرج|هزینه|درآمد)/.test(txt) && !/(?:بکن|ثبت|قرض دادم|قرض گرفتم|پس داد|بذار|سهمیه|مجاز|چقدر میتونم|چقدر می‌تونم|چقدر می تونم|چندمه|چندم|چه روزی|تاریخ)/.test(txt)) {
        // الف) پرسش درباره قرض و دنگ شخصی
        if (/(?:قرض|دنگ|طلب.*شخصی|بدهی.*شخصی)/.test(txt)) {
          const openD = getDebts().filter(d => !d.settled);
          if (!openD.length) return { kind: 'qa', answer: 'هیچ قرض یا دنگ تسویه‌نشده‌ای نداری ✓' };
          const toMe = openD.filter(d => d.type === 'owed_to_me').reduce((s, d) => s + d.amount, 0);
          const byMe = openD.filter(d => d.type === 'owed_by_me').reduce((s, d) => s + d.amount, 0);
          return {
            kind: 'qa',
            answer: 'قرض و دنگ باز: طلب تو از دیگران ' + maskAmt(fmt(toMe)) + ' ت، بدهی تو به دیگران ' + maskAmt(fmt(byMe)) + ' ت (' + openD.slice(0, 3).map(d => d.person + ': ' + fmt(d.amount)).join(' | ') + ')',
            actions: [{ label: 'باز کردن قرض و دنگ ←', code: 'openPlan' }]
          };
        }

        // ب) تشخیص بازه زمانی
        const todayStr = todayJalali();
        const curM = monthKeyFromDate(todayStr);
        let periodLabel = 'این ماه';
        let scope = state.transactions.filter(t => t.category !== 'قرض و دنگ' && monthKeyFromDate(t.date) === curM);
        if (txt.includes('دیروز')) {
          const yd = shiftJalaliDate(todayStr, -1);
          periodLabel = 'دیروز';
          scope = state.transactions.filter(t => t.category !== 'قرض و دنگ' && t.date === yd);
        } else if (txt.includes('امروز') && !txt.includes('این ماه')) {
          periodLabel = 'امروز';
          scope = state.transactions.filter(t => t.category !== 'قرض و دنگ' && t.date === todayStr);
        } else if (/(?:هفته پیش|هفته قبل)/.test(txt)) {
          const dEnd = shiftJalaliDate(todayStr, -7);
          const dStart = shiftJalaliDate(todayStr, -13);
          periodLabel = 'هفته پیش';
          scope = state.transactions.filter(t => t.category !== 'قرض و دنگ' && t.date >= dStart && t.date <= dEnd);
        } else if (txt.includes('این هفته')) {
          const dStart = shiftJalaliDate(todayStr, -6);
          periodLabel = '۷ روز اخیر';
          scope = state.transactions.filter(t => t.category !== 'قرض و دنگ' && t.date >= dStart && t.date <= todayStr);
        } else if (/(?:ماه قبل|ماه پیش)/.test(txt)) {
          const pm = prevMonthKey(curM);
          periodLabel = 'ماه قبل';
          scope = state.transactions.filter(t => t.category !== 'قرض و دنگ' && monthKeyFromDate(t.date) === pm);
        } else if (/(?:امسال|(?:^|\s)کلا(?:\s|$)|کلاً)/.test(txt)) {
          periodLabel = 'کل تاریخچه';
          scope = state.transactions.filter(t => t.category !== 'قرض و دنگ');
        }

        // پ) میانگین خرج روزانه
        if (txt.includes('میانگین')) {
          const exps = netExpenseOf(scope);
          const p = parseJalaliParts(todayStr) || [1405, 1, 1];
          let days = Math.max(1, p[2]);
          if (periodLabel === 'امروز' || periodLabel === 'دیروز') days = 1;
          else if (periodLabel === '۷ روز اخیر' || periodLabel === 'هفته پیش') days = 7;
          else if (periodLabel === 'ماه قبل') {
            const pmParts = prevMonthKey(curM).split('/').map(Number);
            days = (pmParts[0] && pmParts[1]) ? jalaliMonthDays(pmParts[0], pmParts[1]) : 30;
          } else if (periodLabel === 'کل تاریخچه') {
            const uniqDays = new Set(scope.filter(t => t.type === 'هزینه').map(t => t.date));
            days = Math.max(1, uniqDays.size);
          }
          return { kind: 'qa', answer: 'میانگین خرج روزانه در ' + periodLabel + ': ' + maskAmt(fmt(Math.round(exps / days))) + ' تومان (کل خالص: ' + maskAmt(fmt(exps)) + ' ت)' };
        }

        // ت) فیلتر کارت یا دسته یا جستجوی کلمه در یادداشت (مثلاً قهوه، اسنپ، دارو)
        const isIncQ = /(?:درآمد|گرفتم|واریز)/.test(txt) && !/(?:خرج|هزینه)/.test(txt);
        let filtered = scope.filter(t => isIncQ ? (t.type === 'درآمد' && !isReimbursementTx(t)) : t.type === 'هزینه');
        if (matchedAcc) filtered = filtered.filter(t => t.fromAccount === matchedAcc || t.toAccount === matchedAcc);

        const qCat = !isIncQ ? inferExpenseCategoryFromText(txt) : '';
        const noteKeyword = txt
          .replace(/(?:امروز|دیروز|این هفته|هفته پیش|هفته قبل|این ماه|ماه قبل|ماه پیش|امسال|کلا|کلاً|چقدر|چقدره|جمع|خرج|هزینه|کردم|داشتم|درآمد|بابت|برای|از|روی|کارت|بانک|تومان|تومن|بلو|مهر|مسکن|رفاه|؟)/g, ' ')
          .replace(/\s+/g, ' ').trim();

        let subjectLbl = isIncQ ? 'درآمد' : 'خرج';
        if (noteKeyword && noteKeyword.length >= 2) {
          const noteHits = filtered.filter(t => normFa((t.notes || '') + ' ' + (t.category || '')).includes(noteKeyword));
          if (noteHits.length > 0) {
            filtered = noteHits;
            subjectLbl = 'خرج «' + noteKeyword + '»';
          } else if (qCat) {
            filtered = filtered.filter(t => t.category === qCat);
            subjectLbl = 'خرج «' + qCat + '»';
          }
        } else if (qCat) {
          filtered = filtered.filter(t => t.category === qCat);
          subjectLbl = 'خرج «' + qCat + '»';
        }
        let total = filtered.reduce((s, t) => s + t.amount, 0);
        if (!isIncQ) {
          // سهم اشتراک شرکتی (منتظر یا بازپرداخت‌شده) خرج تو نیست
          total = filtered.reduce((s, t) => s + Math.max(0, t.amount - companyCoveredAmount(t)), 0);
          if (!qCat && !(noteKeyword && noteKeyword.length >= 2)) {
            const idx = getCompanyLinkIndex();
            const scopeReimb = scope.filter(t => isReimbursementTx(t) && !idx.reimb[t.id] && (!matchedAcc || t.toAccount === matchedAcc)).reduce((s, t) => s + t.amount, 0);
            total = Math.max(0, total - scopeReimb);
          }
        }
        return {
          kind: 'qa',
          answer: subjectLbl + (matchedAcc ? (' از ' + matchedAcc) : '') + ' در ' + periodLabel + ': ' + maskAmt(fmt(total)) + ' تومان (' + toFa(filtered.length) + ' مورد)',
          actions: qCat ? [{ label: 'مشاهده ' + qCat + ' ←', code: 'cat:' + qCat }] : [{ label: 'مشاهده گزارش ←', code: 'openReport' }]
        };
      }

      // -۳.۶) دستور صوتی قرض و دنگ («۵۰۰ تومن به علی قرض دادم از بلو» / «علی قرضشو پس داد به بلو»)
      if (/(?:قرض|دنگ)/.test(txt)) {
        if (/(?:پس داد|تسویه کرد|برگردوند)/.test(txt)) {
          const openD = getDebts().filter(d => !d.settled);
          const hitD = openD.find(d => txt.includes(normFa(d.person)));
          if (hitD) return { kind: 'settleDebt', debtId: hitD.id, person: hitD.person, amount: hitD.amount, card: matchedAcc || hitD.card || defCard };
        }
        if (amt > 0 && /(?:دادم|گرفتم)/.test(txt)) {
          const isLend = txt.includes('دادم');
          const pm = txt.match(/(?:به|از)\s+([^\s]+)(?=\s+(?:قرض|دنگ))/);
          const person = pm ? pm[1] : 'شخص';
          return { kind: 'addDebt', debtType: isLend ? 'owed_to_me' : 'owed_by_me', person: person, amount: amt, card: matchedAcc || defCard };
        }
      }

      // -۳.۵۵) دستور صوتی واریز به باکس هدف («۲ میلیون بذار تو باکس رم»)
      if (/باکس/.test(txt) && amt > 0 && /(?:بذار|بگذار|گذاشتم|ریختم|بریز|زدم|واریز|اضافه|بردار|برداشتم|کم\s*کن|کم\s*کردم)/.test(txt)) {
        const boxGoals = getGoals().filter(g => g.mode === 'box');
        const hitG = boxGoals.find(g => txt.includes(normFa(g.title))) || boxGoals[0];
        if (hitG) {
          const isWithdraw = /(?:بردار|برداشتم|کم\s*کن|کم\s*کردم)/.test(txt);
          return { kind: 'boxAdjust', goalId: hitG.id, title: hitG.title, amount: amt, sign: isWithdraw ? -1 : 1 };
        }
      }

      // -۳.۵) حافظه آخرین ثبت: حذف یا اصلاح صوتی آخری («آخری رو پاک کن»، «آخری رو عوض کن به مهر»، «مبلغ آخری رو بکن ۳۵۰»)
      if (/(?:آخری|آخرین|آخرم|آخر\s|آخر$)/.test(txt) && /(?:پاک|حذف|لغو|عوض|تغییر|بکن|بذار|بگذار)/.test(txt)) {
        const lt = getLastTrackedTx();
        if (!lt) return { kind: 'qa', answer: 'هیچ تراکنش اخیری برای اصلاح یا حذف پیدا نشد.' };
        if (/(?:پاک|حذف|لغو)/.test(txt)) {
          return { kind: 'undoLastTx', txId: lt.id, title: (lt.notes || lt.category) + ' (' + fmt(lt.amount) + ' ت)' };
        }
        const upd = { kind: 'editLastTx', txId: lt.id, orig: lt, newAmount: amt > 0 ? amt : 0, newAccount: matchedAcc || '' };
        if (upd.newAmount > 0 || upd.newAccount) return upd;
      }

      // -۳.۲) گزارش کلی و جمع‌بندی هوشمند («وضعیتم چطوره؟» / «یه جمع‌بندی بده» / «اوضاع مالی چطوره؟»)
      if (/(?:وضعیتم چطور|اوضاع مالی|جمع‌بندی|جمع بندی|گزارش کلی|حالم چطور|خلاصه وضعیت)/.test(txt)) {
        const curM = monthKeyFromDate(todayJalali());
        const da = computeDailyAllowance();
        const curMTxs = state.transactions.filter(t => monthKeyFromDate(t.date) === curM);
        const mInc = realIncomeOf(curMTxs);
        const mExp = netExpenseOf(curMTxs);
        const owed = state.clients.filter(c => c.balance > 0).reduce((s, c) => s + c.balance, 0);
        const dueToday = state.workItems.filter(w => w.status !== 'تحویل شده' && w.status !== 'انجام شده' && w.status !== 'لغو شده' && w.dueDate && daysUntilJalali(w.dueDate) <= 0).length;
        const lines = [
          'قابل خرج: ' + maskAmt(fmt(da.spendable)) + ' ت، سهمیه امروز: ' + maskAmt(fmt(da.daily)) + ' ت',
          'این ماه: درآمد ' + maskAmt(fmt(mInc)) + ' ت | خرج خالص ' + maskAmt(fmt(mExp)) + ' ت',
          owed > 0 ? ('طلب از کارفرماها: ' + maskAmt(fmt(owed)) + ' ت') : 'همه کارفرماها تسویه هستند ✓',
          dueToday > 0 ? (toFa(dueToday) + ' کار فوری برای امروز داری') : 'امروز کار فوری عقب‌افتاده‌ای نداری ✓'
        ];
        return {
          kind: 'qa',
          answer: lines.join('\n'),
          actions: [
            { label: 'گزارش کامل ←', code: 'openReport' },
            { label: 'تب کارها ←', code: 'openTasks' }
          ]
        };
      }

      // -۳.۱) پرسش محاوره‌ای موجودی («چقدر ته جیبم مونده؟» / «چقدر پول دستم مونده؟»)
      if (/(?:ته جیب|دستم مونده|برام مونده|پول دارم)/.test(txt) && !/(?:بکن|ثبت|خرج|باکس)/.test(txt)) {
        const da = computeDailyAllowance();
        return {
          kind: 'qa',
          answer: 'موجودی قابل خرجت: ' + maskAmt(fmt(da.spendable)) + ' تومان، سهمیه مجاز امروز: ' + maskAmt(fmt(da.daily)) + ' تومان',
          actions: [{ label: 'مشاهده گزارش ←', code: 'openReport' }]
        };
      }

      // «یادآور فردا تمدید دامنه ۵۰۰» = ساختن یادآور، نه پرسش
      const isReminderCreateIntent = /^(?:یه\s*|یک\s*)?(?:یادآور|یادآوری|یادم\s*بنداز)(?:\s|$)/.test(txt) && !/(?:چی|چیه|چیا|دارم|داریم|کدوم|لیست|نشون|چند)/.test(txt);
            const isQuestionIntent = /(?:چقدره|چقدر|چنده|چندمه|چندم|چند تا|چندتا|موجودی|طلبکارم|طلب دارم|بدهکار|باید.*بده|می‌خوام|میخوام|چیا دارم|چیاست|چیا هستن|چیا هست|چه کار|چه ویدیو|چه قسط|چه اشتراک|چه روزی|اولویت|در چه حال|گزارش|بیشترین|کمتر|بیشتر از ماه قبل|پیش‌بینی|پیش بینی|آخرین|آخرم|آخر\s|آخر$|چی بود|کی بود|کیه|کی هست|کی تمدید|نرخ دلار|نرخ یورو|نرخ ارز|بدهکاره|بدهکارن|یادداشت.*چیه|یادداشت.*چی|یادآوری|یادآور|تاریخ امروز|کیا|کدوم|کدام|مونده|پرداخت نشده|حسابام|کارت‌هام|کارتام|وضعیت|چیه)/.test(txt)
        && !/(?:بکن|بذار|بگذار|تنظیم|قفل کن|واریز کن|واریز شد|انتقال بده|ثبت کن|پرداخت شد|اضافه کن)/.test(txt)
        && !isReminderCreateIntent && !/هر\s*کدوم/.test(txt)
        && !(matchedClient && amt > 0 && /(?:ریلز|ویدیو|کلیپ|ضبط|ریخت|واریز|داد)/.test(txt));

      if (isQuestionIntent) {
        const curM = monthKeyFromDate(todayJalali());
        const prevM = prevMonthKey(curM);
        const monthNetExp = (ym) => {
          return netExpenseOf(state.transactions.filter(t => monthKeyFromDate(t.date) === ym));
        };

        // ۰) تاریخ امروز («امروز چندمه؟» / «تاریخ امروز چنده؟» / «امروز چه روزیه؟»)
        if (/(?:امروز چندمه|امروز چندم|تاریخ امروز|امروز چه روزی|چندم ماه)/.test(txt)) {
          return {
            kind: 'qa',
            answer: 'امروز ' + getTodayPersianDisplay().full + ' است.',
            actions: [{ label: 'باز کردن تقویم ←', code: 'openCal' }]
          };
        }

        // الف) سهمیه مجاز روزانه
        if (/(?:سهمیه|مجاز|چقدر میتونم|چقدر می‌تونم|چقدر می تونم|خرج روزانه)/.test(txt)) {
          const da = computeDailyAllowance();
          return { kind: 'qa', answer: 'سهمیه مجاز امروزت: ' + maskAmt(fmt(da.daily)) + ' تومان (' + toFa(da.daysLeft) + ' روز تا پایان ماه از ' + maskAmt(fmt(da.spendable)) + ' ت قابل خرج)' };
        }

        // ب) نرخ دلار و یورو
        if (/(?:نرخ دلار|نرخ یورو|نرخ ارز|دلار چنده|یورو چنده)/.test(txt)) {
          const fx = getFxRates();
          if (!fx.usd && !fx.eur) return { kind: 'qa', answer: 'هنوز نرخ روز دلار و یورو دریافت نشده؛ از تب کیف پول ← اشتراک‌ها دکمه «نرخ روز» را بزن.' };
          return { kind: 'qa', answer: 'نرخ ثبت‌شده: دلار ' + fmt(fx.usd) + ' ت، یورو ' + fmt(fx.eur) + ' ت' + (fx.source ? (' (' + fx.source + ')') : '') };
        }

        // پ) خواندن یادداشت کارفرما
        if (txt.includes('یادداشت') && matchedClient) {
          const note = getClientNote(matchedClient);
          return { kind: 'qa', answer: note ? ('یادداشت ' + matchedClient + ': ' + note) : ('برای ' + matchedClient + ' یادداشتی ثبت نشده است.') };
        }

        // ت) کارهای امروز، در حال ادیت، یا اولویت‌ها
        if (/(?:چند تا کار|چندتا کار|چند تا ویدیو|چندتا ویدیو|در حال ادیت|امروز|اولویت|چه کار|چیا دارم)/.test(txt) && !/(?:خرج|هزینه|درآمد|سود|کارفرما)/.test(txt)) {
          if (/(?:در حال ادیت|مانده|باقیمانده)/.test(txt)) {
            const ed = state.workItems.filter(w => w.status !== 'تحویل شده' && w.status !== 'انجام شده' && w.status !== 'لغو شده');
            if (!ed.length) return { kind: 'qa', answer: 'هیچ کار یا ویدیوی در حال ادیتی نداری ✓' };
            return { kind: 'qa', answer: toFa(ed.length) + ' کار در جریان داری: ' + ed.slice(0, 4).map(w => w.title + ' (' + w.client + ')').join(' | ') };
          }
          const dueW = state.workItems.filter(w => w.status !== 'تحویل شده' && w.status !== 'انجام شده' && w.status !== 'لغو شده' && w.dueDate && daysUntilJalali(w.dueDate) <= 0);
          const dueR = getReminders().filter(r => !r.done && !remMergedIntoBill(r) && r.dueDate && daysUntilJalali(r.dueDate) <= 0);
          const totToday = dueW.length + dueR.length;
          if (!totToday) {
            const activeW = state.workItems.filter(w => w.status !== 'تحویل شده' && w.status !== 'انجام شده' && w.status !== 'لغو شده');
            return { kind: 'qa', answer: 'برای امروز کار با سررسید فوری نداری ✓' + (activeW.length ? (' (در کل ' + toFa(activeW.length) + ' کار در حال انجام داری)') : '') };
          }
          const parts = [];
          dueW.slice(0, 4).forEach(w => parts.push('کار: ' + w.title + ' (' + w.client + ')'));
          dueR.slice(0, 3).forEach(r => parts.push('یادآور: ' + r.title));
          return { kind: 'qa', answer: 'امروز ' + toFa(totToday) + ' مورد فوری داری: ' + parts.join(' | '), actions: [{ label: 'باز کردن تب کارها ←', code: 'openTasks' }] };
        }

        // ث) سررسید قسط یا اشتراک بعدی
        if (/(?:قسط بعدی|اشتراک بعدی|تمدید بعدی|کی تمدید|سررسید بعدی)/.test(txt) || (/(?:کی هست|کیه)/.test(txt) && /(?:قسط|اشتراک|تمدید|سررسید|قبض)/.test(txt))) {
          const ups = [];
          getSubs().filter(s => s.active !== false && !subMonthEntry(s, curM)).forEach(s => ups.push({ d: daysUntilRenewDay(s.renewDay), lbl: 'اشتراک ' + s.title + ' (' + formatSubOrigPrice(s) + ')' }));
          getActiveLockedBills().forEach(b => ups.push({ d: daysUntilRenewDay(b.payDay || b.dueDay || 15), lbl: 'قفل‌شده ' + b.title + ' (' + fmt(b.amount) + ' ت)' }));
          if (!ups.length) return { kind: 'qa', answer: 'هیچ قسط یا اشتراک پرداخت‌نشده‌ای در صف نداری ✓' };
          ups.sort((a, b) => a.d - b.d);
          const nx = ups[0];
          return { kind: 'qa', answer: 'نزدیک‌ترین سررسید: ' + nx.lbl + ' — ' + (nx.d === 0 ? 'امروز' : (toFa(nx.d) + ' روز مانده')) };
        }

        // ج) آخرین تراکنش، آخرین خرج، آخرین درآمد یا آخرین واریزی (در هر ترتیب کلمات مثل «تراکنش آخر من چی بود» یا «آخرین تراکنشم»)
        if (/(?:آخرین|آخرم|آخر\s|آخر$|آخری)/.test(txt)) {
          if (matchedClient && /(?:واریز|پرداخت|دریافت)/.test(txt)) {
            const lp = state.payments.find(p => p.client === matchedClient);
            return { kind: 'qa', answer: lp ? ('آخرین واریزی ' + matchedClient + ': ' + fmt(lp.amount) + ' ت در تاریخ ' + toFa(lp.date)) : ('هنوز واریزی‌ای از ' + matchedClient + ' ثبت نشده.') };
          }
          let ltx = null;
          if (/(?:بازپرداخت)/.test(txt)) ltx = state.transactions.find(t => isReimbursementTx(t));
          else if (/(?:درآمد|واریز)/.test(txt)) ltx = state.transactions.find(t => t.type === 'درآمد' && !isReimbursementTx(t));
          else if (/(?:خرج|هزینه)/.test(txt)) ltx = state.transactions.find(t => t.type === 'هزینه' && !isCompanyReimbursedExpenseTx(t));
          else ltx = state.transactions[0] || null;
          if (!ltx) return { kind: 'qa', answer: 'هنوز تراکنشی ثبت نشده است.' };
          const isReimbLtx = isReimbursementTx(ltx);
          const ltxLbl = isReimbLtx ? 'بازپرداخت' : ltx.type;
          const cardUsed = ltx.type === 'انتقال' ? (ltx.fromAccount + ' به ' + ltx.toAccount) : (ltx.fromAccount || ltx.toAccount || '');
          return {
            kind: 'qa',
            answer: 'آخرین ' + ltxLbl + ': ' + maskAmt(fmt(ltx.amount)) + ' ت (' + (ltx.notes || ltx.category) + (cardUsed ? ('، کارت ' + cardUsed) : '') + '، ' + toFa(ltx.date) + ')'
          };
        }

        // چ) پیش‌بینی مانده آخر ماه
        if (/(?:پیش‌بینی|پیش بینی)/.test(txt)) {
          const p = parseJalaliParts(todayJalali()) || [1405, 1, 1];
          const passed = Math.max(1, p[2]);
          const left = Math.max(0, jalaliMonthDays(p[0], p[1]) - p[2]);
          const curE = monthNetExp(curM);
          const estMore = Math.round((curE / passed) * left);
          const totBal = getActiveTotalBalance();
          const proj = totBal - getTotalLockedThisMonth() - estMore;
          return { kind: 'qa', answer: 'پیش‌بینی مانده پایان ماه (با سرعت خرج فعلی): ' + maskAmt(fmtSigned(proj)) + ' تومان' };
        }

        // ح) بیشترین خرج یا مقایسه با ماه قبل
        if (/(?:بیشترین خرج|بیشترین هزینه|بیشتر از ماه قبل|کمتر از ماه قبل|مقایسه)/.test(txt)) {
          const curE = monthNetExp(curM), prevE = monthNetExp(prevM);
          const curScope = state.transactions.filter(t => monthKeyFromDate(t.date) === curM);
          const netCat = computeNetExpensesByCat(curScope);
          const top = Object.entries(netCat.byCat).sort((a, b) => b[1] - a[1])[0];
          const parts = [];
          if (prevE > 0) {
            const pct = Math.round(((curE - prevE) / prevE) * 100);
            parts.push(pct < 0 ? (toFa(Math.abs(pct)) + '٪ کمتر از ماه قبل خرج کردی') : (pct > 0 ? (toFa(pct) + '٪ بیشتر از ماه قبل خرج کردی') : 'دقیقاً هم‌اندازه ماه قبل خرج کردی'));
          }
          if (top) parts.push('بیشترین خرج این ماه: ' + top[0] + ' (' + maskAmt(fmt(top[1])) + ' ت)');
          return { kind: 'qa', answer: parts.length ? parts.join('، ') : 'هنوز هزینه‌ای در این ماه ثبت نشده.', actions: top ? [{ label: 'مشاهده خرج‌های ' + top[0] + ' ←', code: 'cat:' + top[0] }, { label: 'گزارش کامل ←', code: 'openReport' }] : [] };
        }

        // ژ.۶) به کیا بدهکارم؟
        if (/(?:به کیا بدهکار|بدهی.*من|من.*بدهکارم)/.test(txt)) {
          const myDebts = getDebts().filter(d => !d.settled && d.type === 'owed_by_me');
          if (!myDebts.length) return { kind: 'qa', answer: 'هیچ بدهی شخصی ثبت‌شده‌ای به کسی نداری ✓' };
          const s = myDebts.reduce((a, b) => a + b.amount, 0);
          return { kind: 'qa', answer: 'جمع بدهی تو به دیگران: ' + maskAmt(fmt(s)) + ' تومان (' + myDebts.slice(0, 3).map(d => d.person + ': ' + fmt(d.amount)).join(' | ') + ')', actions: [{ label: 'برنامه‌ریز مالی ←', code: 'openPlan' }] };
        }

        // خ) جمع طلب از همه کارفرماها
        // خ.۰) طلب از شرکت بابت اشتراک‌های شرکتی که خودم پرداخت کردم
        if (/شرکت/.test(txt) && /(?:طلب|بدهکار|برگردون|بازپرداخت|بده)/.test(txt)) {
          const rc = getCompanyReceivable();
          return { kind: 'qa', answer: rc > 0 ? ('طلب تو از شرکت (اشتراک‌هایی که خودت پرداختی و هنوز برنگشته): ' + maskAmt(fmt(rc)) + ' تومان') : 'از شرکت طلبی نداری؛ همه اشتراک‌های شرکتی تسویه شده‌اند ✓', actions: [{ label: 'اشتراک‌ها ←', code: 'openSubs' }] };
        }
        if (/(?:همه کارفرما|کل طلب|از کارفرماها|جمع طلب|طلب کل|بدهکارا|کیا.*بدهکار|کی.*بدهکار|کدوم.*بدهکار|کارفرما.*بدهکار|بهم بدهکار|طلب\s*دارم\s*از\s*کی|از\s*کی.*طلب)/.test(txt) && !matchedClient) {
          const debtors = state.clients.filter(c => c.balance > 0).sort((a, b) => b.balance - a.balance);
          if (!debtors.length) return { kind: 'qa', answer: 'از هیچ کارفرمایی طلب نداری؛ همه تسویه هستند ✓' };
          const sum = debtors.reduce((s, c) => s + c.balance, 0);
          return { kind: 'qa', answer: 'جمع کل طلب از کارفرماها: ' + maskAmt(fmt(sum)) + ' تومان (' + debtors.slice(0, 3).map(c => c.name + ': ' + fmt(c.balance)).join(' | ') + ')', actions: [{ label: 'باز کردن کارفرماها ←', code: 'openClients' }] };
        }

        // خ.۵) پرسش درباره بدهی یا طلب یک شخص مشخص در قرض و دنگ («امیر چقدر بهم بدهکاره؟»)
        if (/(?:بدهکار|طلب|قرض|دنگ|باید.*بده)/.test(txt) && !matchedClient) {
          const openDebts = getDebts().filter(d => !d.settled);
          const matchedDebts = openDebts.filter(d => d.person && txt.includes(normFa(d.person)));
          if (matchedDebts.length) {
            const pName = matchedDebts[0].person;
            const toMe = matchedDebts.filter(d => d.type === 'owed_to_me').reduce((s, d) => s + d.amount, 0);
            const byMe = matchedDebts.filter(d => d.type === 'owed_by_me').reduce((s, d) => s + d.amount, 0);
            const net = toMe - byMe;
            const msg = net > 0
              ? (pName + ' مبلغ ' + maskAmt(fmt(net)) + ' تومان به تو بدهکار است.')
              : (net < 0 ? ('تو مبلغ ' + maskAmt(fmt(Math.abs(net))) + ' تومان به ' + pName + ' بدهکاری.') : ('حساب تو و ' + pName + ' تسویه است ✓'));
            return { kind: 'qa', answer: msg, actions: [{ label: 'باز کردن برنامه‌ریز ←', code: 'openPlan' }] };
          }
        }

        // ژ.۸) پرسش درباره یک اشتراک خاص (مثلاً «اشتراک کلاد چقدره؟» یا «کلاد کی تمدید میشه؟»)
        const hitSubQ = getSubs().find(s => s.title && txt.includes(normFa(s.title)));
        if (hitSubQ) {
          const tom = subAmountToToman(hitSubQ);
          const dLeft = daysUntilRenewDay(hitSubQ.renewDay);
          const qe = subMonthEntry(hitSubQ, curM);
          let stTxt = toFa(dLeft) + ' روز تا تمدید';
          if (qe) {
            const qPaid = Number(qe.paidAmount) || tom, qReimb = Number(qe.reimbAmount) || 0;
            if (qe.status === 'company') stTxt = 'این ماه شرکت مستقیم پرداخت کرد (نه خرج تو، نه درآمد)';
            else if (qe.status === 'personal') stTxt = 'این ماه از کارت خودت پرداخت شد (خرج شخصی' + (hitSubQ.companyCovered ? '؛ شرکت نپرداخت' : '') + ')';
            else if (qe.status === 'reimbursed' || qReimb > 0) stTxt = qReimb >= qPaid ? ('پرداختی‌ات کامل برگشت (' + maskAmt(fmt(qReimb)) + ' ت؛ اثر ۰)') : ('بخشی برگشت: ' + maskAmt(fmt(qReimb)) + ' از ' + maskAmt(fmt(qPaid)) + ' ت؛ منتظر ' + maskAmt(fmt(qPaid - qReimb)) + ' ت دیگر');
            else stTxt = 'خودت پرداختی و منتظر بازپرداخت شرکت هستی (' + maskAmt(fmt(qPaid)) + ' ت طلب از شرکت)';
          }
          return { kind: 'qa', answer: 'اشتراک ' + hitSubQ.title + (hitSubQ.companyCovered ? ' (شرکتی)' : '') + ': ' + maskAmt(fmt(tom)) + ' ت/ماه، روز ' + toFa(hitSubQ.renewDay || 1) + '، ' + stTxt, actions: [{ label: 'اشتراک‌ها ←', code: 'openSubs' }] };
        }

        // د) جمع اشتراک‌ها
        if (/(?:اشتراک|اشتراک‌ها|اشتراکام)/.test(txt) && !/(?:اضافه|بساز|ثبت|جدید)/.test(txt)) {
          const st = getSubsTotalsToman();
          if (!st.count) return { kind: 'qa', answer: 'هنوز اشتراکی ثبت نکردی.' };
          return { kind: 'qa', answer: 'سهم شخصی تو از اشتراک‌ها (' + toFa(st.personalCount) + ' مورد): ماهانه ' + maskAmt(fmt(st.monthly)) + ' ت، سالانه ' + maskAmt(fmt(st.yearly)) + ' ت' + (st.companyCount > 0 ? (' (به‌جز ' + toFa(st.companyCount) + ' اشتراک شرکتی: ' + maskAmt(fmt(st.companyMonthly)) + ' ت/ماه)') : ''), actions: [{ label: 'باز کردن اشتراک‌ها ←', code: 'openSubs' }] };
        }

        // ذ.۰) موجودی باکس‌های پس‌انداز («توی باکس چقدر پول دارم؟»)
        if (/باکس/.test(txt)) {
          const boxGoals = getGoals().filter(g => g.mode === 'box');
          if (!boxGoals.length) return { kind: 'qa', answer: 'هنوز هیچ باکس پس‌اندازی تعریف نکردی.' };
          const hitB = boxGoals.find(g => txt.includes(normFa(g.title)));
          if (hitB) {
            const sv = Math.max(0, Number(hitB.savedAmount) || 0);
            const pct = hitB.target > 0 ? Math.min(100, Math.round((sv / hitB.target) * 100)) : 0;
            return { kind: 'qa', answer: 'موجودی باکس «' + hitB.title + '»: ' + maskAmt(fmt(sv)) + ' تومان (' + toFa(pct) + '٪ از هدف ' + maskAmt(fmt(hitB.target)) + ' ت)' };
          }
          const totBox = boxGoals.reduce((s, g) => s + Math.max(0, Number(g.savedAmount) || 0), 0);
          return { kind: 'qa', answer: 'جمع موجودی باکس‌ها: ' + maskAmt(fmt(totBox)) + ' تومان (' + boxGoals.map(g => g.title + ': ' + fmt(Math.max(0, Number(g.savedAmount) || 0))).join(' | ') + ')' };
        }

        // ذ) اهداف پس‌انداز (پشتیبانی کامل از باکس و کارت)
        if (/(?:هدف|اهداف)/.test(txt)) {
          const gs = getGoals();
          if (!gs.length) return { kind: 'qa', answer: 'هنوز هدف پس‌اندازی تعریف نکردی.' };
          const remMap = {};
          state.accounts.forEach(a => { remMap[a.name] = Math.max(0, (a.currentBalance || 0) - getLockedForCard(a.name)); });
          const summary = gs.map(g => {
            const tgt = Math.max(1, Number(g.target) || 1);
            let alloc = 0;
            if (g.mode === 'box') {
              alloc = Math.min(tgt, Math.max(0, Number(g.savedAmount) || 0));
            } else {
              const avail = remMap[g.card] || 0;
              alloc = Math.min(avail, tgt);
              remMap[g.card] = Math.max(0, avail - alloc);
            }
            const pct = Math.min(100, Math.round((alloc / tgt) * 100));
            return g.title + ': ' + toFa(pct) + '٪ (' + fmt(alloc) + ' از ' + fmt(g.target) + ' ت)';
          });
          return { kind: 'qa', answer: summary.join(' | ') };
        }

        // ر) جمع قفل‌شده‌ها
        if (txt.includes('قفل')) return { kind: 'qa', answer: 'جمع مبالغ قفل‌شده این ماه: ' + maskAmt(fmt(getTotalLockedThisMonth())) + ' تومان' };

        // ژ.۷) بیشترین بدهکار کیه؟ / چند تا کارفرما دارم؟
        if (/(?:بیشترین بدهکار|کی بیشتر بدهکار)/.test(txt)) {
          const debtors = state.clients.filter(c => c.balance > 0).sort((a, b) => b.balance - a.balance);
          if (!debtors.length) return { kind: 'qa', answer: 'هیچ کارفرمای بدهکاری نداری؛ همه تسویه هستند ✓' };
          return { kind: 'qa', answer: 'بیشترین بدهکار: ' + debtors[0].name + ' با ' + maskAmt(fmt(debtors[0].balance)) + ' تومان بدهی', actions: [{ label: 'پرونده ' + debtors[0].name + ' ←', code: 'client:' + debtors[0].id }] };
        }
        if (/(?:چند تا کارفرما|چندتا کارفرما|تعداد کارفرما)/.test(txt)) {
          const debtCnt = state.clients.filter(c => c.balance > 0).length;
          return { kind: 'qa', answer: 'در کل ' + toFa(state.clients.length) + ' کارفرما داری (' + toFa(debtCnt) + ' مورد بدهکار).' };
        }

        // ز) حساب یک کارفرمای مشخص (کل + این ماه)
        if (matchedClient) {
          const co = state.clients.find(c => c.name === matchedClient);
          const b = co ? co.balance : 0;
          const mBilled = state.workItems.filter(w => w.client === matchedClient && monthKeyFromDate(w.date) === curM && (w.status === 'تحویل شده' || w.status === 'انجام شده')).reduce((s, w) => s + w.amount, 0);
          const balTxt = b > 0 ? ('کل بدهی به تو: ' + fmt(b) + ' ت') : (b < 0 ? ('بستانکار (پیش‌پرداخت): ' + fmt(Math.abs(b)) + ' ت') : 'تسویه کامل');
          return { kind: 'qa', answer: matchedClient + '، ' + balTxt + (mBilled > 0 ? ('، کارهای این ماه: ' + fmt(mBilled) + ' ت') : ''), actions: co ? [{ label: 'پرونده ' + matchedClient + ' ←', code: 'client:' + co.id }] : [] };
        }

        // ژ) خرج شخصی، خرج یک کارت مشخص، کل خرج، درآمد و سود این ماه
        if (/(?:خرج شخصی|هزینه شخصی)/.test(txt)) {
          const pExp = netExpenseOf(state.transactions.filter(t => monthKeyFromDate(t.date) === curM), c => c !== 'تجهیزات و کار');
          return { kind: 'qa', answer: 'خرج شخصی خالص این ماه: ' + maskAmt(fmt(pExp)) + ' تومان' };
        }
        if (matchedAcc && /(?:خرج|هزینه)/.test(txt)) {
          const cExp = state.transactions.filter(t => t.type === 'هزینه' && t.fromAccount === matchedAcc && monthKeyFromDate(t.date) === curM).reduce((s, t) => s + Math.max(0, t.amount - companyCoveredAmount(t)), 0);
          return { kind: 'qa', answer: 'خرج این ماه از کارت ' + matchedAcc + ': ' + maskAmt(fmt(cExp)) + ' تومان' };
        }
        if (/(?:درآمد|سود)/.test(txt) && !/(?:آخرین|آخرم|بیشترین)/.test(txt)) {
          const mInc = realIncomeOf(state.transactions.filter(t => monthKeyFromDate(t.date) === curM));
          const mExp = monthNetExp(curM);
          if (/(?:سود)/.test(txt)) return { kind: 'qa', answer: 'پس‌انداز / سود خالص این ماه: ' + maskAmt(fmtSigned(mInc - mExp)) + ' تومان (درآمد: ' + fmt(mInc) + ' | خرج: ' + fmt(mExp) + ')' };
          return { kind: 'qa', answer: 'کل درآمد این ماه: ' + maskAmt(fmt(mInc)) + ' تومان' };
        }
        const askedCat = inferExpenseCategoryFromText(txt);
        if (askedCat && /(?:خرج|هزینه)/.test(txt)) {
          const catSum = state.transactions.filter(t => t.type === 'هزینه' && t.category !== 'قرض و دنگ' && monthKeyFromDate(t.date) === curM && t.category === askedCat).reduce((s, t) => s + t.amount, 0);
          return { kind: 'qa', answer: 'خرج «' + askedCat + '» در این ماه: ' + maskAmt(fmt(catSum)) + ' تومان' };
        }
        if (/(?:کل خرج|چقدر خرج|هزینه این ماه|خرجم)/.test(txt)) {
          return { kind: 'qa', answer: 'کل خرج خالص این ماه: ' + maskAmt(fmt(monthNetExp(curM))) + ' تومان' };
        }

        // ژ.۵) یادآوری‌ها و کارهای باقی‌مانده
        if (/(?:یادآوری|یادآور)/.test(txt)) {
          const rems = getReminders().filter(r => !r.done && !remMergedIntoBill(r));
          if (!rems.length) return { kind: 'qa', answer: 'هیچ یادآوری بازی نداری ✓' };
          return { kind: 'qa', answer: toFa(rems.length) + ' یادآوری باز داری: ' + rems.slice(0, 4).map(r => r.title + (r.dueDate ? (' (' + toFa(r.dueDate) + ')') : '')).join(' | '), actions: [{ label: 'باز کردن کارها ←', code: 'openTasks' }] };
        }

        // س) موجودی کارت مشخص، لیست همه کارت‌ها، یا کل موجودی
        if (matchedAcc) {
          const ao = state.accounts.find(a => a.name === matchedAcc);
          const bal = ao ? ao.currentBalance : 0;
          const lk = getLockedForCard(matchedAcc);
          return { kind: 'qa', answer: 'موجودی ' + matchedAcc + ': ' + fmtSigned(bal) + ' تومان' + (lk > 0 ? (' (قابل خرج: ' + fmtSigned(bal - lk) + ' | 🔒 ' + fmt(lk) + ' قفل‌شده)') : '') };
        }
        if (/(?:حسابام|کارت‌هام|کارتام|همه کارت|موجودی کارت)/.test(txt)) {
          const accs = getOrderedCards(state.accounts.filter(a => !a.archived));
          if (!accs.length) return { kind: 'qa', answer: 'هنوز کارتی ثبت نکردی.' };
          return { kind: 'qa', answer: 'موجودی کارت‌ها: ' + accs.map(a => a.name + ': ' + maskAmt(fmtSigned(a.currentBalance || 0)) + ' ت').join(' | ') };
        }
        if (/(?:موجودی|چقدر پول|کل پول|دارایی|قابل خرج|بانک|حساب)/.test(txt)) {
          const tot = getActiveTotalBalance();
          return { kind: 'qa', answer: 'جمع کل موجودی: ' + fmtSigned(tot) + ' تومان، قابل خرج: ' + fmtSigned(tot - getTotalLockedThisMonth()) + ' تومان' };
        }
        return { kind: 'qa', answer: 'متوجه سوالت نشدم؛ می‌تونی درباره موجودی کارت‌ها، خرج و درآمد، اشتراک‌ها، قسط‌ها، بدهی کارفرماها، اهداف، باکس یا یادآوری‌ها بپرسی.' };
      }

      // -۲.۷۵) بازپرداخت اشتراک با صدا («شرکت پول کلاد رو ریخت به بلو» حتی بدون گفتن مبلغ!)
      if (/(?:بازپرداخت|شرکت|برگشت)/.test(txt) && /(?:ریخت|واریز|داد|برگردوند|پرداخت کرد|بازپرداخت)/.test(txt)) {
        const subsAll = getSubs();
        const hitSub = subsAll.find(s => txt.includes(normFa(s.title))) || (fuzzyFindName(txt, subsAll.map(s => s.title)) ? subsAll.find(s => s.title === fuzzyFindName(txt, subsAll.map(x => x.title))) : null);
        if (hitSub) {
          const _curMv = monthKeyFromDate(todayJalali());
          const _hv = getSubHistory(hitSub);
          const _openPaid = Object.keys(_hv).some(ym => _hv[ym].paidTxId && _hv[ym].status !== 'company' && (Number(_hv[ym].reimbAmount) || 0) < (Number(_hv[ym].paidAmount) || 0));
          // من چیزی نپرداخته‌ام → یعنی شرکت مستقیم پرداخت کرده (نه بازپرداخت، نه درآمد)
          if (hitSub.companyCovered && !_openPaid && !_hv[_curMv]) return { kind: 'subCompany', subId: hitSub.id, title: hitSub.title };
          const rAmt = amt > 0 ? amt : (Number(hitSub.lastPaidAmount) || subAmountToToman(hitSub));
          if (rAmt > 0) {
            return { kind: 'tx', date: d, type: 'درآمد', category: 'بازپرداخت هزینه', amount: rAmt, account: matchedAcc || hitSub.lastPaidCard || hitSub.card || defCard, notes: 'بازپرداخت اشتراک ' + hitSub.title, linkedSubId: hitSub.id };
          }
        }
      }

            // -۲.۸) تیک زدن پرداخت قسط قفل‌شده یا اشتراک با صدا («قسط مهر پرداخت شد» / «اشتراک کلاد پرداخت شد»)
      if (/(?:پرداخت\s*(?:شد|کردم|شدم)|واریز\s*کردم|تمدید\s*(?:شد|کردم)|(?:قسط|وام|اشتراک).*(?:دادم|زدم))/.test(txt)) {
        const curM = monthKeyFromDate(todayJalali());
        // حدس تقریبی فقط وقتی کلمه قسط/اشتراک در جمله هست (تا «۵۰۰ واریز کردم به مهر» قسط مهر حساب نشود)
        const allowFuzzy = /(?:قسط|وام|اشتراک|تمدید)/.test(txt);
        const unpaidSubs = getSubs().filter(s => s.active !== false && !subMonthEntry(s, curM));
        const unpaidLocks = getLockedBills().filter(b => billUnpaidMonths(b).length > 0);
        const hitSub = unpaidSubs.find(s => txt.includes(normFa(s.title))) || (allowFuzzy && fuzzyFindName(txt, unpaidSubs.map(s => s.title)) ? unpaidSubs.find(s => s.title === fuzzyFindName(txt, unpaidSubs.map(x => x.title))) : null);
        if (hitSub && (txt.includes('اشتراک') || !unpaidLocks.some(b => txt.includes(normFa(b.title))))) {
          return { kind: 'paySub', subId: hitSub.id, title: hitSub.title, amount: subAmountToToman(hitSub), card: hitSub.card || defCard };
        }
        const activeLocks = unpaidLocks;
        const hitLock = activeLocks.find(b => txt.includes(normFa(b.title))) || (allowFuzzy && fuzzyFindName(txt, activeLocks.map(b => b.title)) ? activeLocks.find(b => b.title === fuzzyFindName(txt, activeLocks.map(x => x.title))) : null);
        if (hitLock) {
          return { kind: 'payLocked', lockId: hitLock.id, title: hitLock.title, amount: hitLock.amount, card: hitLock.card || defCard };
        }
      }

      // -۲.۷) ثبت یادداشت سریع روی پرونده کارفرما («برای کارفرما یادداشت بذار ...»)
      if (matchedClient && /یادداشت/.test(txt) && /(?:بذار|بگذار|بنویس|ثبت|اضافه)/.test(txt)) {
        const nm = txt.match(/یادداشت\s*(?:بذار|بگذار|بنویس|ثبت\s*کن|اضافه\s*کن)?\s*(.+)$/);
        const noteBody = nm ? nm[1].replace(/^(?:که|اینکه|رو|را)\s+/, '').trim() : '';
        if (noteBody.length >= 2) {
          return { kind: 'clientNote', client: matchedClient, note: noteBody };
        }
      }

      // -۲.۶) ثبت حقوق ماهانه با یک جمله («حقوق این ماه واریز شد»)
      if (/حقوق/.test(txt) && /(?:واریز شد|اومد|آمد|گرفتم|ثبت)/.test(txt)) {
        const sc = getSalaryConfig();
        const salAmt = amt > 0 ? amt : (sc && sc.amount > 0 ? sc.amount : 0);
        const salAcc = matchedAcc || (sc && sc.account) || defCard;
        if (salAmt > 0) {
          return { kind: 'tx', date: d, type: 'درآمد', category: 'حقوق ماهانه', amount: salAmt, account: salAcc, notes: 'حقوق ماهانه' };
        }
      }

      // -۲.۵) افزودن اشتراک ماهانه با تومان، دلار یا یورو (مثلاً «اشتراک کلاد ۲۱.۴۲ یورو روز ۱۵»)
      if (/(?:اشتراک)/.test(txt) && !/(?:بازپرداخت|ریخت|برگشت|واریز)/.test(txt)) {
        const isEur = /(?:یورو|eur|€)/i.test(txt);
        const isUsd = !isEur && /(?:دلار|usd|\$)/i.test(txt);
        let subCur = isEur ? 'EUR' : (isUsd ? 'USD' : 'IRT');
        let subAmt = amt;
        if (isEur || isUsd) {
          const dm = toEn(txt).match(/(\d+(?:[.,/]\d+)?)\s*(?:یورو|دلار|eur|usd|€|\$)/i);
          if (dm) subAmt = Number(dm[1].replace(/[,/]/g, '.')) || 0;
        }
        if (subAmt > 0) {
          const dayM = toEn(txt).match(/روز\s*(\d{1,2})/);
          const renewDay = dayM ? Math.min(30, Math.max(1, parseInt(dayM[1], 10))) : 1;
          const sTitle = (' ' + txt + ' ')
            .replace(/(\d+(?:[.,/]\d+)?)\s*(?:یورو|دلار|eur|usd|میلیون|ملیون|هزار\s*(?:تومان|تومن|تون)?|تومن|تومان|تون)?/gi, ' ')
            .replace(/روز\s*\d{1,2}/g, ' ')
            .replace(/(?:^|\s)(?:اشتراک|ماهانه|اضافه|کن|بساز|ثبت|بذار|جدید|روی|کارت|از|به|با|بلو|مهر|مسکن|پس‌انداز|سود|تومان|تومن|یورو|دلار)(?=\s|$)/gi, ' ')
            .replace(/\s+/g, ' ').trim() || 'اشتراک ماهانه';
          return { kind: 'sub', title: sTitle, amount: subAmt, currency: subCur, renewDay: renewDay, card: matchedAcc || '' };
        }
      }

            // -۲) قفل کردن هزینه ثابت روی کارت (مثلاً «۲ میلیون برای دارو روی بلو قفل کن»)
      if (/(?:قفل کن|قفل|رزرو کن|رزرو)/.test(txt) && amt > 0) {
        const dayM = txt.match(/روز\s*(\d{1,2})/);
        const payDay = dayM ? Math.min(30, Math.max(1, parseInt(dayM[1], 10))) : 15;
        const title = (' ' + normalizeColloquialNums(txt) + ' ')
          .replace(/(\d+(?:\.\d+)?)\s*(?:میلیون|ملیون|هزار\s*(?:تومان|تومن|تون)?|تومن|تومان|تون)?/g, ' ')
          .replace(/(?:^|\s)(?:یک|یه|دو|سه|چهار|پنج|قفل|کن|رزرو|برای|روی|تو|توی|از|کارت|بانک|بلو|مهر|مسکن|روز|هر\s*ماه)(?=\s|$)/g, ' ')
          .replace(/\s+/g, ' ').trim();
        return { kind: 'lockedBill', title: title || 'هزینه قفل‌شده', amount: amt, card: defCard, payDay: payDay };
      }

      // -۱) ساخت هدف پس‌انداز متصل به کارت (مثلاً «هدف خرید رم ۶۰ میلیون روی مسکن پس‌انداز»)
      if (txt.includes('هدف') && amt > 0) {
        const title = (' ' + txt + ' ')
          .replace(/(\d+(?:\.\d+)?)\s*(?:میلیون|ملیون|هزار\s*(?:تومان|تومن|تون)?|تومن|تومان|تون)?/g, ' ')
          .replace(/(?:^|\s)(?:هدف|وصل|به|روی|کارت|بانک|بلو|مهر|مسکن|پس‌انداز|سود|بذار|بساز|اضافه|کن|تومان|تومن)(?=\s|$)/g, ' ')
          .replace(/\s+/g, ' ').trim();
        return { kind: 'goal', title: title || 'هدف جدید', amount: amt, card: matchedAcc || accList.find(a => a.includes('پس')) || defCard };
      }

      // -۰.۶) تحویل یک کار مشخص («ریلز ۱ آریا رو تحویل دادم» / «ریلز ۳ تحویل شد»)
      const deliverVerb = /(?:تحویل\s*شد|تحویل\s*دادم|تحویل\s*داده\s*شد|تموم\s*شد|ارسال\s*شد|انجام\s*شد)/.test(txt);
      if (deliverVerb && !/(?:همه|کل\s*کارها|کارهای)/.test(txt)) {
        const openW = (state.workItems || []).filter(w => (w.status === 'ضبط شده' || w.status === 'در حال ادیت') && w.title && (!matchedClient || w.client === matchedClient));
        const titleHit = (w) => {
          const tt = normFa(w.title);
          const i = txt.indexOf(tt);
          if (i < 0) return 0;
          const nx = txt.charAt(i + tt.length);
          return /\d/.test(nx) ? 0 : tt.length; // «ریلز ۱» نباید «ریلز ۱۰» را بگیرد
        };
        let bestLen = 0, hits = [];
        openW.forEach(w => {
          const L = titleHit(w);
          if (L > bestLen) { bestLen = L; hits = [w]; } else if (L && L === bestLen) hits.push(w);
        });
        // عنوانی که فقط اسم نوع کار است («ویدیو») مشخص نیست
        if (hits.length && /^(?:ریلز|ویدیو|کلیپ|کار)$/.test(normFa(hits[0].title))) hits = [];
        if (hits.length === 1) {
          const hitW = hits[0];
          return { kind: 'deliverWork', workId: hitW.id, client: hitW.client, title: hitW.title, amount: Number(hitW.amount) || 0 };
        }
        if (hits.length > 1 && !matchedClient) {
          return { kind: 'qa', answer: 'چند کار باز با عنوان «' + hits[0].title + '» هست (' + hits.map(w => w.client).join('، ') + ')؛ اسم کارفرما را هم بگو.' };
        }
      }

      // -۰.۵) تحویل دادن ویدیوهای در حال ادیت یک کارفرما با صدا
      if (matchedClient && /(?:تحویل شد|تحویل دادم|تموم شد|ارسال شد)/.test(txt) && amt === 0) {
        return { kind: 'deliverClient', client: matchedClient, amount: 0, notes: 'ثبت تحویل ویدیوهای در حال ادیت ' + matchedClient };
      }

      // ۰) تنظیم مستقیم موجودی کارت (مثلاً «موجودی بلو رو بکن ۵ میلیون»)
      if (txt.includes('موجودی') && matchedAcc && amt >= 0 && /(?:بکن|بذار|بگذار|تنظیم|شد|هست|است)/.test(txt)) {
        return { kind: 'setBalance', account: matchedAcc, amount: amt, notes: 'تنظیم موجودی کارت ' + matchedAcc };
      }

      // ۱) یادآور قسط یا چک (دارای کلمه یادآور / سررسید / چک / یا قسط با تاریخ آینده)
      if (/(?:یادآور|یادآوری|سررسید|چک)/.test(txt) || (txt.includes('قسط') && d !== todayJalali())) {
        const title = txt
          .replace(/(\d+(?:\.\d+)?)\s*(?:میلیون|ملیون|هزار\s*(?:تومان|تومن|تون)?|تومن|تومان|تون)/g, '')
          .replace(/(?:یه|یک)?\s*(?:یادآور|یادآوری|سررسید)\s*(?:بذار|بگذار|ثبت\s*کن|بساز|اضافه\s*کن)?/g, '')
          .replace(/(?:امروز|فردا|پس‌فردا|پس\s*فردا|هفته\s*بعد|از\s*کارت|از\s*بانک|کارت|بانک|بلو|مهر|مسکن|\d{1,2}\s*(?:فروردین|اردیبهشت|خرداد|تیر|مرداد|شهریور|مهر|آبان|آذر|دی|بهمن|اسفند))/g, '')
          .replace(/^\s*(?:برای|واسه|جهت|بابت)\s+/g, '')
          .replace(/\s+/g, ' ').trim();
        return { kind: 'reminder', title: title || 'یادآور قسط', amount: amt, dueDate: d, card: defCard };
      }

      // ۲) حقوق ماهانه
      if (txt.includes('حقوق') && amt > 0) {
        return { kind: 'tx', date: d, type: 'درآمد', category: 'حقوق ماهانه', amount: amt, account: matchedAcc || accList.find(a => a.includes('مهر')) || defCard, notes: 'حقوق ماهانه' };
      }

      // ۳) انتقال کارت‌به‌کارت
      if (amt > 0 && !matchedClient) {
        const fromM = txt.match(/از\s+(?:کارت\s+|بانک\s+|حساب\s+)?([^\s]+)/);
        const toM = txt.match(/(?:به|تو|توی|رو|روی)\s+(?:کارت\s+|بانک\s+|حساب\s+|باکس\s+)?([^\s]+)/);
        const findAcc = (w) => {
          if (!w) return '';
          w = w.replace(/^(?:بلوبانک|بلو\s*بانک)$/, 'بلو');
          return accList.find(a => a === w) || accList.find(a => a.includes(w) || w.includes(a.split(' ')[0])) || '';
        };
        const fa = fromM ? findAcc(fromM[1]) : '';
        const ta = toM ? findAcc(toM[1]) : '';
        if (fa && ta && fa !== ta) {
          return { kind: 'transfer', date: d, amount: amt, fromAccount: fa, toAccount: ta, notes: 'کارت‌به‌کارت' };
        }
      }

      // ۴) دریافتی از کارفرما
      if (matchedClient && /(?:واریز|داد|دریافتی|تسویه|پرداخت کرد|ریخت|ریختن|فرستاد|زد به|کارت به کارت کرد)/.test(txt) && !/(?:ریلز|ویدیو|کلیپ)/.test(txt) && amt > 0) {
        return { kind: 'payment', date: d, client: matchedClient, amount: amt, toAccount: defCard, notes: '' };
      }

      // ۵) ویدیو یا روز ضبط برای کارفرما
      if (matchedClient && (txt.includes('ریلز') || txt.includes('ویدیو') || txt.includes('کلیپ') || txt.includes('ضبط') || txt.includes('تجهیزات'))) {
        const qM = txt.match(/(\d+)\s*(?:تا|عدد)?\s*(?:ریلز|ویدیو|کلیپ)/);
        const qty = qM ? Math.max(1, parseInt(qM[1], 10)) : 1;
        const prof = (state.clientProfiles || {})[matchedClient] || {};
        const unitAmt = amt > 0 ? amt : (prof.defaultVideoRate || 0);
        const status = /(?:تحویل\s*(?:شد|شده|دادم))/.test(txt) ? 'تحویل شده' : 'در حال ادیت';
        const wType = txt.includes('تجهیزات') ? 'اجاره تجهیزات' : (txt.includes('ضبط') && !txt.includes('ریلز') && !txt.includes('ویدیو') ? 'روز ضبط' : 'ویدیو');
        let dueD = '';
        const dm = txt.match(/(?:مهلت|ددلاین|تحویل\s*تا|تا)\s*(امروز|فردا|پس‌فردا|پس فردا|\d{4}\/\d{1,2}\/\d{1,2})/);
        if (dm) {
          const dv = dm[1];
          if (dv === 'امروز') dueD = todayJalali();
          else if (dv === 'فردا') dueD = shiftJalaliDate(todayJalali(), 1);
          else if (dv.includes('پس')) dueD = shiftJalaliDate(todayJalali(), 2);
          else dueD = normalizeDateStr(dv);
        }
        return { kind: 'work', date: d, client: matchedClient, type: wType, title: prof.defaultVideoPrefix || (wType === 'ویدیو' ? 'ریلز' : wType), qty: qty, status: status, amount: unitAmt, dueDate: dueD, notes: '' };
      }

      // ۶) هزینه یا درآمد معمولی
      if (amt > 0) {
        const isInc = /(?:بازپرداخت|درآمد|سود|واریز شد|واریز|ریختن|ریخت|اومد|آمد|گرفتم|برگشت|بزن رو)/.test(txt) && !/(?:خرج|هزینه|خرید|پرداخت|پیاده شدم|رفت واسه)/.test(txt);
        let cat = isInc ? 'درآمد متفرقه' : 'سایر';
        if (!isInc) {
          const inferred = inferExpenseCategoryFromText(txt);
          if (inferred) cat = inferred;
        } else {
          if (/(بازپرداخت|برگشت هزینه|پول اشتراک|شرکت.*ریخت|سهم شرکت)/.test(txt)) cat = 'بازپرداخت هزینه';
          else if (/(حقوق|ماهانه)/.test(txt)) cat = 'حقوق ماهانه';
          else if (/(سود|بانک)/.test(txt)) cat = 'سود بانکی';
          else if (/(پروژه|ویدیو|ادیت|ضبط|کارفرما)/.test(txt)) cat = 'درآمد پروژه';
        }
        const cleanedNote = (' ' + normalizeColloquialNums(txt) + ' ')
          .replace(/(\d+(?:\.\d+)?)\s*(?:میلیون|ملیون|هزار\s*(?:تومان|تومن|تون)?|تومن|تومان|تون)?/g, ' ')
          .replace(/(?:^|\s)(?:یک|یه|دو|سه|چهار|پنج|شش|هفت|هشت|نه|ده|یازده|دوازده|سیزده|چهارده|پانزده|پونزده|شانزده|شونزده|هفده|هجده|نوزده|بیست|سی|چهل|پنجاه|شصت|هفتاد|هشتاد|نود|صد|دویست|سیصد|چهارصد|پانصد|پونصد|ششصد|شیشصد|هفتصد|هشتصد|نهصد|نوصد|نیم|میلیون|ملیون|هزار|تومان|تومن|تون)(?=\s|$)/g, ' ')
          .replace(/(?:^|\s)(?:پریروز|دیروز|امروز|فردا|پس‌فردا|بلوبانک|بلو\s*بانک|بانک\s*مهر|بانک\s*مسکن|بانک\s*بلو|بلو|مهر|مسکن|پس‌انداز|سود)(?=\s|$)/g, ' ')
          .replace(/(?:^|\s)(?:واریز\s*شد|واریز\s*کردم|واریز\s*کرد|واریز|خرج\s*شد|خرج\s*کردم|خرج|پرداخت\s*شد|پرداخت\s*کردم|پرداخت|درآمد|هزینه|مبلغ|پول|حسابم|حساب|کارتم|کارت|بانک|اومد|آمد|رفت|دادم|گرفتم|برگشت|شد|کردم|کرد|از|به|تو|توی|در|پیاده\s*شدم|ریختن|خریدم|برام|واسه|بابت|برای|رو|را|یه|با)(?=\s|$)/g, ' ')
          .replace(/(?:^|\s)و(?=\s|$)/g, ' ')
          .replace(/\s+/g, ' ').trim();
        const finalNote = cleanedNote.length >= 2 ? cleanedNote : (isInc ? 'واریز به حساب' : cat);
        return { kind: 'tx', date: d, type: isInc ? 'درآمد' : 'هزینه', category: cat, amount: amt, account: defCard, notes: finalNote };
      }
      return null;
    }

    let __lastVoiceParsedRaw = '';
    function runAiVoiceNow() {
      const inp = document.getElementById('aiInputText');
      const txt = inp ? inp.value.trim() : '';
      if (!txt) { showToast('اول یک دستور بنویس یا با میکروفون بگو'); return; }
      if (aiParsedItems && aiParsedItems.length > 0 && __lastVoiceParsedRaw === txt) {
        commitAiParsedItems(false);
        return;
      }
      runAiParse(false);
      __lastVoiceParsedRaw = txt;
    }
    function runAiParse(silent) {
      stopVoiceRec();
      const raw = document.getElementById('aiInputText').value.trim();
      if (!raw) { if (!silent) showToast('ابتدا صحبت کن یا متنی بنویس'); return; }

      // پشتیبانی از چند دستور پشت‌سرهم (جدا شده با ویرگول، خط جدید، «هم» یا «و برای / و از»)
      const clauses = (function(str) {
        const numPrev = /(?:میلیون|ملیون|هزار|صد|دویست|سیصد|چهارصد|پانصد|پونصد|بیست|سی|چهل|پنجاه|شصت|هفتاد|هشتاد|نود)$/;
        const startNext = /^(?:برای\s|از\s|قسط\s|حقوق\s|اشتراک\s|هدف\s|یادآور\s|\d+|یک\s|یه\s|دو\s|سه\s|چهار\s|پنج\s|شش\s|هفت\s|هشت\s|نه\s|ده\s|صد\s|دویست\s|سیصد\s|چهارصد\s|پانصد\s|پونصد\s)/;
        // «2,500,000» یا «۲٬۵۰۰٬۰۰۰» نباید در برش جمله‌ها خرد شود
        let prevS;
        do { prevS = str; str = str.replace(/([\d۰-۹٠-٩])[,٬]([\d۰-۹٠-٩]{3})(?![\d۰-۹٠-٩])/g, '$1$2'); } while (str !== prevS);
        const lines = str.split(/[،,\n]+/).map(s => s.trim()).filter(Boolean);
        const out = [];
        lines.forEach(line => {
          const parts = line.split(/\s+و\s+/);
          let cur = parts[0] || '';
          for (let i = 1; i < parts.length; i++) {
            const p = parts[i].trim();
            if (startNext.test(toEn(p)) && !numPrev.test(cur.trim())) {
              if (cur.trim()) out.push(cur.trim());
              cur = p;
            } else {
              cur += ' و ' + p;
            }
          }
          if (cur.trim()) out.push(cur.trim());
        });
        return out;
      })(raw);

      const results = [];
      clauses.forEach(cl => {
        const parsed = parseSingleVoiceClause(cl);
        if (parsed) results.push(parsed);
      });

      if (!results.length) {
        const fallback = parseSingleVoiceClause(raw);
        if (fallback) results.push(fallback);
      }

      if (!results.length) {
        document.getElementById('aiPreviewWrap').style.display = 'none';
        const qb = document.getElementById('aiQaAnswer');
        if (!silent && qb) {
          qb.style.display = 'block';
          qb.innerHTML =
            '<div style="font-size:12px;font-weight:700;margin-bottom:6px;">دقیق متوجه نشدم؛ یکی از این نمونه‌ها را امتحان کن:</div>' +
            '<div class="qa-actions-row" style="margin-top:4px;padding-top:6px;">' +
              '<button type="button" class="qa-act-chip" onclick="setAiExample(\'فردا چه برنامه‌ای داریم؟\')">فردا چه برنامه‌ای داریم؟</button>' +
              '<button type="button" class="qa-act-chip" onclick="setAiExample(\'این ماه چه قسط‌هایی دارم؟\')">قسط‌های این ماه</button>' +
              '<button type="button" class="qa-act-chip" onclick="setAiExample(\'وضعیتم چطوره؟\')">جمع‌بندی وضعیت</button>' +
            '</div>';
        }
        return;
      }

      const qaBox = document.getElementById('aiQaAnswer');
      const qaItem = results.find(r => r.kind === 'qa');
      if (qaItem) {
        if (qaBox) {
          const ansHtml = '<div style="white-space:pre-line;line-height:1.75;">' + escapeHtml(qaItem.answer) + '</div>';
          const actsHtml = (qaItem.actions && qaItem.actions.length)
            ? '<div class="qa-actions-row">' + qaItem.actions.map(a =>
                '<button type="button" class="qa-act-chip" onclick="runVoiceQaAction(\'' + escapeHtml(a.code).replace(/'/g, "\\'") + '\')">' + escapeHtml(a.label) + '</button>'
              ).join('') + '</div>'
            : '';
          qaBox.innerHTML = ansHtml + actsHtml;
          qaBox.style.display = 'block';
        }
        document.getElementById('aiPreviewWrap').style.display = 'none';
        return;
      }
      if (qaBox) qaBox.style.display = 'none';
      aiParsedItems = results;
      document.getElementById('aiSummaryText').textContent = toFa(results.length) + ' مورد در ۰ ثانیه آماده شد (قابل ویرایش قبل از ثبت):';
      renderAiPreviewList();
      document.getElementById('aiPreviewWrap').style.display = 'block';
      document.getElementById('aiMicStatus').textContent = 'آماده تأیید — اگر نیاز است عدد یا کارت را اصلاح کن';
    }

    function updateAiItemField(idx, field, val) {
      if (!aiParsedItems[idx]) return;
      if (field === 'amount') aiParsedItems[idx].amount = parseNum(val);
      else { aiParsedItems[idx][field] = val; if (field === 'category' && aiParsedItems[idx].notes) learnVoiceCategory(aiParsedItems[idx].notes, val); }
    }
    function toggleAiTxType(idx) {
      const it = aiParsedItems[idx];
      if (!it || it.kind !== 'tx') return;
      it.type = it.type === 'درآمد' ? 'هزینه' : 'درآمد';
      it.category = it.type === 'درآمد' ? 'درآمد متفرقه' : 'سایر';
      renderAiPreviewList();
    }

    function removeAiParsedItem(idx) {
      aiParsedItems.splice(idx, 1);
      if (!aiParsedItems.length) document.getElementById('aiPreviewWrap').style.display = 'none';
      else renderAiPreviewList();
    }

    function renderAiPreviewList() {
      const kindLabels = { work: 'کار / ویدیو', payment: 'دریافتی کارفرما', tx: 'تراکنش مالی', transfer: 'کارت‌به‌کارت', reminder: 'یادآور / قسط', setBalance: 'تنظیم موجودی کارت', lockedBill: '🔒 قفل هزینه ثابت', goal: 'هدف پس‌انداز', sub: 'اشتراک ماهانه', deliverClient: 'ثبت تحویل کار', deliverWork: 'تحویل یک کار', completeReminder: 'انجام یادآور', paySub: 'پرداخت اشتراک', subCompany: 'پرداخت شرکتی اشتراک', payLocked: 'پرداخت قسط قفل‌شده', clientNote: 'یادداشت کارفرما', undoLastTx: 'حذف آخرین ثبت', editLastTx: 'اصلاح آخرین ثبت', addDebt: 'ثبت قرض / دنگ', settleDebt: 'تسویه قرض', boxAdjust: 'باکس هدف' };
      const accNames = getOrderedCards(state.accounts.filter(a => !a.archived)).map(a => a.name);
      document.getElementById('aiPreviewList').innerHTML = aiParsedItems.map((it, idx) => {
        const kLbl = kindLabels[it.kind] || it.kind;
        let desc = '';
        if (it.kind === 'work') desc = (it.client || '') + '، ' + toFa(it.qty || 1) + ' عدد ' + (it.title || it.type || 'ویدیو') + ' (' + (it.status || 'در حال ادیت') + ')، ' + toFa(it.date || '');
        else if (it.kind === 'payment') desc = (it.client || '') + '، ' + toFa(it.date || '');
        else if (it.kind === 'tx') desc = (it.type || 'هزینه') + '، ' + (it.category || '') + '، ' + toFa(it.date || '') + (it.notes ? '، ' + it.notes : '');
        else if (it.kind === 'transfer') desc = 'از ' + (it.fromAccount || '') + ' به ' + (it.toAccount || '') + '، ' + toFa(it.date || '');
        else if (it.kind === 'reminder') desc = (it.title || '') + '، سررسید ' + toFa(it.dueDate || '');
        else if (it.kind === 'setBalance') desc = 'تنظیم موجودی نهایی کارت ' + (it.account || '');
        else if (it.kind === 'lockedBill') desc = (it.title || '') + '، کارت ' + (it.card || '') + '، روز ' + toFa(it.payDay || 15);
        else if (it.kind === 'goal') desc = (it.title || '') + '، متصل به ' + (it.card || '');
        else if (it.kind === 'sub') desc = (it.title || '') + '، ' + formatSubOrigPrice(it) + '، روز ' + toFa(it.renewDay || 1);
        else if (it.kind === 'deliverClient') desc = 'تغییر وضعیت ویدیوهای در حال ادیت ' + (it.client || '') + ' به تحویل‌شده';
        else if (it.kind === 'deliverWork') desc = '«' + (it.title || '') + '» ' + (it.client || '') + ' ← تحویل‌شده';
        else if (it.kind === 'completeReminder') desc = 'تیک یادآور «' + (it.title || '') + '» (بدون ثبت هزینه)';
        else if (it.kind === 'subCompany') desc = 'اشتراک «' + (it.title || '') + '» را شرکت مستقیم پرداخت کرد (اثر ۰)';
        else if (it.kind === 'paySub') desc = 'ثبت پرداخت اشتراک «' + (it.title || '') + '» از ' + (it.card || '');
        else if (it.kind === 'payLocked') desc = 'ثبت پرداخت قفل‌شده «' + (it.title || '') + '» از ' + (it.card || '');
        else if (it.kind === 'clientNote') desc = 'یادداشت برای ' + (it.client || '') + ': ' + (it.note || '');
        else if (it.kind === 'undoLastTx') desc = 'حذف آخرین تراکنش: ' + (it.title || '');
        else if (it.kind === 'editLastTx') desc = 'اصلاح آخرین تراکنش' + (it.newAccount ? (' ← کارت ' + it.newAccount) : '') + (it.newAmount > 0 ? (' ← مبلغ ' + fmt(it.newAmount) + ' ت') : '');
        else if (it.kind === 'addDebt') desc = (it.debtType === 'owed_to_me' ? 'قرض به ' : 'قرض از ') + (it.person || '') + '، ' + fmt(it.amount) + ' ت (' + (it.card || '') + ')';
        else if (it.kind === 'settleDebt') desc = 'تسویه قرض ' + (it.person || '') + ' (' + fmt(it.amount) + ' ت ← ' + (it.card || '') + ')';
        else if (it.kind === 'boxAdjust') desc = (it.sign > 0 ? 'واریز به باکس ' : 'برداشت از باکس ') + (it.title || '') + ' (' + fmt(it.amount) + ' ت)';

        const accField = it.kind === 'payment' ? 'toAccount' : ((it.kind === 'reminder' || it.kind === 'lockedBill' || it.kind === 'goal') ? 'card' : ((it.kind === 'tx' || it.kind === 'setBalance') ? 'account' : ''));
        const accSelectHtml = accField
          ? '<select class="ai-edit-inp" onchange="updateAiItemField(' + idx + ',\'' + accField + '\',this.value)">' +
              accNames.map(a => '<option value="' + escapeHtml(a) + '"' + (it[accField] === a ? ' selected' : '') + '>' + escapeHtml(a) + '</option>').join('') +
            '</select>'
          : '<input type="text" class="ai-edit-inp" value="' + escapeHtml(it.notes || it.title || '') + '" placeholder="توضیح" oninput="updateAiItemField(' + idx + ',\'' + (it.kind === 'work' ? 'title' : 'notes') + '\',this.value)" />';

        return '<div class="ai-item-card">' +
          '<div class="row-head">' +
            '<span class="row-title">' + escapeHtml(kLbl) + '</span>' +
            '<button type="button" class="mini-btn del" onclick="removeAiParsedItem(' + idx + ')">حذف</button>' +
          '</div>' +
          '<div class="row-sub">' + escapeHtml(desc) + '</div>' +
          '<div class="ai-edit-row">' +
            '<input type="text" inputmode="numeric" dir="ltr" class="ai-edit-inp" value="' + (it.amount ? fmt(it.amount) : '') + '" placeholder="مبلغ (تومان)" oninput="formatMoneyInput(this); updateAiItemField(' + idx + ',\'amount\',this.value)" />' +
            accSelectHtml +
          '</div>' +
          (it.kind === 'tx'
            ? '<div class="ai-edit-row-3">' +
                '<button type="button" class="ai-type-btn ' + (it.type === 'درآمد' ? 'inc' : 'exp') + '" onclick="toggleAiTxType(' + idx + ')">' + (it.type === 'درآمد' ? '+ درآمد ⇄' : '− هزینه ⇄') + '</button>' +
                '<select class="ai-edit-inp" style="grid-column:span 2;" onchange="updateAiItemField(' + idx + ',\'category\',this.value)">' +
                  (it.type === 'درآمد' ? getIncomeCats() : getExpenseCats()).map(c => '<option value="' + escapeHtml(c) + '"' + (it.category === c ? ' selected' : '') + '>' + escapeHtml(c) + '</option>').join('') +
                '</select>' +
              '</div>'
            : '') +
        '</div>';
      }).join('');
    }

    function updateBatchTotal() {
      const el = document.getElementById('batchTotal');
      if (!el) return;
      const n = Math.min(30, Math.max(0, Math.round(parseNum(document.getElementById('bVidCount').value))));
      const vp = parseNum(document.getElementById('bVidPrice').value);
      const sf = parseNum(document.getElementById('bShootFee').value);
      const gf = parseNum(document.getElementById('bGearFee').value);
      const total = n * vp + sf + gf;
      const parts = [];
      if (n) parts.push(toFa(n) + ' ویدیو' + (vp ? ' × ' + fmt(vp) : ' (قیمت بعداً)'));
      if (sf) parts.push('ضبط ' + fmt(sf));
      if (gf) parts.push('تجهیزات ' + fmt(gf));
      if (!parts.length && !total) { el.style.display = 'none'; return; }
      el.style.display = 'block';
      el.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;"><span>جمع تقریبی این روز ضبط:</span><strong style="color:var(--primary);font-size:13.5px;">' + fmt(total) + ' تومان</strong></div>' +
        (parts.length ? '<div style="font-size:11px;color:var(--muted);margin-top:3px;">' + parts.join(' + ') + '</div>' : '');
    }
    function sanitizeVoiceItem(raw) {
      if (!raw || typeof raw !== 'object') return null;
      const it = Object.assign({}, raw);
      if (!['work', 'payment', 'tx', 'transfer', 'reminder', 'setBalance', 'lockedBill', 'goal', 'sub', 'deliverClient', 'deliverWork', 'completeReminder', 'paySub', 'subCompany', 'payLocked', 'clientNote', 'undoLastTx', 'editLastTx', 'addDebt', 'settleDebt', 'boxAdjust'].includes(it.kind)) return null;
      it.date = normalizeDateStr(it.date) || todayJalali();
      it.dueDate = normalizeDateStr(it.dueDate) || (it.kind === 'reminder' ? todayJalali() : '');
      it.amount = it.kind === 'sub' ? Math.max(0, Number(it.amount) || 0) : Math.max(0, Math.round(Number(it.amount) || 0));
      it.notes = String(it.notes || '').trim().slice(0, 180);
      if (it.kind === 'work') it.qty = Math.min(30, Math.max(1, parseInt(it.qty || 1, 10) || 1));
      return it;
    }

    function commitAiParsedItems(keepOpen) {
      if (!aiParsedItems.length) return;
      const d = todayJalali();
      const defCard = (getOrderedCards(state.accounts.filter(a => !a.archived))[0] || {}).name || 'بلو';
      let count = 0;
      aiParsedItems.map(sanitizeVoiceItem).filter(Boolean).forEach(it => {
        if (it.kind === 'work' && it.client) {
          const qty = Math.max(1, parseInt(it.qty || 1, 10) || 1);
          const unitAmt = Number(it.amount) || 0;
          for (let q = 0; q < qty; q++) {
            const title = qty > 1 ? ((it.title || 'ریلز') + ' ' + toFa(q + 1)) : (it.title || it.type || 'ویدیو');
            enqueueOp('addWorkItem', {
              id: genId('wk'), date: it.date || d, client: it.client, type: it.type || 'ویدیو',
              title: title, status: it.status || 'در حال ادیت', amount: unitAmt,
              dueDate: it.dueDate || '', notes: it.notes || ''
            }, '');
          }
          count++;
        } else if (it.kind === 'payment' && it.client && Number(it.amount) > 0) {
          enqueueOp('addPayment', {
            id: genId('pay'), date: it.date || d, client: it.client, linkedTxId: genId('tx'),
            amount: Number(it.amount), toAccount: it.toAccount || defCard, notes: it.notes || ''
          }, '');
          count++;
        } else if (it.kind === 'tx' && Number(it.amount) > 0) {
          const isInc = it.type === 'درآمد';
          const acc = it.account || defCard;
          const _vTxId = genId('tx'); setLastTrackedTxId(_vTxId); enqueueOp('addTransaction', { id: _vTxId, date: it.date || d, type: isInc ? 'درآمد' : 'هزینه',
            category: it.category || (isInc ? 'درآمد متفرقه' : 'سایر'),
            amount: Number(it.amount),
            fromAccount: isInc ? '' : acc,
            toAccount: isInc ? acc : '',
            notes: it.notes || ''
          }, ''); if (it.category === 'بازپرداخت هزینه') { const _rSid = it.linkedSubId || (getSubs().find(s => normFa(it.notes || '').includes(normFa(s.title))) || {}).id; if (_rSid) applySubReimbursementRecord(_rSid, it.amount, _vTxId, acc); }
          count++;
        } else if (it.kind === 'transfer' && Number(it.amount) > 0 && it.fromAccount && it.toAccount && it.fromAccount !== it.toAccount) {
          const toObjV = state.accounts.find(a => a.name === it.toAccount);
          enqueueOp('addTransaction', {
            id: genId('tx'), date: it.date || d, type: 'انتقال', category: (toObjV && toObjV.type === 'باکس بلو') ? 'انتقال به باکس' : 'کارت به کارت',
            amount: Number(it.amount), fromAccount: it.fromAccount, toAccount: it.toAccount,
            notes: it.notes || ''
          }, '');
          count++;
        } else if (it.kind === 'setBalance' && it.account) {
          const accObj = state.accounts.find(a => !a.archived && a.name === it.account);
          if (accObj) {
            const deltaFlow = (accObj.currentBalance || 0) - (accObj.initialBalance || 0);
            const newInitial = (Number(it.amount) || 0) - deltaFlow;
            enqueueOp('updateAccount', {
              id: accObj.id, name: accObj.name, type: accObj.type || 'کارت بانکی',
              initialBalance: newInitial, cardNumber: accObj.cardNumber || '', notes: accObj.notes || ''
            }, '');
            count++;
          }
        } else if (it.kind === 'lockedBill' && it.title && Number(it.amount) > 0) {
          const lb = getLockedBills();
          lb.push({ id: genId('lb'), title: it.title, amount: Number(it.amount), card: it.card || defCard, payDay: it.payDay || 15, locked: true, paidMonth: '', startMonth: monthKeyFromDate(todayJalali()) });
          saveLockedBills(lb);
          count++;
        } else if (it.kind === 'goal' && it.title && Number(it.amount) > 0) {
          const gl = getGoals();
          gl.push({ id: genId('gl'), title: it.title, target: Number(it.amount), card: it.card || defCard });
          saveGoals(gl);
          count++;
        } else if (it.kind === 'sub' && it.title && Number(it.amount) > 0) {
          const sl = getSubs();
          sl.push({ id: genId('sub'), title: it.title, amount: Number(it.amount), currency: it.currency || 'IRT', renewDay: Number(it.renewDay) || 1, card: it.card || '', active: true });
          saveSubs(sl);
          count++;
        } else if (it.kind === 'deliverClient' && it.client) {
          const ids = state.workItems.filter(w => w.client === it.client && (w.status === 'در حال ادیت' || w.status === 'ضبط شده')).map(w => w.id);
          if (ids.length) {
            enqueueOp('bulkDeliverClientEditing', { ids: ids }, '');
            count++;
          }
        } else if (it.kind === 'deliverWork' && it.workId) {
          const w = state.workItems.find(x => x.id === it.workId);
          if (w && w.status !== 'تحویل شده') {
            enqueueOp('updateWorkStatus', { id: w.id, newStatus: 'تحویل شده', finalAmount: Number(it.amount) || w.amount }, '');
            count++;
          }
        } else if (it.kind === 'completeReminder' && it.remId) {
          markReminderPaid(it.remId, false);
          count++;
        } else if (it.kind === 'paySub' && it.subId) {
          paySubNow(it.subId);
          count++;
        } else if (it.kind === 'subCompany' && it.subId) {
          markSubCompanyDirectPaid(it.subId);
          count++;
        } else if (it.kind === 'payLocked' && it.lockId) {
          payLockedBill(it.lockId);
          count++;
        } else if (it.kind === 'clientNote' && it.client && it.note) {
          const m = getClientNotesMap();
          m[it.client] = m[it.client] ? (m[it.client] + '\n' + it.note) : it.note;
          try { localStorage.setItem(CNOTES_KEY, JSON.stringify(m)); } catch (e) {}
          queueCloudExtrasSync('clientNotes', m);
          count++;
        } else if (it.kind === 'addDebt' && it.person && it.amount > 0) {
          const dl = getDebts();
          dl.unshift({ id: genId('db'), type: it.debtType || 'owed_to_me', person: it.person, amount: it.amount, card: it.card || '', date: todayJalali(), notes: '', settled: false });
          saveDebts(dl);
          if (it.card) {
            const isLend = (it.debtType || 'owed_to_me') === 'owed_to_me';
            enqueueOp('addTransaction', { id: genId('tx'), date: todayJalali(), type: isLend ? 'هزینه' : 'درآمد', category: 'قرض و دنگ', fromAccount: isLend ? it.card : '', toAccount: isLend ? '' : it.card, client: '', amount: it.amount, notes: (isLend ? 'قرض به ' : 'قرض از ') + it.person }, '');
          }
          count++;
        } else if (it.kind === 'settleDebt' && it.debtId) {
          settleDebt(it.debtId, it.card);
          count++;
        } else if (it.kind === 'boxAdjust' && it.goalId && it.amount > 0) {
          const gl = getGoals();
          const g = gl.find(x => x.id === it.goalId);
          if (g) { g.savedAmount = Math.max(0, (Number(g.savedAmount) || 0) + ((it.sign || 1) * it.amount)); saveGoals(gl); }
          count++;
        } else if (it.kind === 'undoLastTx' && it.txId) {
          if (deleteTxSmart(it.txId, 'آخرین تراکنش حذف شد')) count++;
        } else if (it.kind === 'editLastTx' && it.txId && it.orig) {
          const o = it.orig;
          const isExp = o.type === 'هزینه';
          const isInc = o.type === 'درآمد';
          if (updateTxSmart({
            id: o.id,
            date: o.date,
            type: o.type,
            category: o.category,
            fromAccount: isExp ? (it.newAccount || o.fromAccount) : o.fromAccount,
            toAccount: isInc ? (it.newAccount || o.toAccount) : o.toAccount,
            client: o.client || '',
            amount: it.newAmount > 0 ? it.newAmount : o.amount,
            notes: o.notes || ''
          }, 'آخرین تراکنش اصلاح شد')) count++;
        } else if (it.kind === 'reminder' && it.title) {
          const list = getReminders();
          list.push({
            id: genId('rem'), title: it.title, amount: Number(it.amount) || 0,
            dueDate: it.dueDate || d, card: it.card || defCard, done: false
          });
          saveReminders(list);
          count++;
        }
      });
      renderHomeDueBanner();
      renderReminders();
      document.getElementById('aiInputText').value = '';
      aiParsedItems = [];
      document.getElementById('aiPreviewWrap').style.display = 'none';
      renderHome();
      if (!keepOpen) closeSheet('aiVoiceSheet');
      else document.getElementById('aiMicStatus').textContent = 'ثبت شد ✓ دستور بعدی را بگو یا بنویس';
      showToast(toFa(count) + ' مورد با موفقیت ثبت شد');
    }




    // ==================== ۶. مبالغ قفل‌شده (Safe-to-Spend)، اهداف پس‌انداز، یادداشت کارفرما و شروع ماه ====================
    const LOCKED_KEY = 'cutkif_locked_bills_v1';
    const GOALS_KEY = 'cutkif_goals_v1';
    const CNOTES_KEY = 'cutkif_client_notes_v1';
    const VLEARN_KEY = 'cutkif_voice_learn_v1';

    // ==================== همگام‌سازی کامل ابری با تب برنامه‌ریزی و یادآورها ====================
    const CLOUD_MIGRATED_KEY = 'cutkif_cloud_migrated_v23';
    let __cloudExtrasTimer = null;

    function getClientNotesMap() {
      try { const m = JSON.parse(localStorage.getItem(CNOTES_KEY) || '{}'); return (m && typeof m === 'object') ? m : {}; } catch (e) { return {}; }
    }

    function getAppExtrasObj() {
      let invCard = '';
      try { invCard = localStorage.getItem(INV_CARD_KEY) || ''; } catch (e) {}
      return Object.assign({
        salaryCfg: getSalaryConfig(),
        cardOrder: getSavedCardOrder(),
        clientOrderSettled: getSavedClientOrder(),
        safeMode: isSafeModeOn(),
        voiceLearn: getLearnedCatMap(),
        invCard: invCard,
        customCats: getCustomCats(),
        fxRates: getFxRates(),
        brandName: getInvoiceBrandName()
      }, (typeof v55ExtrasObj === 'function' ? v55ExtrasObj() : {}));
    }

    function queueCloudExtrasSync(section, data) {
      if (!config.apiUrl || !config.secretKey) return;
      offlineQueue = offlineQueue.filter(op => !(op.action === 'syncCloudExtras' && op.payload && op.payload.section === section));
      offlineQueue.push({
        id: genId('op'),
        action: 'syncCloudExtras',
        payload: { section: section, data: data },
        createdAt: Date.now()
      });
      saveStorage();
      if (__cloudExtrasTimer) clearTimeout(__cloudExtrasTimer);
      __cloudExtrasTimer = setTimeout(() => {
        __cloudExtrasTimer = null;
        if (navigator.onLine) syncNow(false);
      }, 450);
    }

    function hasPendingCloudSection(section) {
      return offlineQueue.some(op => op.action === 'syncCloudExtras' && op.payload && op.payload.section === section);
    }

    function applyCloudExtrasFromServer(extras) {
      if (!extras || typeof extras !== 'object') return;
      let migrated = false;
      try { migrated = localStorage.getItem(CLOUD_MIGRATED_KEY) === '1'; } catch (e) {}

      // 1. یادآورها و اقساط
      if (!hasPendingCloudSection('reminders') && Array.isArray(extras.reminders)) {
        const localRem = getReminders();
        if (extras.reminders.length > 0 || migrated) {
          try { localStorage.setItem(REM_KEY, JSON.stringify(extras.reminders)); } catch (e) {}
        } else if (localRem.length > 0) {
          queueCloudExtrasSync('reminders', localRem);
        }
      }

      // 2. هزینه‌های قفل‌شده
      if (!hasPendingCloudSection('lockedBills') && Array.isArray(extras.lockedBills)) {
        const localLocked = getLockedBills();
        if (extras.lockedBills.length > 0 || migrated) {
          try { localStorage.setItem(LOCKED_KEY, JSON.stringify(extras.lockedBills)); } catch (e) {}
        } else if (localLocked.length > 0) {
          queueCloudExtrasSync('lockedBills', localLocked);
        }
      }

      // 3. اهداف پس‌انداز
      if (!hasPendingCloudSection('goals') && Array.isArray(extras.goals)) {
        const localGoals = getGoals();
        if (extras.goals.length > 0 || migrated) {
          try { localStorage.setItem(GOALS_KEY, JSON.stringify(extras.goals)); } catch (e) {}
        } else if (localGoals.length > 0) {
          queueCloudExtrasSync('goals', localGoals);
        }
      }

      // 3.6 قرض و دنگ شخصی
      if (!hasPendingCloudSection('debts') && Array.isArray(extras.debts)) {
        const localDebts = getDebts();
        if (extras.debts.length > 0 || migrated) {
          try { localStorage.setItem(DEBTS_KEY, JSON.stringify(extras.debts)); } catch (e) {}
        } else if (localDebts.length > 0) {
          queueCloudExtrasSync('debts', localDebts);
        }
      }

      // 3.5 اشتراک‌های ماهانه
      if (!hasPendingCloudSection('subscriptions') && Array.isArray(extras.subscriptions)) {
        const localSubs = getSubs();
        if (extras.subscriptions.length > 0 || migrated) {
          try { localStorage.setItem(SUBS_KEY, JSON.stringify(extras.subscriptions)); } catch (e) {}
        } else if (localSubs.length > 0) {
          queueCloudExtrasSync('subscriptions', localSubs);
        }
      }

      // 4. یادداشت کارفرماها
      if (!hasPendingCloudSection('clientNotes') && extras.clientNotes && typeof extras.clientNotes === 'object') {
        const srvKeys = Object.keys(extras.clientNotes);
        const locNotes = getClientNotesMap();
        if (srvKeys.length > 0 || migrated) {
          try { localStorage.setItem(CNOTES_KEY, JSON.stringify(extras.clientNotes)); } catch (e) {}
        } else if (Object.keys(locNotes).length > 0) {
          queueCloudExtrasSync('clientNotes', locNotes);
        }
      }

      // 5. تنظیمات تکمیلی اپ (حقوق، چیدمان کارت، حالت قابل خرج، دیکشنری صوتی، کارت فاکتور)
      if (!hasPendingCloudSection('appExtras') && extras.appExtras && typeof extras.appExtras === 'object') {
        const ae = extras.appExtras;
        const hasSrvExtras = Object.keys(ae).length > 0;
        if (hasSrvExtras) {
          try {
            if (ae.salaryCfg && typeof ae.salaryCfg === 'object') localStorage.setItem('cutkif_salary_cfg', JSON.stringify(ae.salaryCfg));
            if (Array.isArray(ae.cardOrder)) localStorage.setItem('cutkif_card_order', JSON.stringify(ae.cardOrder));
            if (Array.isArray(ae.clientOrderSettled)) localStorage.setItem(CLIENT_ORDER_KEY, JSON.stringify(ae.clientOrderSettled));
            if (typeof ae.safeMode === 'boolean') localStorage.setItem('cutkif_safe_mode', ae.safeMode ? '1' : '0');
            if (ae.voiceLearn && typeof ae.voiceLearn === 'object') localStorage.setItem(VLEARN_KEY, JSON.stringify(ae.voiceLearn));
            if (typeof ae.invCard === 'string' && ae.invCard) localStorage.setItem(INV_CARD_KEY, ae.invCard);
            if (ae.customCats && typeof ae.customCats === 'object') localStorage.setItem(CUSTOM_CATS_KEY, JSON.stringify(ae.customCats));
            if (ae.fxRates && typeof ae.fxRates === 'object' && (ae.fxRates.usd || ae.fxRates.eur)) localStorage.setItem(FX_KEY, JSON.stringify(ae.fxRates));
            if (typeof ae.brandName === 'string' && ae.brandName.trim() && ae.brandName.trim().toLowerCase() !== 'cutkif') localStorage.setItem('cutkif_brand_name', ae.brandName.trim());
            if (typeof v55ApplyExtras === 'function') v55ApplyExtras(ae);
          } catch (e) {}
        } else if (!migrated) {
          const curAe = getAppExtrasObj();
          if ((curAe.salaryCfg && curAe.salaryCfg.amount > 0) || curAe.cardOrder.length > 0 || curAe.safeMode || Object.keys(curAe.voiceLearn).length > 0 || curAe.invCard) {
            queueCloudExtrasSync('appExtras', curAe);
          }
        }
      }

      __remBillLinked = false;
      try { localStorage.setItem(CLOUD_MIGRATED_KEY, '1'); } catch (e) {}
    }


    function isSafeModeOn() { try { return localStorage.getItem('cutkif_safe_mode') === '1'; } catch (e) { return false; } }
    function toggleSafeMode() {
      const next = !isSafeModeOn();
      try { localStorage.setItem('cutkif_safe_mode', next ? '1' : '0'); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      const sw = document.getElementById('swSafeMode');
      if (sw) sw.classList.toggle('on', next);
      renderHome();
      showToast(next ? 'حالت موجودی قابل خرج (پس از کسر قفل‌شده‌ها) فعال شد' : 'نمایش موجودی واقعی کل کارت‌ها فعال شد');
    }
    function getLockedBills() { try { const a = JSON.parse(localStorage.getItem(LOCKED_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
    function saveLockedBills(arr) { try { localStorage.setItem(LOCKED_KEY, JSON.stringify(arr)); } catch (e) {} queueCloudExtrasSync('lockedBills', arr); if (typeof renderWalletPlanPane === 'function') renderWalletPlanPane(); }
    // ==================== v51: قسط ماهانه = یک منبع حقیقت (قفل + یادآور + پرداخت) ====================
    // b.paidMonths = { 'YYYY/MM': txId } (پرداخت هر ماه جداگانه؛ پرداخت دیرهنگام به ماه خودش ثبت می‌شود)
    // 'ext:' جلوی txId یعنی تراکنش از جای دیگری (مثلاً پیامک بانک) آمده و با لغو پرداخت حذف نمی‌شود
    function nextMonthKey(ym) {
      const pr = String(ym || '').split('/').map(Number);
      if (!pr[0] || !pr[1]) return ym;
      return pr[1] === 12 ? ((pr[0] + 1) + '/01') : (pr[0] + '/' + pad2(pr[1] + 1));
    }
    function billPaidMonths(b) {
      const m = (b && b.paidMonths && typeof b.paidMonths === 'object') ? Object.assign({}, b.paidMonths) : {};
      if (b && b.paidMonth && !m[b.paidMonth]) m[b.paidMonth] = b.lastPaidTxId || 'legacy';
      return m;
    }
    function isBillPaid(b, ym) { return !!billPaidMonths(b)[ym]; }
    function billDueDateFor(b, ym) {
      const pr = String(ym).split('/').map(Number);
      const day = Math.min(jalaliMonthDays(pr[0], pr[1]), Math.max(1, Number(b.payDay || b.dueDay) || 15));
      return ym + '/' + pad2(day);
    }
    // ماه‌های پرداخت‌نشده‌ای که الان باید پرداخت شوند: ماه قبل (اگر عقب افتاده) + ماه جاری
    function billUnpaidMonths(b) {
      const curM = monthKeyFromDate(todayJalali());
      const prevM = prevMonthKey(curM);
      const start = b.startMonth || curM;
      const out = [];
      if (prevM >= start && !isBillPaid(b, prevM)) out.push(prevM);
      if (curM >= start && !isBillPaid(b, curM)) out.push(curM);
      return out;
    }
    // وضعیت سررسید بعدی: { ym, dueDate, daysLeft (منفی = عقب‌افتاده), paid (این ماه پرداخت شده؟), overdueMonths }
    function billDueInfo(b) {
      const curM = monthKeyFromDate(todayJalali());
      const unpaid = billUnpaidMonths(b);
      if (unpaid.length) {
        const ym = unpaid[0];
        const dueDate = billDueDateFor(b, ym);
        return { ym: ym, dueDate: dueDate, daysLeft: daysUntilJalali(dueDate), paid: false, overdueMonths: unpaid.length };
      }
      const ym = (b.startMonth && b.startMonth > curM) ? b.startMonth : nextMonthKey(curM);
      const dueDate = billDueDateFor(b, ym);
      return { ym: ym, dueDate: dueDate, daysLeft: daysUntilJalali(dueDate), paid: true, overdueMonths: 0 };
    }
    function billDueTag(info) {
      if (info.paid) return 'پرداخت‌شده ✓، بعدی ' + toFa(info.dueDate);
      if (info.daysLeft < 0) return toFa(Math.abs(info.daysLeft)) + ' روز عقب افتاده (' + (JALALI_MONTHS[Number(info.ym.split('/')[1]) - 1] || '') + ')' + (info.overdueMonths > 1 ? '، ' + toFa(info.overdueMonths) + ' قسط' : '');
      if (info.daysLeft === 0) return 'سررسید امروز';
      return toFa(info.daysLeft) + ' روز تا ' + toFa(info.dueDate);
    }
    function billLockedAmount(b) {
      if (b.locked === false || !isCardActiveName(b.card)) return 0;
      return (Number(b.amount) || 0) * billUnpaidMonths(b).length;
    }
    function getActiveLockedBills() {
      return getLockedBills().filter(b => b.locked !== false && billUnpaidMonths(b).length > 0);
    }
    // یادآورهای مستقلی که در واقع همان قسط ماهانه‌اند (مبلغ و کارت یکی، روز یکی یا اسم شبیه) → به قسط وصل می‌شوند تا دوبار شمرده/پرداخت نشوند
    let __remBillLinked = false;
    function linkDuplicateBillReminders() {
      if (__remBillLinked) return;
      const bills = getLockedBills();
      const rems = getReminders();
      if (!bills.length || !rems.length) return;
      __remBillLinked = true;
      const words = t => normFa(t || '').split(/\s+/).filter(w => w.length >= 3 && !/^(قسط|وام|بانک|ماهانه)$/.test(w));
      let changed = false;
      rems.forEach(r => {
        if (r.done || r.linkedBillId || r.linkedWorkId || !(Number(r.amount) > 0)) return;
        const rDay = (parseJalaliParts(r.dueDate) || [])[2];
        const hit = bills.find(b => Number(b.amount) === Number(r.amount) && (!r.card || !b.card || r.card === b.card) &&
          (Number(b.payDay || b.dueDay || 15) === rDay || words(r.title).some(w => words(b.title).includes(w))));
        if (hit) { r.linkedBillId = hit.id; r.locked = false; r.autoMerged = true; changed = true; }
      });
      if (changed) saveReminders(rems);
    }
    function getLockedReminders() {
      return getReminders().filter(r => !r.done && !r.linkedBillId && !!r.locked && (Number(r.amount) || 0) > 0 && r.card);
    }
    // کارت معتبر برای کسر هزینه: اگر کارت داده‌شده بایگانی/حذف شده، اولین کارت فعال
    function resolveActiveCardName(name) {
      const active = (state.accounts || []).filter(a => !a.archived);
      if (name && active.some(a => a.name === name)) return name;
      return (getOrderedCards(active)[0] || {}).name || '';
    }
    function isCardActiveName(cardName) {
      const a = (state.accounts || []).find(x => x.name === cardName);
      return !a || !a.archived;
    }
    function getLockedDebtsForCard(cardName) {
      if (!isCardActiveName(cardName)) return 0;
      return getDebts().filter(d => !d.settled && d.type === 'owed_by_me' && !!d.locked && d.card === cardName && (Number(d.amount) || 0) > 0)
        .reduce((s, d) => s + (Number(d.amount) || 0), 0);
    }
    function getBaseLockedForCard(cardName) {
      if (!isCardActiveName(cardName)) return 0;
      const mSum = getLockedBills().filter(b => b.card === cardName).reduce((s, b) => s + billLockedAmount(b), 0);
      const rSum = getLockedReminders().filter(r => r.card === cardName).reduce((s, r) => s + (Number(r.amount) || 0), 0);
      const dSum = getLockedDebtsForCard(cardName);
      return mSum + rSum + dSum;
    }
    // مبلغی که کاربر برای قفل هدف انتخاب کرده (خالی = کل مبلغ هدف)؛ هرگز بیشتر از خود هدف نیست
    function goalLockWant(g) {
      const t = Math.max(0, Number(g.target) || 0);
      const la = Math.max(0, Number(g.lockAmount) || 0);
      return la > 0 ? Math.min(la, t) : t;
    }
    function getLockedGoalsForCard(cardName) {
      if (!isCardActiveName(cardName)) return 0;
      const acc = (state.accounts || []).find(a => !a.archived && a.name === cardName);
      const avail = Math.max(0, (acc ? (acc.currentBalance || 0) : 0) - getBaseLockedForCard(cardName));
      const want = getGoals().filter(g => g.mode !== 'box' && !!g.locked && g.card === cardName)
        .reduce((s, g) => s + goalLockWant(g), 0);
      return Math.min(avail, want);
    }
    function getLockedForCard(cardName) {
      if (!isCardActiveName(cardName)) return 0;
      return getBaseLockedForCard(cardName) + getLockedGoalsForCard(cardName);
    }
    function getTotalLockedThisMonth() {
      const mSum = getLockedBills().reduce((s, b) => s + billLockedAmount(b), 0);
      const rSum = getLockedReminders().filter(r => isCardActiveName(r.card)).reduce((s, r) => s + (Number(r.amount) || 0), 0);
      const dSum = getDebts().filter(d => !d.settled && d.type === 'owed_by_me' && !!d.locked && isCardActiveName(d.card)).reduce((s, d) => s + (Number(d.amount) || 0), 0);
      const gCards = new Set(getGoals().filter(g => g.mode !== 'box' && !!g.locked && g.card && isCardActiveName(g.card)).map(g => g.card));
      let gSum = 0;
      gCards.forEach(cn => { gSum += getLockedGoalsForCard(cn); });
      return mSum + rSum + dSum + gSum;
    }
    function reconcileLockedBillsWithTransactions() {
      if (!state || !Array.isArray(state.transactions)) return;
      const list = getLockedBills();
      const curM = monthKeyFromDate(todayJalali());
      let changed = false;
      if (!state.transactions.length && !isTxDataReady()) return;
      list.forEach(b => {
        const pm = billPaidMonths(b);
        const before = JSON.stringify(pm);
        Object.keys(pm).forEach(ym => {
          const id = String(pm[ym] || '').replace(/^ext:/, '');
          if (id && id !== 'legacy' && !state.transactions.some(t => t.id === id)) delete pm[ym];
        });
        if (!b.startMonth) { b.startMonth = Object.keys(pm).sort()[0] || curM; changed = true; }
        if (JSON.stringify(pm) !== before || !b.paidMonths) {
          b.paidMonths = pm;
          const last = Object.keys(pm).sort().pop() || '';
          b.paidMonth = last; b.lastPaidTxId = last ? String(pm[last]).replace(/^ext:/, '') : '';
          changed = true;
        }
      });
      if (changed) {
        try { localStorage.setItem(LOCKED_KEY, JSON.stringify(list)); } catch (e) {}
        queueCloudExtrasSync('lockedBills', list);
      }
    }
    function toggleLockedBillLock(id) {
      const list = getLockedBills();
      const b = list.find(x => x.id === id);
      if (!b) return;
      b.locked = (b.locked === false) ? true : false;
      saveLockedBills(list);
      renderLockedBillsList();
      renderHome();
      renderReminders();
      showToast(b.locked ? ('قفل «' + b.title + '» روی کارت روشن شد') : ('قفل «' + b.title + '» خاموش شد (فقط یادآور ماهانه)'));
    }
    function openLockedBillsSheet(isEdit) {
      if (!isEdit) {
        const lid = document.getElementById('lbEditId'); if (lid) lid.value = '';
        const lt = document.getElementById('lbTitle'); if (lt) lt.value = '';
        const la = document.getElementById('lbAmount'); if (la) la.value = '';
        const ld = document.getElementById('lbDay'); if (ld) ld.value = '15';
        const lk = document.getElementById('lbLocked'); if (lk) lk.checked = true;
        const lbtn = document.getElementById('lbSubmitBtn'); if (lbtn) lbtn.textContent = 'ذخیره قسط ماهانه';
      }
      const sel = document.getElementById('lbCard');
      const accs = getOrderedCards(state.accounts.filter(a => !a.archived));
      sel.innerHTML = accs.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + '</option>').join('');
      renderLockedBillsList();
      openSheet('lockedBillsSheet');
    }
    function renderLockedBillsList() {
      const curM = monthKeyFromDate(todayJalali());
      const list = getLockedBills();
      const box = document.getElementById('lockedBillsList');
      if (!box) return;
      if (!list.length) {
        box.innerHTML = '<div class="row-card" style="text-align:center;color:var(--muted);font-size:12px;">هنوز هزینه قفل‌شده‌ای ثبت نکردی (مثلاً قسط وام مهر یا دارو).</div>';
        return;
      }
      box.innerHTML = list.map(b => {
        const info = billDueInfo(b);
        const isPaid = info.paid;
        return '<div class="row-card">' +
          '<div class="row-head"><span class="row-title">' + (b.locked !== false ? '🔒 ' : '') + escapeHtml(b.title) + '</span><strong style="color:' + (isPaid ? 'var(--success)' : 'var(--warn)') + ';">' + (isPaid ? 'پرداخت‌شده این ماه ✓' : (maskAmt(fmt(b.amount)) + ' تومان')) + '</strong></div>' +
          '<div class="row-sub">کارت: ' + escapeHtml(b.card) + '، روز ' + toFa(b.payDay || 1) + ' هر ماه، <span style="color:' + (!isPaid && info.daysLeft < 0 ? 'var(--danger)' : 'var(--muted)') + ';">' + billDueTag(info) + '</span></div>' +
          '<div class="btn-row" style="margin-top:7px;">' +
            (!isPaid ? '<button type="button" class="btn btn-primary btn-sm" onclick="payLockedBill(\'' + escapeHtml(b.id) + '\')">پرداخت شد + کسر از کارت</button>' : '<button type="button" class="mini-btn btn-unpaid-red" onclick="unpayLockedBill(\'' + escapeHtml(b.id) + '\')">پرداخت نشده</button>') +
            '<button type="button" class="mini-btn" onclick="editLockedBill(\'' + escapeHtml(b.id) + '\')">ویرایش</button>' +
            '<button type="button" class="mini-btn del" onclick="deleteLockedBill(\'' + escapeHtml(b.id) + '\')">حذف</button>' +
          '</div>' +
        '</div>';
      }).join('');
    }
    function editLockedBill(id) {
      const b = getLockedBills().find(x => x.id === id);
      if (!b) return;
      openLockedBillsSheet(true);
      document.getElementById('lbEditId').value = b.id;
      document.getElementById('lbTitle').value = b.title || '';
      setMoneyInput('lbAmount', b.amount || 0);
      if (b.card) document.getElementById('lbCard').value = b.card;
      document.getElementById('lbDay').value = String(b.payDay || b.dueDay || 15);
      const lk = document.getElementById('lbLocked'); if (lk) lk.checked = b.locked !== false;
      const lbtn = document.getElementById('lbSubmitBtn'); if (lbtn) lbtn.textContent = 'ذخیره تغییرات';
    }
    function submitLockedBill(e) {
      e.preventDefault();
      const editId = (document.getElementById('lbEditId') || {}).value || '';
      const title = document.getElementById('lbTitle').value.trim();
      const amount = parseNum(document.getElementById('lbAmount').value);
      const card = document.getElementById('lbCard').value;
      const payDayRaw = parseInt(toEn(normFa(document.getElementById('lbDay').value)), 10);
      const locked = document.getElementById('lbLocked') ? !!document.getElementById('lbLocked').checked : true;
      if (!title || amount <= 0) return;
      // v58: قسط حتماً روز سررسید مشخص دارد (یادآورش همان روز است)
      if (!(payDayRaw >= 1 && payDayRaw <= 31)) return showToast('روز سررسید قسط را وارد کن (۱ تا ۳۰)');
      const payDay = Math.min(30, payDayRaw);
      const list = getLockedBills();
      if (editId) {
        const idx = list.findIndex(x => x.id === editId);
        if (idx >= 0) {
          list[idx] = Object.assign({}, list[idx], { title, amount, card, payDay, locked });
        } else {
          list.push({ id: editId, title, amount, card, payDay, locked, paidMonth: '', startMonth: monthKeyFromDate(todayJalali()) });
        }
      } else {
        list.push({ id: genId('lb'), title, amount, card, payDay, locked, paidMonth: '', startMonth: monthKeyFromDate(todayJalali()) });
      }
      saveLockedBills(list);
      document.getElementById('lbEditId').value = '';
      document.getElementById('lbTitle').value = '';
      document.getElementById('lbAmount').value = '';
      const lk = document.getElementById('lbLocked'); if (lk) lk.checked = true;
      const lbtn = document.getElementById('lbSubmitBtn'); if (lbtn) lbtn.textContent = 'ذخیره قسط ماهانه';
      renderLockedBillsList();
      renderHome();
      renderReminders();
      showToast(editId ? 'قسط ماهانه ویرایش شد' : (locked ? ('قسط ثبت و روی کارت ' + card + ' قفل شد') : 'قسط ماهانه (بدون قفل موجودی) ثبت شد'));
    }
    // پرداخت قسط — تنها مسیر پرداخت (از لیست، یادآور، صدا، تقویم و پیامک)
    // opts.txId: تراکنش موجود (مثلاً از پیامک) به‌جای ساخت تراکنش جدید؛ opts.ym: ماه مشخص
    function payLockedBill(id, opts) {
      opts = opts || {};
      const curM = monthKeyFromDate(todayJalali());
      const list = getLockedBills();
      const b = list.find(x => x.id === id);
      if (!b) return false;
      const unpaid = billUnpaidMonths(b);
      const ym = opts.ym || unpaid[0] || '';
      if (!ym || isBillPaid(b, ym)) { showToast('قسط «' + b.title + '» این ماه قبلاً پرداخت شده'); return false; }
      let txRef = '';
      if (opts.txId) {
        txRef = 'ext:' + opts.txId;
      } else {
        const payCard = resolveActiveCardName(b.card);
        if (!payCard) { showToast('هیچ کارت فعالی برای پرداخت قسط نیست'); return false; }
        const txId = genId('tx');
        const mName = JALALI_MONTHS[Number(ym.split('/')[1]) - 1] || '';
        enqueueOp('addTransaction', {
          id: txId, date: todayJalali(), type: 'هزینه', category: 'قسط و قبض',
          amount: b.amount, fromAccount: payCard, toAccount: '', client: '', notes: b.title + (ym !== curM ? (' (قسط ' + mName + ')') : '')
        }, ym !== curM ? ('قسط ' + mName + ' «' + b.title + '» پرداخت شد') : 'پرداخت قسط ثبت و قفل این ماه آزاد شد');
        txRef = txId;
      }
      const pm = billPaidMonths(b);
      pm[ym] = txRef;
      b.paidMonths = pm;
      b.paidMonth = Object.keys(pm).sort().pop();
      b.lastPaidTxId = String(pm[b.paidMonth]).replace(/^ext:/, '');
      if (!b.startMonth) b.startMonth = ym;
      saveLockedBills(list);
      // یادآورهای متصل به این قسط (تا همین ماه) هم انجام‌شده می‌شوند
      const rems = getReminders();
      let remChanged = false;
      rems.forEach(r => {
        if (!r.done && r.linkedBillId === b.id && monthKeyFromDate(r.dueDate) <= ym) { r.done = true; remChanged = true; }
      });
      if (remChanged) saveReminders(rems);
      if (opts.txId) showToast('قسط «' + b.title + '» با همین تراکنش پرداخت‌شده علامت خورد');
      renderLockedBillsList();
      renderHome();
      renderReminders();
      renderHomeDueBanner();
      return true;
    }
    function unpayLockedBill(id) {
      const list = getLockedBills();
      const b = list.find(x => x.id === id);
      if (!b) return;
      const pm = billPaidMonths(b);
      const ym = Object.keys(pm).sort().pop();
      if (!ym) return;
      const ref = String(pm[ym] || '');
      delete pm[ym];
      b.paidMonths = pm;
      b.paidMonth = Object.keys(pm).sort().pop() || '';
      b.lastPaidTxId = b.paidMonth ? String(pm[b.paidMonth]).replace(/^ext:/, '') : '';
      saveLockedBills(list);
      const rems = getReminders();
      let rc = false;
      // متقارن با payLockedBill: یادآورهای تا این ماه که ماهشان دیگر پرداخت‌شده نیست برمی‌گردند
      rems.forEach(r => {
        const rym = monthKeyFromDate(r.dueDate);
        if (r.done && r.linkedBillId === b.id && rym && rym <= ym && !pm[rym]) { r.done = false; rc = true; }
      });
      if (rc) saveReminders(rems);
      if (!ref.startsWith('ext:') && ref !== 'legacy' && state.transactions.some(t => t.id === ref)) {
        enqueueOp('deleteTransaction', { id: ref }, 'پرداخت قسط لغو و مبلغ به کارت برگشت');
      } else {
        showToast(ref.startsWith('ext:') ? 'قسط پرداخت‌نشده شد (تراکنش بانکی خودش باقی ماند)' : 'وضعیت پرداخت قسط لغو شد');
      }
      renderLockedBillsList();
      renderHome();
      renderReminders();
      renderHomeDueBanner();
    }
    function deleteLockedBill(id) {
      saveLockedBills(getLockedBills().filter(x => x.id !== id));
      const rems = getReminders();
      if (rems.some(r => r.linkedBillId === id)) saveReminders(rems.map(r => r.linkedBillId === id ? Object.assign({}, r, { linkedBillId: '', autoMerged: false }) : r));
      renderLockedBillsList();
      renderHome();
      renderReminders();
      renderHomeDueBanner();
      showToast('قسط ماهانه حذف شد');
    }

    function getGoals() { try { const a = JSON.parse(localStorage.getItem(GOALS_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
    function saveGoals(arr) { try { localStorage.setItem(GOALS_KEY, JSON.stringify(arr)); } catch (e) {} queueCloudExtrasSync('goals', arr); if (typeof renderWalletPlanPane === 'function') renderWalletPlanPane(); }
    function openGoalsSheet(isEdit) {
      if (!isEdit) {
        const gid = document.getElementById('goalEditId'); if (gid) gid.value = '';
        const gt = document.getElementById('goalTitle'); if (gt) gt.value = '';
        const gtg = document.getElementById('goalTarget'); if (gtg) gtg.value = '';
        const gb = document.getElementById('goalSubmitBtn'); if (gb) gb.textContent = '+ افزودن هدف جدید';
        setGoalMode('card');
        const bs = document.getElementById('goalBoxSaved'); if (bs) bs.value = '0';
        const glk = document.getElementById('goalLocked'); if (glk) glk.checked = false;
        const gla = document.getElementById('goalLockAmt'); if (gla) gla.value = '';
        updateGoalLockAmtWrap();
      }
      const sel = document.getElementById('goalCard');
      const accs = getOrderedCards(state.accounts.filter(a => !a.archived));
      sel.innerHTML = accs.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + '</option>').join('');
      const saveAcc = accs.find(a => a.name.includes('پس'));
      if (saveAcc) sel.value = saveAcc.name;
      renderGoalsList();
      openSheet('goalsSheet');
    }
    function renderGoalsList() {
      const goals = getGoals();
      const box = document.getElementById('goalsList');
      if (!box) return;
      if (!goals.length) {
        box.innerHTML = '<div class="row-card" style="text-align:center;color:var(--muted);font-size:12px;">هنوز هدفی تعریف نکردی (مثلاً خرید لپ‌تاپ ۵۰ میلیون وصل به کارت پس‌انداز).</div>';
        return;
      }
      const remByCard = {};
      state.accounts.forEach(a => { remByCard[a.name] = Math.max(0, (a.currentBalance || 0) - getBaseLockedForCard(a.name)); });
      box.innerHTML = goals.map(g => {
        const isBox = g.mode === 'box';
        let allocated = 0;
        if (isBox) {
          allocated = Math.min(g.target, Math.max(0, Number(g.savedAmount) || 0));
        } else {
          const avail = remByCard[g.card] || 0;
          allocated = Math.min(g.target, avail);
          remByCard[g.card] = Math.max(0, avail - allocated);
        }
        const pct = g.target > 0 ? Math.min(100, Math.round((allocated / g.target) * 100)) : 0;
        const left = Math.max(0, g.target - allocated);
        return '<div class="goal-card">' +
          '<div class="row-head"><span class="row-title" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' + escapeHtml(g.title) + (!isBox && g.locked ? '<span class="sub-partial-pill">قفل: ' + maskAmt(fmtCompact(goalLockWant(g))) + ' ت</span>' : '') + '</span><strong style="color:var(--primary);">' + toFa(pct) + '٪</strong></div>' +
          '<div class="goal-bar-track"><div class="goal-bar-fill" style="width:' + pct + '%;"></div></div>' +
          '<div class="row-head" style="font-size:11.5px;color:var(--muted);">' +
            '<span>جمع‌شده: ' + maskAmt(fmt(allocated)) + ' از ' + maskAmt(fmt(g.target)) + '</span>' +
            '<span>' + (isBox ? 'باکس بلوبانک' : ('کارت: ' + escapeHtml(g.card))) + '</span>' +
          '</div>' +
          '<div class="row-head" style="margin-top:6px;">' +
            '<span class="row-sub">' + (left === 0 ? 'هدف تکمیل شد! 🎉' : ('مانده تا هدف: ' + maskAmt(fmt(left)) + ' تومان')) + '</span>' +
            '<div style="display:flex;gap:4px;">' +
              (isBox ? '<button type="button" class="mini-btn" style="color:var(--success);" onclick="adjustGoalBox(\'' + escapeHtml(g.id) + '\', 1)">+ واریز</button><button type="button" class="mini-btn" onclick="adjustGoalBox(\'' + escapeHtml(g.id) + '\', -1)">− برداشت</button>' : '<button type="button" class="mini-btn" onclick="toggleGoalLock(\'' + escapeHtml(g.id) + '\')">' + (g.locked ? 'باز کردن قفل' : 'قفل') + '</button>') +
              '<button type="button" class="mini-btn del" onclick="deleteGoal(\'' + escapeHtml(g.id) + '\')">حذف</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join('');
    }
    function editGoal(id) {
      const g = getGoals().find(x => x.id === id);
      if (!g) return;
      openGoalsSheet(true);
      document.getElementById('goalEditId').value = g.id;
      document.getElementById('goalTitle').value = g.title || '';
      setMoneyInput('goalTarget', g.target || 0);
      setGoalMode(g.mode || 'card');
      if (g.card) document.getElementById('goalCard').value = g.card;
      setMoneyInput('goalBoxSaved', g.savedAmount || 0);
      const glk = document.getElementById('goalLocked'); if (glk) glk.checked = (g.mode !== 'box') && !!g.locked;
      const gla = document.getElementById('goalLockAmt'); if (gla) { if (Number(g.lockAmount) > 0) setMoneyInput('goalLockAmt', g.lockAmount); else gla.value = ''; }
      updateGoalLockAmtWrap();
      const gb = document.getElementById('goalSubmitBtn'); if (gb) gb.textContent = 'ذخیره تغییرات هدف';
    }
    function submitGoal(e) {
      e.preventDefault();
      const editId = (document.getElementById('goalEditId') || {}).value || '';
      const title = document.getElementById('goalTitle').value.trim();
      const target = parseNum(document.getElementById('goalTarget').value);
      const mode = (document.getElementById('goalMode') || {}).value || 'card';
      const card = mode === 'box' ? 'باکس بلوبانک' : document.getElementById('goalCard').value;
      const savedAmount = mode === 'box' ? parseNum((document.getElementById('goalBoxSaved') || {}).value || '0') : 0;
      const locked = mode !== 'box' && !!(document.getElementById('goalLocked') && document.getElementById('goalLocked').checked);
      const lockAmount = locked ? Math.min(target, parseNum((document.getElementById('goalLockAmt') || {}).value || '0')) : 0;
      if (!title || target <= 0) return;
      const list = getGoals();
      const obj = { id: editId || genId('gl'), title, target, card, mode, savedAmount, locked, lockAmount };
      if (editId) {
        const idx = list.findIndex(x => x.id === editId);
        if (idx >= 0) list[idx] = obj;
        else list.push(obj);
      } else {
        list.push(obj);
      }
      saveGoals(list);
      document.getElementById('goalEditId').value = '';
      document.getElementById('goalTitle').value = '';
      document.getElementById('goalTarget').value = '';
      const glk = document.getElementById('goalLocked'); if (glk) glk.checked = false;
      const gla = document.getElementById('goalLockAmt'); if (gla) gla.value = '';
      updateGoalLockAmtWrap();
      const gb = document.getElementById('goalSubmitBtn'); if (gb) gb.textContent = '+ افزودن هدف جدید';
      renderGoalsList();
      renderHome();
      showToast(editId ? 'هدف پس‌انداز ویرایش شد' : 'هدف پس‌انداز اضافه شد');
    }
    function deleteGoal(id) {
      saveGoals(getGoals().filter(x => x.id !== id));
      renderGoalsList();
      renderHome();
      showToast('هدف حذف شد');
    }

    function getClientNote(clientName) {
      try { const m = JSON.parse(localStorage.getItem(CNOTES_KEY) || '{}'); return m[clientName] || ''; } catch (e) { return ''; }
    }
    function saveCurrentClientNote() {
      const c = state.clients.find(x => x.id === activeClientId);
      if (!c) return;
      try {
        const m = JSON.parse(localStorage.getItem(CNOTES_KEY) || '{}');
        m[c.name] = document.getElementById('cdQuickNote').value;
        localStorage.setItem(CNOTES_KEY, JSON.stringify(m));
        queueCloudExtrasSync('clientNotes', m);
      } catch (e) {}
    }

    function renderNewMonthBanner() {
      const el = document.getElementById('homeNewMonthBanner');
      if (!el) return;
      const curM = monthKeyFromDate(todayJalali());
      if (localStorage.getItem('cutkif_new_month_seen') === curM) { el.innerHTML = ''; return; }
      const sc = getSalaryConfig();
      const hasSalary = sc && sc.amount > 0;
      const hasFixed = (state.fixedBills || []).length > 0;
      if (!hasSalary && !hasFixed) { el.innerHTML = ''; return; }
      el.innerHTML =
        '<div class="new-month-banner">' +
          '<div style="font-size:12.5px;font-weight:800;color:var(--primary);margin-bottom:4px;">شروع ' + escapeHtml(formatMonthLabel(curM)) + '</div>' +
          '<div class="row-sub" style="margin-bottom:8px;">می‌خواهی حقوق ماهانه' + (hasFixed ? ' و هزینه‌های ثابت این ماه' : '') + ' با یک کلیک ثبت شوند؟</div>' +
          '<div class="btn-row">' +
            '<button type="button" class="btn btn-primary btn-sm" onclick="applyNewMonthOneClick()">ثبت یک‌کلیکی ماه جدید</button>' +
            '<button type="button" class="btn btn-soft btn-sm" onclick="dismissNewMonthBanner()">بعداً</button>' +
          '</div>' +
        '</div>';
    }
    function dismissNewMonthBanner() {
      try { localStorage.setItem('cutkif_new_month_seen', monthKeyFromDate(todayJalali())); } catch (e) {}
      renderNewMonthBanner();
    }
    function applyNewMonthOneClick() {
      const d = todayJalali();
      const sc = getSalaryConfig();
      if (sc && sc.amount > 0) {
        const salTo = resolveActiveCardName(sc.account);
        if (salTo) {
          enqueueOp('addTransaction', {
            id: genId('tx'), date: d, type: 'درآمد', category: 'حقوق ماهانه',
            amount: sc.amount, fromAccount: '', toAccount: salTo, notes: 'حقوق ماهانه'
          }, '');
        }
      }
      if ((state.fixedBills || []).length > 0) applyAllFixedBills();
      dismissNewMonthBanner();
      showToast('حقوق و تنظیمات ماه جدید ثبت شد');
    }

    function levenshtein(a, b) {
      const m = a.length, n = b.length;
      if (!m) return n; if (!n) return m;
      const dp = Array.from({ length: m + 1 }, (_, i) => [i]);
      for (let j = 1; j <= n; j++) dp[0][j] = j;
      for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
          dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
        }
      }
      return dp[m][n];
    }
    function fuzzyFindName(txt, candidates) {
      const words = normFa(txt).split(/\s+/).filter(w => w.length >= 2);
      for (const c of candidates) {
        if (txt.includes(c)) return c;
        const first = c.split(' ')[0];
        if (first.length >= 3 && txt.includes(first)) return c;
      }
      for (const c of candidates) {
        const first = c.split(' ')[0];
        if (first.length < 3) continue;
        const maxDist = first.length <= 4 ? 1 : 2;
        for (const w of words) {
          if (Math.abs(w.length - first.length) <= maxDist && levenshtein(w, first) <= maxDist) return c;
        }
      }
      return '';
    }
    function getLearnedCatMap() { try { return JSON.parse(localStorage.getItem(VLEARN_KEY) || '{}') || {}; } catch (e) { return {}; } }
    function learnVoiceCategory(noteText, category) {
      const key = (window.JibEngine ? JibEngine.learnKey(normFa(noteText || '')) : normFa(noteText || '').trim().split(/\s+/)[0]);
      if (!key || key.length < 2 || !category) return;
      try {
        const m = getLearnedCatMap();
        m[key] = category;
        localStorage.setItem(VLEARN_KEY, JSON.stringify(m));
        queueCloudExtrasSync('appExtras', getAppExtrasObj());
      } catch (e) {}
    }

    // ==================== v50: ورود تراکنش از پیامک بانک (چسباندن / اشتراک‌گذاری) ====================
    const SMS_SEEN_KEY = 'jib_sms_seen_v1';      // اثرانگشت پیامک‌های ثبت‌شده (ضد تکرار)
    const SMS_MAP_KEY = 'jib_sms_acc_map_v1';    // یادگیری: بانک + ۴ رقم آخر → نام کارت در Jib
    const SMS_DRAFT_KEY = 'jib_sms_draft_v1';    // متن چسبانده‌شده تا بسته‌شدن اپ گم نشود
    let smsItems = [];

    function smsGetJson(key, fallback) { try { const v = JSON.parse(localStorage.getItem(key) || 'null'); return v == null ? fallback : v; } catch (e) { return fallback; } }
    function smsSetJson(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
    function getSmsSeen() { const a = smsGetJson(SMS_SEEN_KEY, []); return Array.isArray(a) ? a : []; }
    function getSmsAccMap() { const m = smsGetJson(SMS_MAP_KEY, {}); return (m && typeof m === 'object') ? m : {}; }
    // سرنخ پیامک‌های رمز (مبلغ، کارت مقصد، پذیرنده) تا ۴۸ ساعت نگه داشته می‌شود؛ خود رمز هرگز ذخیره نمی‌شود
    const SMS_HINT_KEY = 'jib_sms_hints_v1';
    function getSmsHints() {
      const a = smsGetJson(SMS_HINT_KEY, []);
      const now = Date.now();
      return (Array.isArray(a) ? a : []).filter(h => h && h.amount > 0 && now - (h.ts || 0) < 48 * 3600 * 1000);
    }
    function addSmsHints(list) {
      if (!list.length) return;
      const all = getSmsHints();
      list.forEach(h => { if (!all.some(x => x.fp === h.fp)) all.push(h); });
      smsSetJson(SMS_HINT_KEY, all.slice(-40));
    }
    // کارمزد مجاز بین مبلغ رمز/واریز و برداشت واقعی: حداکثر ۱٪ و حداکثر ۵۰ هزار تومان
    function smsFeeOk(outAmt, baseAmt) { const d = outAmt - baseAmt; return d >= 0 && d <= Math.min(50000, Math.round(baseAmt * 0.01)); }
    function smsAccountByCardTail(tail) {
      if (!tail) return '';
      const hits = state.accounts.filter(a => !a.archived && toEn(a.cardNumber || '').replace(/\D/g, '').slice(-4) === tail);
      return hits.length === 1 ? hits[0].name : '';
    }

    function openSmsImport(text) {
      const inp = document.getElementById('smsInput');
      if (text) inp.value = text;
      else if (!inp.value) { try { inp.value = localStorage.getItem(SMS_DRAFT_KEY) || ''; } catch (e) {} }
      openSheet('smsImportSheet');
      if (inp.value.trim()) runSmsParse();
      else { smsItems = []; renderSmsResults(); setTimeout(() => inp.focus(), 80); }
    }
    function saveSmsDraft() { try { localStorage.setItem(SMS_DRAFT_KEY, document.getElementById('smsInput').value); } catch (e) {} }
    function clearSmsImport() {
      document.getElementById('smsInput').value = '';
      saveSmsDraft();
      smsItems = [];
      renderSmsResults();
    }
    async function pasteSmsFromClipboard() {
      try {
        const txt = await navigator.clipboard.readText();
        if (!txt || !txt.trim()) return showToast('کلیپ‌بورد خالی است');
        const inp = document.getElementById('smsInput');
        inp.value = inp.value.trim() ? (inp.value.trim() + '\n\n' + txt.trim()) : txt.trim();
        saveSmsDraft();
        runSmsParse();
      } catch (e) {
        showToast('مرورگر اجازه خواندن کلیپ‌بورد را نداد؛ داخل کادر نگه دار و «چسباندن» را بزن');
      }
    }

    // تاریخ بدون سال («?/09/12») → سال جاری؛ اگر ماهش بعد از ماه جاری است یعنی سال قبل
    function smsResolveDate(d) {
      const today = todayJalali();
      if (!d) return today;
      if (d.startsWith('?/')) {
        const tp = today.split('/').map(Number);
        const mo = Number(d.slice(2, 4));
        const y = mo > tp[1] ? tp[0] - 1 : tp[0];
        return y + d.slice(1);
      }
      return normalizeDateStr(d) || today;
    }

    function smsMatchAccount(r) {
      const accs = state.accounts.filter(a => !a.archived);
      const tail = r.cardTail || r.accountTail || '';
      const map = getSmsAccMap();
      let learned = map[r.bankKey + '|' + tail] || (tail ? '' : map[r.bankKey + '|']);
      if (!learned && tail) {
        // پیامک بدون نام بانک (مثل مهر) یا برعکس: فقط با ۴ رقم آخر، اگر یکتا باشد
        const hits = [...new Set(Object.keys(map).filter(k => k.split('|')[1] === tail).map(k => map[k]))];
        if (hits.length === 1) learned = hits[0];
      }
      if (learned && accs.some(a => a.name === learned)) return { name: learned, how: 'یادگرفته' };
      if (r.cardTail) {
        const byCard = accs.filter(a => toEn(a.cardNumber || '').replace(/\D/g, '').slice(-4) === r.cardTail);
        if (byCard.length === 1) return { name: byCard[0].name, how: '۴ رقم آخر کارت' };
      }
      if (r.bankKey) {
        const byBank = accs.filter(a => a.type !== 'باکس بلو' && detectIranBankKey(a.name, a.cardNumber) === r.bankKey);
        if (byBank.length === 1) return { name: byBank[0].name, how: 'نام بانک' };
        if (byBank.length > 1) return { name: byBank[0].name, how: 'چند کارت از این بانک داری؛ بررسی کن', unsure: true };
      }
      return { name: '', how: 'کارت را انتخاب کن', unsure: true };
    }

    function runSmsParse() {
      const raw = document.getElementById('smsInput').value;
      saveSmsDraft();
      if (!raw.trim()) { smsItems = []; renderSmsResults(); return showToast('اول پیامک را بچسبان'); }
      if (typeof JibSms === 'undefined') return showToast('ماژول پیامک بارگذاری نشد؛ صفحه را یک‌بار تازه کن');
      const seen = new Set(getSmsSeen());
      smsItems = JibSms.parseMany(raw).map(r => {
        const acc = r.ok ? smsMatchAccount(r) : { name: '', how: '' };
        const date = smsResolveDate(r.date);
        const isDupSms = seen.has(r.fingerprint);
        const similar = r.ok ? state.transactions.find(t =>
          t.amount === r.amount && t.date === date &&
          (r.type === 'هزینه' ? t.fromAccount === acc.name : t.toAccount === acc.name)) : null;
        // واریزی برابر با بدهی یک کارفرما → پیشنهاد اتصال به همان کارفرما
        let client = '';
        if (r.type === 'درآمد') {
          const exact = state.clients.filter(c => c.balance > 0 && c.balance === r.amount);
          if (exact.length === 1) client = exact[0].name;
        }
        const category = smsGuessCategory(r, client);
        return {
          r: r, include: r.ok && !isDupSms, type: r.type, amount: r.amount, account: acc.name, accHow: acc.how, accUnsure: !!acc.unsure,
          date: date, category: category, client: client, note: r.description || '', dupSms: isDupSms, similar: !!similar,
          pairWith: -1, asTransfer: false, trTo: '', fee: 0, hintText: '', billId: '', asBill: false
        };
      });
      addSmsHints(smsItems.filter(it => it.r.otpHint).map(it => Object.assign({ fp: it.r.fingerprint, ts: Date.now() }, it.r.otpHint)));
      smsPairTransfers();
      smsApplyHints();
      smsMatchBills();
      renderSmsResults();
    }

    // دسته پیشنهادی بر اساس نوع جزئی تراکنش (وام، حقوق، سود…) و متن
    function smsGuessCategory(r, client) {
      if (r.type === 'هزینه') {
        if (r.kind === 'loan' || r.kind === 'fee') return 'قسط و قبض';
        return inferExpenseCategoryFromText(r.description) || 'سایر';
      }
      if (client) return 'درآمد پروژه';
      if (r.kind === 'salary') return 'حقوق ماهانه';
      if (r.kind === 'profit') return 'سود بانکی';
      return 'درآمد متفرقه';
    }

    // یک برداشت و یک واریز هم‌مبلغ در یک روز روی دو کارت خودت → احتمالاً جابه‌جایی بین حساب‌های خودت است، نه خرج و درآمد
    function smsPairTransfers() {
      smsItems.forEach((a, i) => {
        if (!a.r.ok || a.type !== 'هزینه' || a.pairWith >= 0) return;
        const j = smsItems.findIndex((b, k) => k !== i && b.r.ok && b.type === 'درآمد' && b.pairWith < 0 && !b.client &&
          smsFeeOk(a.amount, b.amount) && b.date === a.date && (!a.account || !b.account || a.account !== b.account));
        if (j < 0) return;
        a.pairWith = j; smsItems[j].pairWith = i;
        a.asTransfer = smsItems[j].asTransfer = true;
        a.fee = a.amount - smsItems[j].amount;
      });
    }

    // برداشتی که قبلش پیامک رمز آمده: «انتقال به کارت خودت» → انتقال، «خرید از فلان‌جا» → توضیح و دسته
    function smsApplyHints() {
      const hints = getSmsHints();
      smsItems.forEach(it => {
        if (!it.r.ok || it.type !== 'هزینه' || it.pairWith >= 0) return;
        const cands = hints.filter(h => smsFeeOk(it.amount, h.amount)).sort((x, y) => (it.amount - x.amount) - (it.amount - y.amount));
        const h = cands[0];
        if (!h) return;
        if (h.kind === 'transfer') {
          const own = smsAccountByCardTail(h.toCardTail);
          if (own && own !== it.account) {
            it.asTransfer = true; it.trTo = own; it.fee = it.amount - h.amount;
            it.hintText = 'طبق پیامک رمز: انتقال به کارت ' + toFa(h.toCardTail) + ' (' + own + ')';
          } else if (h.toCardTail) {
            it.hintText = 'طبق پیامک رمز: انتقال به کارت ' + toFa(h.toCardTail);
            if (!it.note) it.note = 'انتقال به کارت ' + h.toCardTail;
            if (it.amount - h.amount > 0) it.fee = it.amount - h.amount;
          }
        } else if (h.kind === 'purchase' && h.merchant) {
          it.hintText = 'طبق پیامک رمز: خرید از ' + h.merchant;
          if (!it.note) it.note = h.merchant;
          if (it.category === 'سایر') it.category = inferExpenseCategoryFromText(h.merchant) || 'سایر';
          if (it.amount - h.amount > 0) it.fee = it.amount - h.amount;
        }
      });
    }

    // برداشتی که با قسط پرداخت‌نشده جور است (مبلغ برابر یا با کارمزد کم، روی همان کارت) → همان تراکنش، قسط را پرداخت‌شده می‌کند
    function smsMatchBills() {
      const used = new Set();
      smsItems.forEach(it => {
        if (!it.r.ok || it.type !== 'هزینه' || it.asTransfer) return;
        const b = getLockedBills().find(x => !used.has(x.id) && billUnpaidMonths(x).length && smsFeeOk(it.amount, Number(x.amount) || 0) && (!it.account || !x.card || x.card === it.account));
        if (!b) return;
        used.add(b.id);
        it.billId = b.id; it.asBill = true;
        it.category = 'قسط و قبض';
        if (!it.note || it.r.kind !== 'loan') it.note = b.title;
        if (!it.account && b.card) { it.account = b.card; it.accHow = 'کارت قسط'; it.accUnsure = false; }
      });
    }
    function smsToggleBill(i, on) { const it = smsItems[i]; if (it) { it.asBill = !!on; renderSmsResults(); } }

    function smsToggleTransfer(i, on) {
      const a = smsItems[i];
      if (!a) return;
      if (a.pairWith < 0) { if (a.trTo) a.asTransfer = !!on; renderSmsResults(); return; }
      a.asTransfer = smsItems[a.pairWith].asTransfer = !!on;
      renderSmsResults();
    }

    function smsSetField(idx, field, val) {
      const it = smsItems[idx];
      if (!it) return;
      if (field === 'amount') {
        it.amount = parseNum(val);
        // کارمزد جفت انتقال = برداشت − واریز (هرگز منفی)
        if (it.asTransfer && it.pairWith >= 0 && smsItems[it.pairWith]) {
          const o = smsItems[it.pairWith];
          const outIt = it.type === 'هزینه' ? it : o, inIt = it.type === 'هزینه' ? o : it;
          outIt.fee = Math.max(0, (outIt.amount || 0) - (inIt.amount || 0));
          inIt.fee = 0;
        }
      }
      else if (field === 'include') it.include = !!val;
      else if (field === 'type') {
        it.type = val;
        it.client = '';
        it.category = smsGuessCategory(Object.assign({}, it.r, { type: val, description: it.note }), '');
        if (it.pairWith >= 0) { const o = smsItems[it.pairWith]; if (o) { o.pairWith = -1; o.asTransfer = false; } it.pairWith = -1; it.asTransfer = false; }
        renderSmsResults();
        return;
      } else if (field === 'client') {
        it.client = val;
        if (val) it.category = 'درآمد پروژه';
        renderSmsResults();
        return;
      } else if (field === 'account') { it.account = val; it.accUnsure = false; it.accHow = 'انتخاب دستی'; renderSmsResults(); return; }
      else it[field] = val;
      updateSmsCommitBtn();
    }

    function updateSmsCommitBtn() {
      const n = smsItems.filter(it => it.include && it.r.ok).length;
      const btn = document.getElementById('smsCommitBtn');
      btn.style.display = smsItems.some(it => it.r.ok) ? 'block' : 'none';
      btn.textContent = n ? ('ثبت ' + toFa(n) + ' تراکنش انتخاب‌شده') : 'موردی انتخاب نشده';
      btn.disabled = !n;
    }

    function renderSmsResults() {
      const box = document.getElementById('smsResults');
      const sum = document.getElementById('smsSummary');
      if (!smsItems.length) { box.innerHTML = ''; sum.style.display = 'none'; updateSmsCommitBtn(); return; }
      const okN = smsItems.filter(it => it.r.ok).length;
      const otpN = smsItems.filter(it => it.r.ignored === 'otp').length;
      sum.style.display = 'block';
      sum.textContent = toFa(smsItems.length) + ' پیامک، ' + toFa(okN) + ' تراکنش شناسایی شد' + (otpN ? '، ' + toFa(otpN) + ' پیامک رمز نادیده گرفته شد' : '');

      const accs = state.accounts.filter(a => !a.archived);
      box.innerHTML = smsItems.map((it, i) => {
        const r = it.r;
        if (!r.ok) {
          if (r.ignored === 'balance-only') {
            const m = smsMatchAccount(r);
            const acc = m.name ? state.accounts.find(a => a.name === m.name) : null;
            const diff = acc ? r.balance - acc.currentBalance : 0;
            return '<div class="row-card sms-card sms-bad">' +
              '<div class="row-sub" style="font-weight:700;">' + escapeHtml((r.bankName || 'بانک') + '، فقط اعلام مانده') + '</div>' +
              '<div class="row-sub" style="margin-top:4px;color:' + (!acc ? 'var(--muted)' : (diff === 0 ? 'var(--success)' : 'var(--warn)')) + ';">' +
                'مانده طبق پیامک: ' + maskAmt(fmtSigned(r.balance)) +
                (acc ? '، ' + escapeHtml(acc.name) + ' در Jib: ' + maskAmt(fmtSigned(acc.currentBalance)) + (diff === 0 ? ' ✓' : ' (اختلاف ' + maskAmt(fmtSigned(diff)) + ')') : '، کارت این بانک پیدا نشد') +
              '</div>' +
              '<details class="sms-details"><summary>متن پیامک</summary><div class="sms-raw">' + escapeHtml(r.raw) + '</div></details>' +
            '</div>';
          }
          const why = r.ignored === 'otp' ? ((r.reasons[0] || 'پیامک رمز/کد تایید') + ' — نادیده گرفته شد') : (r.reasons.join('، ') || 'قابل تشخیص نبود');
          return '<div class="row-card sms-card sms-bad">' +
            '<div class="row-sub" style="font-weight:700;color:' + (r.ignored === 'otp' ? 'var(--muted)' : 'var(--warn)') + ';">' + escapeHtml(why) + '</div>' +
            '<div class="sms-raw">' + escapeHtml(r.raw) + '</div>' +
          '</div>';
        }
        const isExp = it.type === 'هزینه';
        const accOpts = '<option value="">— انتخاب کارت —</option>' + accs.map(a => '<option value="' + escapeHtml(a.name) + '"' + (a.name === it.account ? ' selected' : '') + '>' + escapeHtml(a.name) + '</option>').join('');
        const cats = isExp ? getExpenseCats() : getIncomeCats();
        const catOpts = cats.map(c => '<option value="' + escapeHtml(c) + '"' + (c === it.category ? ' selected' : '') + '>' + escapeHtml(c) + '</option>').join('');
        const clientOpts = '<option value="">درآمد عادی (بدون کارفرما)</option>' + state.clients.map(c =>
          '<option value="' + escapeHtml(c.name) + '"' + (c.name === it.client ? ' selected' : '') + '>' + escapeHtml(c.name) + (c.balance > 0 ? ' — بدهی ' + fmt(c.balance) : '') + '</option>').join('');

        const pair = it.pairWith >= 0 ? smsItems[it.pairWith] : null;
        const isTrHalf = !!(pair && it.asTransfer);
        let trHtml = '';
        if (!pair && it.trTo) {
          trHtml = '<label class="sms-inc" style="margin-top:6px;font-size:12px;color:var(--primary);">' +
            '<input type="checkbox" ' + (it.asTransfer ? 'checked' : '') + ' onchange="smsToggleTransfer(' + i + ', this.checked)" />' +
            '<span>⇄ جابه‌جایی بین حساب‌های خودم (' + escapeHtml(it.account || '؟') + ' ← ' + escapeHtml(it.trTo) + ')</span></label>';
        }
        if (pair) {
          const fromN = isExp ? it.account : pair.account, toN = isExp ? pair.account : it.account;
          trHtml = '<label class="sms-inc" style="margin-top:6px;font-size:12px;color:var(--primary);">' +
            '<input type="checkbox" ' + (it.asTransfer ? 'checked' : '') + ' onchange="smsToggleTransfer(' + i + ', this.checked)" />' +
            '<span>⇄ جابه‌جایی بین حساب‌های خودم' + (it.asTransfer ? ' (' + escapeHtml(fromN || '؟') + ' ← ' + escapeHtml(toN || '؟') + ')' : '') + ' — با پیامک ' + toFa(it.pairWith + 1) + '</span></label>';
        }
        const billObj = it.billId ? getLockedBills().find(x => x.id === it.billId) : null;
        const billHtml = billObj ? '<label class="sms-inc" style="margin-top:6px;font-size:12px;color:var(--success);">' +
            '<input type="checkbox" ' + (it.asBill ? 'checked' : '') + ' onchange="smsToggleBill(' + i + ', this.checked)" />' +
            '<span>پرداخت قسط «' + escapeHtml(billObj.title) + '» (' + billDueTag(billDueInfo(billObj)) + ')</span></label>' : '';
        const infoHtml = billHtml + (it.hintText ? '<div class="row-sub" style="margin-top:4px;">💡 ' + escapeHtml(it.hintText) + '</div>' : '') +
          (it.fee > 0 && isExp && it.asTransfer ? '<div class="row-sub" style="margin-top:2px;">کارمزد ' + maskAmt(fmt(it.fee)) + ' جدا ثبت می‌شود</div>' : '');
        const warns = [];
        if (it.dupSms) warns.push('این پیامک قبلاً ثبت شده است');
        else if (it.similar) warns.push('تراکنشی با همین مبلغ و تاریخ روی این کارت داری؛ شاید تکراری باشد');
        if (it.accUnsure) warns.push(it.accHow);
        r.reasons.forEach(x => warns.push(x));

        let balHtml = '';
        if (r.balance !== null && it.account) {
          const acc = state.accounts.find(a => a.name === it.account);
          if (acc) {
            const after = acc.currentBalance + (isExp ? -it.amount : it.amount);
            const diff = r.balance - after;
            balHtml = '<div class="row-sub" style="margin-top:4px;color:' + (diff === 0 ? 'var(--success)' : 'var(--warn)') + ';">' +
              'مانده طبق پیامک: ' + maskAmt(fmtSigned(r.balance)) + '، در Jib بعد از ثبت: ' + maskAmt(fmtSigned(after)) +
              (diff === 0 ? ' ✓' : ' (اختلاف ' + maskAmt(fmtSigned(diff)) + ')') + '</div>';
          }
        }

        return '<div class="row-card sms-card' + (it.include ? '' : ' sms-off') + '">' +
          '<div class="row-top" style="align-items:center;">' +
            '<label class="sms-inc"><input type="checkbox" ' + (it.include ? 'checked' : '') + ' onchange="smsSetField(' + i + ',\'include\',this.checked); this.closest(\'.sms-card\').classList.toggle(\'sms-off\', !this.checked)" />' +
              '<span>' + escapeHtml(r.bankName || 'بانک نامشخص') + (r.cardTail ? '، کارت ' + toFa(r.cardTail) : (r.accountTail ? '، حساب ' + toFa(r.accountTail) : '')) + '</span></label>' +
            '<div class="pills sms-type">' +
              '<button type="button" class="pill' + (isExp ? ' active' : '') + '" onclick="smsSetField(' + i + ',\'type\',\'هزینه\')">خرج</button>' +
              '<button type="button" class="pill' + (!isExp ? ' active' : '') + '" onclick="smsSetField(' + i + ',\'type\',\'درآمد\')">واریز</button>' +
            '</div>' +
          '</div>' +
          '<div class="two-col" style="margin-top:8px;">' +
            '<input type="text" inputmode="numeric" class="input" dir="ltr" value="' + (it.amount ? it.amount.toLocaleString('en-US') : '') + '" oninput="formatMoneyInput(this); smsSetField(' + i + ',\'amount\',this.value)" />' +
            '<input type="text" class="input" dir="ltr" value="' + escapeHtml(it.date) + '" onchange="smsSetField(' + i + ',\'date\',this.value)" />' +
          '</div>' +
          '<div class="two-col" style="margin-top:6px;">' +
            '<select onchange="smsSetField(' + i + ',\'account\',this.value)">' + accOpts + '</select>' +
            (isTrHalf ? '<div class="row-sub" style="align-self:center;">انتقال (بدون دسته)</div>'
              : (isExp || !it.client ? '<select onchange="smsSetField(' + i + ',\'category\',this.value)">' + catOpts + '</select>' : '<div class="row-sub" style="align-self:center;">ثبت به‌عنوان دریافتی کارفرما</div>')) +
          '</div>' +
          (!isExp && !isTrHalf ? '<select style="margin-top:6px;" onchange="smsSetField(' + i + ',\'client\',this.value)">' + clientOpts + '</select>' : '') +
          trHtml + infoHtml +
          '<input type="text" class="input" style="margin-top:6px;" placeholder="توضیح (اختیاری)" value="' + escapeHtml(it.note) + '" oninput="smsSetField(' + i + ',\'note\',this.value)" />' +
          balHtml +
          (warns.length ? '<div class="row-sub" style="margin-top:4px;color:var(--warn);">⚠ ' + warns.map(escapeHtml).join('، ') + '</div>' : '') +
          '<details class="sms-details"><summary>متن پیامک</summary><div class="sms-raw">' + escapeHtml(r.raw) + '</div></details>' +
        '</div>';
      }).join('');
      updateSmsCommitBtn();
    }

    function commitSmsItems() {
      const chosen = smsItems.filter(it => it.include && it.r.ok);
      if (!chosen.length) return showToast('موردی برای ثبت انتخاب نشده');
      const bad = chosen.find(it => !it.account || !(it.amount > 0) || !normalizeDateStr(it.date));
      if (bad) return showToast('برای همه موارد انتخاب‌شده کارت، مبلغ و تاریخ معتبر لازم است');
      // جفت انتقال (هر دو سمت): طرف مقابل باید تیک داشته باشد و کارتش فرق کند. انتقال تک‌پیامکی (trTo) جفت ندارد.
      const badTr = chosen.find(it => it.asTransfer && it.pairWith >= 0 && (!smsItems[it.pairWith] || !smsItems[it.pairWith].include || smsItems[it.pairWith].account === it.account));
      if (chosen.some(it => it.asTransfer && it.trTo && it.pairWith < 0 && it.trTo === it.account)) return showToast('کارت مبدأ و مقصد انتقال نباید یکی باشد');
      if (badTr) return showToast('برای انتقال، هر دو پیامک باید تیک داشته باشند و کارت مبدأ و مقصد فرق کنند');

      const seen = getSmsSeen();
      const map = getSmsAccMap();
      chosen.forEach(it => {
        const date = normalizeDateStr(it.date);
        const note = (it.note || '').trim();
        const pair = it.asTransfer ? smsItems[it.pairWith] : null;
        if (pair && it.type === 'درآمد' && pair.include) {
          // نیمه واریز انتقال: تراکنش را نیمه برداشت ثبت می‌کند
        } else if (pair || (it.asTransfer && it.trTo)) {
          const toName = pair ? pair.account : it.trTo;
          const toObj = state.accounts.find(a => a.name === toName);
          const fee = it.fee > 0 ? Math.min(it.fee, Math.max(0, it.amount - 1)) : 0;
          enqueueOp('addTransaction', {
            id: genId('tx'), date: date, type: 'انتقال', category: (toObj && toObj.type === 'باکس بلو') ? 'انتقال به باکس' : 'کارت به کارت',
            fromAccount: it.account, toAccount: toName, client: '', amount: it.amount - fee, notes: note || 'انتقال (از پیامک بانک)'
          });
          if (fee) enqueueOp('addTransaction', {
            id: genId('tx'), date: date, type: 'هزینه', category: 'سایر', fromAccount: it.account, toAccount: '', client: '', amount: fee, notes: 'کارمزد انتقال'
          });
        } else if (it.type === 'درآمد' && it.client) {
          enqueueOp('addPayment', {
            id: genId('py'), client: it.client, toAccount: it.account, linkedTxId: genId('tx'),
            date: date, method: 'پیامک بانک', amount: it.amount, notes: note || ('واریزی از ' + it.client)
          });
        } else {
          const id = genId('tx');
          enqueueOp('addTransaction', {
            id: id, date: date, type: it.type, category: it.category,
            fromAccount: it.type === 'هزینه' ? it.account : '', toAccount: it.type === 'درآمد' ? it.account : '',
            client: '', amount: it.amount, notes: note || (it.r.bankName ? 'پیامک ' + it.r.bankName : 'از پیامک بانک')
          });
          setLastTrackedTxId(id);
          if (it.type === 'هزینه' && note) learnVoiceCategory(note, it.category);
          if (it.asBill && it.billId) {
            // ماهِ تاریخ پیامک، اگر برای این قسط پرداخت‌نشده است
            const smsYm = monthKeyFromDate(date);
            const billObj = getLockedBills().find(x => x.id === it.billId);
            const targetYm = (billObj && smsYm && !isBillPaid(billObj, smsYm) && billUnpaidMonths(billObj).includes(smsYm)) ? smsYm : '';
            payLockedBill(it.billId, { txId: id, ym: targetYm });
          }
        }
        seen.push(it.r.fingerprint);
        const tail = it.r.cardTail || it.r.accountTail || '';
        if (it.r.bankKey) map[it.r.bankKey + '|' + tail] = it.account;
      });
      smsSetJson(SMS_SEEN_KEY, seen.slice(-600));
      smsSetJson(SMS_MAP_KEY, map);
      const trN = chosen.filter(it => it.asTransfer && it.type === 'درآمد' && it.pairWith >= 0 && smsItems[it.pairWith] && smsItems[it.pairWith].include).length;
      showToast(toFa(chosen.length - trN) + ' تراکنش از پیامک ثبت شد');
      clearSmsImport();
      closeSheet('smsImportSheet');
    }

    // ==================== v55: هسته مدل درآمد و برچسب‌ها (پیش از اولین رندر لازم است) ====================
    const INCOME_MODEL_KEY = 'cutkif_income_model_v1';
    const SESSION_LIAB_KEY = 'cutkif_session_liab_v1';
    const MODEL_PRESETS = {
      project: { org: 'کارفرما', item: 'کار', orgsTitle: 'کارفرماها و پروژه‌ها', itemsTitle: 'ویدیوها و کارها', tasksTitle: 'کارها و یادآورها', navTasks: 'کارها' },
      session: { org: 'مجموعه', item: 'جلسه', orgsTitle: 'مجموعه‌ها', itemsTitle: 'جلسه‌ها', tasksTitle: 'جلسه‌ها و یادآورها', navTasks: 'جلسه‌ها' },
      finance: { org: 'کارفرما', item: 'کار', orgsTitle: 'کارفرماها', itemsTitle: 'کارها', tasksTitle: 'یادآورها', navTasks: 'یادآورها' }
    };
    let __incomeModelCache = null;
    function getIncomeModel() {
      if (__incomeModelCache) return __incomeModelCache;
      let m = null;
      try { m = JSON.parse(localStorage.getItem(INCOME_MODEL_KEY) || 'null'); } catch (e) { m = null; }
      if (!m || typeof m !== 'object') m = {};
      __incomeModelCache = {
        kind: MODEL_PRESETS[m.kind] ? m.kind : 'project',
        orgName: normFa(String(m.orgName || '')).slice(0, 20),
        itemName: normFa(String(m.itemName || '')).slice(0, 20)
      };
      return __incomeModelCache;
    }
    function L(k) {
      const m = getIncomeModel();
      const p = MODEL_PRESETS[m.kind];
      const org = m.orgName || p.org, item = m.itemName || p.item, ZW = '\u200c';
      if (k === 'org') return org;
      if (k === 'orgs') return org + ZW + 'ها';
      if (k === 'item') return item;
      if (k === 'items') return item + ZW + 'ها';
      if (k === 'orgsTitle') return m.orgName ? org + ZW + 'ها' : p.orgsTitle;
      if (k === 'itemsTitle') return m.itemName ? item + ZW + 'ها' : p.itemsTitle;
      if (k === 'tasksTitle') return m.kind === 'finance' ? p.tasksTitle : (m.itemName ? item + ZW + 'ها و یادآورها' : p.tasksTitle);
      if (k === 'navTasks') return m.kind === 'finance' ? p.navTasks : (m.itemName ? item + ZW + 'ها' : p.navTasks);
      return k;
    }
    // سهم مجموعه از پرداخت‌های مستقیم مشتری: { paymentId: مبلغ }  (این بخش درآمد تو نیست)
    function getSessionLiab() {
      try { const o = JSON.parse(localStorage.getItem(SESSION_LIAB_KEY) || '{}'); return (o && typeof o === 'object' && !Array.isArray(o)) ? o : {}; } catch (e) { return {}; }
    }
    function applyModelUI() {
      const kind = getIncomeModel().kind;
      const b = document.body;
      if (b) ['project', 'session', 'finance'].forEach(k => b.classList.toggle('model-' + k, k === kind));
      document.querySelectorAll('[data-lbl]').forEach(el => {
        el.textContent = el.getAttribute('data-lbl').replace(/\{(\w+)\}/g, (_, k) => L(k));
      });
    }
    applyModelUI();

    loadStorage();
    try { if (localStorage.getItem('cutkif_start_priv') === '1') isPrivacyOn = true; } catch (e) {}
    applyTheme(getCurrentTheme(), false);
    updatePrivacyBtn();
    openPinLockIfEnabled();
    rebuildState();
    renderAll();

    // پشتیبانی از PWA App Shortcuts (?a=batch | ?a=tx | ?a=payment)
    try {
      const qa = new URLSearchParams(location.search).get('a');
      if (qa && ['batch', 'tx', 'payment'].includes(qa)) openActionForm(qa);
      else if (qa === 'sms') openSmsImport('');
      // Web Share Target: پیامک «اشتراک‌گذاری»‌شده از اپ پیام‌ها (اندروید)
      const shared = new URLSearchParams(location.search);
      const sharedText = [shared.get('title'), shared.get('text'), shared.get('url')].filter(Boolean).join('\n').trim();
      if (sharedText) {
        // اول آدرس را پاک کن، بعد شیت را باز کن (شیت خودش یک ورودی history اضافه می‌کند)
        try { history.replaceState(history.state, '', location.pathname); } catch (e2) {}
        openSmsImport(sharedText);
      }
    } catch (e) {}

    syncNow(false);
