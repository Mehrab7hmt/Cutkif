/**
 * Jib — تحلیل‌گر پیامک‌های بانکی ایران (فاز ۱: چسباندن / اشتراک‌گذاری)
 *
 * تابع‌های خالص و بدون وابستگی به DOM تا هم در مرورگر و هم در Node تست شوند.
 *  - JibSms.parse(text)        → یک پیامک را تحلیل می‌کند
 *  - JibSms.parseMany(text)    → چند پیامک چسبانده‌شده پشت‌سرهم را جدا و تحلیل می‌کند
 *  - JibSms.normalize(text)    → یکسان‌سازی ارقام و حروف
 *
 * خروجی parse:
 *  { ok, ignored, bankKey, bankName, type: 'هزینه'|'درآمد'|'', amount (تومان), amountRial,
 *    balance (تومان|null), unit: 'ریال'|'تومان', cardTail, accountTail, date, time,
 *    description, confidence (0..1), reasons: [], fingerprint, raw }
 *
 * نکته: الگوهای هر بانک با نمونه پیامک‌های واقعی کاربران تکمیل می‌شوند (BANK_RULES پایین).
 */
(function (root) {
  'use strict';

  // ---------------- یکسان‌سازی متن ----------------
  function normalize(text) {
    return String(text == null ? '' : text)
      .replace(/\r\n?/g, '\n')
      .replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
      .replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
      .replace(/ي/g, 'ی').replace(/ى/g, 'ی').replace(/ك/g, 'ک').replace(/ة/g, 'ه')
      .replace(/[‎‏‪-‮⁦-⁩]/g, '') // نویسه‌های جهت متن
      .replace(/٬/g, ',')   // جداکننده هزارگان عربی ٬
      .replace(/٫/g, '.')   // ممیز عربی ٫
      .replace(/،/g, ',')
      .replace(/[−–—]/g, '-')    // انواع خط تیره → منفی
      .replace(/[：]/g, ':')
      .replace(/[ \t ]+/g, ' ')
      .split('\n').map(l => l.trim()).join('\n')
      .trim();
  }

  // ---------------- شناسایی بانک ----------------
  // ترتیب مهم است: الگوهای خاص‌تر بالاتر
  const BANKS = [
    { key: 'blu', name: 'بلوبانک', re: /بلو\s*بانک|بلوبانک|^بلو$|blu\s*bank|\bblu\b/im },
    { key: 'mehr', name: 'بانک مهر ایران', re: /مهر\s*ایران|مهرایران|قرض\s*ال?\s*حسنه\s*مهر|بانک\s*مهر|qmehr/i },
    { key: 'mellat', name: 'بانک ملت', re: /ملت|mellat/i },
    { key: 'melli', name: 'بانک ملی', re: /بانک\s*ملی|ملی\s*ایران|\bbmi\b/i },
    { key: 'saderat', name: 'بانک صادرات', re: /صادرات/ },
    { key: 'tejarat', name: 'بانک تجارت', re: /تجارت/ },
    { key: 'sepah', name: 'بانک سپه', re: /سپه/ },
    { key: 'maskan', name: 'بانک مسکن', re: /مسکن/ },
    { key: 'refah', name: 'بانک رفاه', re: /رفاه/ },
    { key: 'keshavarzi', name: 'بانک کشاورزی', re: /کشاورزی/ },
    { key: 'saman', name: 'بانک سامان', re: /سامان|saman/i },
    { key: 'pasargad', name: 'بانک پاسارگاد', re: /پاسارگاد|pasargad/i },
    { key: 'parsian', name: 'بانک پارسیان', re: /پارسیان|parsian/i },
    { key: 'enbank', name: 'اقتصاد نوین', re: /اقتصاد\s*نوین/ },
    { key: 'ayandeh', name: 'بانک آینده', re: /آینده|ayandeh/i },
    { key: 'shahr', name: 'بانک شهر', re: /بانک\s*شهر|شهر\s*بانک/ },
    { key: 'day', name: 'بانک دی', re: /بانک\s*دی(?=$|[^آ-ی])/ },
    { key: 'sina', name: 'بانک سینا', re: /سینا/ },
    { key: 'karafarin', name: 'بانک کارآفرین', re: /کارآفرین|کار\s*آفرین/ },
    { key: 'iranzamin', name: 'بانک ایران‌زمین', re: /ایران\s*‌?زمین/ },
    { key: 'resalat', name: 'بانک رسالت', re: /رسالت/ },
    { key: 'postbank', name: 'پست بانک', re: /پست\s*بانک/ },
    { key: 'tosee', name: 'توسعه تعاون', re: /توسعه\s*تعاون/ },
    { key: 'sarmayeh', name: 'بانک سرمایه', re: /بانک\s*سرمایه/ },
    { key: 'khavarmianeh', name: 'بانک خاورمیانه', re: /خاورمیانه/ },
    { key: 'gardeshgari', name: 'بانک گردشگری', re: /گردشگری/ },
    { key: 'wepod', name: 'ویپاد', re: /ویپاد|wepod/i }
  ];

  // اولویت: خط اول (معمولاً اسم بانک)، بعد عبارت صریح «بانک …»، بعد زودترین مچ در متن.
  // تا کلمه‌ای داخل نام فروشگاه (مثل «فروشگاه رفاه») بانک را عوض نکند.
  function detectBank(t) {
    const text = String(t || '');
    const lines = text.split('\n');
    let first = '';
    for (let i = 0; i < lines.length; i++) { if (lines[i].trim()) { first = lines[i]; break; } }
    let best = null, bestIdx = Infinity;
    for (const b of BANKS) {
      const m = first.match(b.re);
      if (m && m.index < bestIdx) { best = b; bestIdx = m.index; }
    }
    if (best) return best;
    let bestExplicit = false;
    for (const b of BANKS) {
      const m = text.match(b.re);
      if (!m) continue;
      const explicit = /بانک|bank/i.test(m[0]) || /بانک\s*$/.test(text.slice(Math.max(0, m.index - 8), m.index));
      if ((explicit && !bestExplicit) || (explicit === bestExplicit && m.index < bestIdx)) {
        best = b; bestIdx = m.index; bestExplicit = explicit;
      }
    }
    return best;
  }

  // ---------------- پیامک‌هایی که نباید پردازش شوند ----------------
  const OTP_RE = /((?:^|[^آ-ی])رمز\s*(دوم|پویا|یکبار|یک\s*بار|اینترنتی)?|کد\s*(تایید|تأیید|فعال|ورود|امنیتی|یکبار)|پویا|یک\s*بار\s*مصرف|یکبارمصرف|\botp\b|password|verification|do not share|به\s*هیچ\s*کس\s*(ندهید|نگویید))/i;

  // ---------------- کلیدواژه‌های نوع تراکنش ----------------
  const EXPENSE_WORDS = /(پرید|کسر\s*شد|کم\s*شد|برداشت|خرید|بدهکار|پرداخت|کسر|انتقال\s*(وجه\s*)?از|انتقال\s*به\s*کارت|کارت\s*به\s*کارت\s*به|انتقال\s*داده|قسط|کارمزد|برات|چک\s*پرداختی|withdraw|purchase|debit)/i;
  const INCOME_WORDS = /(نشست|اضافه\s*شد|واریز|بستانکار|انتقال\s*به\s*حساب\s*شما|دریافت|سود|deposit|credit|حقوق)/i;

  // ---------------- نوع جزئی تراکنش (برای پیشنهاد دسته) ----------------
  const KINDS = [
    { kind: 'loan', re: /وام|قسط|اقساط|تسهیلات|بازپرداخت/ },
    { kind: 'fee', re: /کارمزد|هزینه\s*خدمات|آبونمان/ },
    { kind: 'salary', re: /حقوق|دستمزد|عیدی|پاداش/ },
    { kind: 'profit', re: /سود/ },
    { kind: 'refund', re: /برگشت|استرداد|عودت|بازگشت\s*وجه/ },
    { kind: 'purchase', re: /خرید|پایانه|فروشگاه|\bpos\b/i },
    { kind: 'atm', re: /خودپرداز|\batm\b/i },
    { kind: 'transfer', re: /کارت\s*به\s*کارت|انتقال|پایا|ساتنا/ }
  ];
  function detectKind(t) {
    for (const k of KINDS) if (k.re.test(t)) return k.kind;
    return '';
  }

  // ---------------- ابزار عدد ----------------
  function toNumber(s) {
    const clean = String(s || '').replace(/[,\s]/g, '').replace(/\.(?=\d{3}(\D|$))/g, '');
    const n = Number(clean);
    return isFinite(n) ? n : NaN;
  }

  // عدد با جداکننده یا بدون آن (حداقل ۴ رقم برای مبلغ تا با ساعت/تاریخ اشتباه نشود)
  const NUM = '(\\d{1,3}(?:,\\d{3})+|\\d{4,})';

  // مانده ممکن است ۰ یا کمتر از ۴ رقم باشد
  const BAL_NUM = '(\\d{1,3}(?:,\\d{3})+|\\d+)(?!\\d)';
  const BALANCE_RE = new RegExp('(?:(?:مانده|موجودی)(?:\\s*(?:حساب|کارت|قابل\\s*برداشت))?(?:\\s*شما)?|balance|bal)\\s*[:=]?\\s*(-?)\\s*' + BAL_NUM + '\\s*(-?)', 'i');

  // ---------------- تحلیل یک پیامک ----------------
  function parse(input, opts) {
    const raw = String(input == null ? '' : input);
    const t = normalize(raw);
    const sender = normalize((opts && opts.sender) || '');
    const res = {
      ok: false, ignored: '', bankKey: '', bankName: '', type: '', amount: 0, amountRial: 0,
      balance: null, unit: 'ریال', cardTail: '', accountTail: '', date: '', time: '',
      description: '', kind: '', otpHint: null, confidence: 0, reasons: [], fingerprint: fingerprint(t), raw: raw.trim()
    };
    if (!t) { res.ignored = 'empty'; return res; }
    if (OTP_RE.test(t)) {
      res.ignored = 'otp';
      res.otpHint = otpHint(t);
      const ob = detectBank(sender + '\n' + t);
      if (ob) { res.bankKey = ob.key; res.bankName = ob.name; }
      res.reasons.push(/خرید|مبلغ/.test(t)
        ? 'رمز خرید اینترنتی است؛ خود برداشت با پیامک جدا می‌آید'
        : 'پیامک رمز یا کد تایید است و پردازش نمی‌شود');
      return res;
    }

    const bank = (sender ? detectBank(sender) : null) || detectBank(t);
    if (bank) { res.bankKey = bank.key; res.bankName = bank.name; }

    if (/تومان|تومن/.test(t) && !/ریال/.test(t)) res.unit = 'تومان';

    // ۱) مانده: ابتدا پیدا و از متن حذف می‌شود تا با مبلغ اشتباه نشود
    let work = t;
    const balM = work.match(BALANCE_RE);
    if (balM) {
      const v = toNumber(balM[2]);
      if (!isNaN(v)) res.balance = (balM[1] === '-' || balM[3] === '-') ? -v : v;
      work = work.replace(balM[0], ' ');
    }

    // ۲) تاریخ و ساعت: پیدا و حذف
    const dt = extractDateTime(work);
    res.date = dt.date; res.time = dt.time;
    dt.spans.forEach(s => { work = work.replace(s, ' '); });

    // ۳) کارت / حساب: پیدا و حذف (شماره‌های بلند نباید مبلغ حساب شوند)
    const acc = extractAccount(work);
    res.cardTail = acc.cardTail; res.accountTail = acc.accountTail;
    acc.spans.forEach(s => { work = work.replace(s, ' '); });

    // ۴) مبلغ و جهت
    const amt = extractAmount(work);
    let sign = amt.sign;
    if (amt.value > 0) {
      res.amountRial = amt.value;
      work = amt.span ? work.replace(amt.span, ' ') : work;
    }

    // ۵) نوع تراکنش
    if (sign === '-') res.type = 'هزینه';
    else if (sign === '+') res.type = 'درآمد';
    else {
      // برچسب خنثی («مبلغ») جهت را مشخص نمی‌کند؛ آن‌وقت کل متن ملاک است
      const lbl = amt.label || '';
      const ctx = (lbl && (EXPENSE_WORDS.test(lbl) || INCOME_WORDS.test(lbl))) ? lbl : t;
      const exp = EXPENSE_WORDS.test(ctx), inc = INCOME_WORDS.test(ctx);
      if (exp && !inc) res.type = 'هزینه';
      else if (inc && !exp) res.type = 'درآمد';
      else if (exp && inc) {
        // هر دو کلیدواژه هست (مثلاً «واریز به کارت فلانی از حساب شما»): اولی ملاک است
        const ie = t.search(EXPENSE_WORDS), ii = t.search(INCOME_WORDS);
        res.type = ie <= ii ? 'هزینه' : 'درآمد';
        res.reasons.push('جهت تراکنش مبهم بود؛ بررسی کن');
      }
    }

    // ۶) تبدیل واحد
    if (res.amountRial > 0) {
      if (res.unit === 'ریال') {
        res.amount = Math.round(res.amountRial / 10);
        if (res.balance !== null) res.balance = Math.round(res.balance / 10);
      } else {
        res.amount = res.amountRial;
        res.amountRial = res.amountRial * 10;
      }
    }

    // ۷) توضیح (باقی‌مانده متن بعد از حذف بخش‌های شناخته‌شده)
    res.description = cleanDescription(work, bank);
    res.kind = detectKind(t);

    // ۸) امتیاز اطمینان
    let c = 0;
    if (res.amount > 0) c += 0.45;
    if (res.type) c += sign ? 0.25 : 0.18;
    if (bank) c += 0.12;
    if (res.cardTail || res.accountTail) c += 0.08;
    if (res.balance !== null) c += 0.05;
    if (res.date) c += 0.05;
    res.confidence = Math.min(1, Math.round(c * 100) / 100);

    if (!res.amount) res.reasons.push('مبلغ پیدا نشد');
    if (res.amount && !res.type) res.reasons.push('نوع (خرج یا واریز) مشخص نشد');
    if (!bank) res.reasons.push('بانک شناسایی نشد');
    res.ok = res.amount > 0 && !!res.type;
    if (!res.amount) res.ignored = res.ignored || (res.balance !== null ? 'balance-only' : 'no-amount');
    if (res.ignored === 'balance-only') {
      if (res.unit === 'ریال') res.balance = Math.round(res.balance / 10);
      res.reasons = ['فقط اعلام مانده است (تراکنشی ندارد)'];
    }
    return res;
  }

  function extractAmount(work) {
    // الف) مبلغ با برچسب: «مبلغ: 1,200,000» «برداشت 1,200,000-» «واریز:+500,000»
    const labeled = new RegExp(
      '(مبلغ(?:\\s*تراکنش)?|برداشت(?:\\s*از\\s*(?:حساب|کارت))?|واریز(?:\\s*به\\s*(?:حساب|کارت))?|خرید|انتقال(?:\\s*وجه)?|بستانکار|بدهکار|پرداخت|کسر|دریافت|سود|قسط|amount|withdraw|deposit)' +
      '\\s*[:=]?\\s*([+-]?)\\s*' + NUM + '\\s*([+-]?)', 'i');
    let m = work.match(labeled);
    if (m) {
      const v = toNumber(m[3]);
      if (v > 0) return { value: v, sign: m[2] || m[4] || '', label: m[1], span: m[0] };
    }
    // ب) عدد علامت‌دار در هر جای متن: «-1,200,000» یا «1,200,000-» یا «+500,000»
    m = work.match(new RegExp('(^|[^\\d,])([+-])\\s*' + NUM + '(?![\\d,])'));
    if (m) {
      const v = toNumber(m[3]);
      if (v > 0) return { value: v, sign: m[2], label: '', span: m[0].slice(m[1].length) };
    }
    m = work.match(new RegExp('(?:^|[^\\d,])' + NUM + '\\s*([+-])(?![\\d])'));
    if (m) {
      const v = toNumber(m[1]);
      if (v > 0) return { value: v, sign: m[2], label: '', span: m[0].replace(/^[^\d]/, '') };
    }
    // ج) بزرگ‌ترین عدد پول‌مانند بدون برچسب (با ریال/تومان یا جداکننده)
    const all = [];
    const re = new RegExp(NUM + '\\s*(ریال|تومان|تومن)?', 'g');
    let x;
    while ((x = re.exec(work))) {
      const v = toNumber(x[1]);
      const hasSep = /,/.test(x[1]);
      if (v > 0 && (hasSep || x[2])) all.push({ v: v, span: x[0] });
    }
    if (all.length) {
      all.sort((a, b) => b.v - a.v);
      return { value: all[0].v, sign: '', label: '', span: all[0].span };
    }
    // د) مبالغ کوچک تومانی ۲ یا ۳ رقمی که واحد «تومان/تومن» دارند (مثلاً «برداشت 500 تومان»)
    m = work.match(/(?:^|[^\d,])([+-]?)\s*(\d{2,3})\s*(تومان|تومن)/);
    if (m) {
      const v = toNumber(m[2]);
      if (v > 0) return { value: v, sign: m[1] || '', label: '', span: m[0].replace(/^[^\d+-]/, '') };
    }
    return { value: 0, sign: '', label: '', span: '' };
  }

  // از پیامک رمز فقط «سرنخ» برمی‌داریم (مبلغ، کارت مقصد، پذیرنده)، خود رمز هرگز ذخیره نمی‌شود
  function otpHint(t) {
    // فقط خودِ «رمز/کد … ۱۲۳۴۵۶» حذف شود؛ مبلغ و کارتِ ادامه همان خط بماند (پیامک تک‌خطی)
    let body = t.replace(/(?:^|[^آ-ی])(?:رمز|کد)(?:(?!مبلغ|ریال|تومان|کارت)[^\d\n]){0,40}\d{4,8}(?![\d,])/g, ' ').replace(/#\d+|@\S+|اعتبار[^\n]*/g, ' ');
    // اول کارت مقصد را بردار تا با مبلغ اشتباه نشود
    const tr = body.match(/(?:انتقال|کارت\s*به\s*کارت)\s*به\s*(?:کارت\s*)?[:]?\s*(\d{4,6})?[*xX•.\-]+\s*(\d{4})/);
    if (tr) body = body.replace(tr[0], ' ');
    const m = body.match(new RegExp(NUM + '\\s*(ریال|تومان|تومن)?'));
    if (!m) return null;
    let amount = toNumber(m[1]);
    if (!(amount > 0)) return null;
    const toman = m[2] === 'تومان' || m[2] === 'تومن';
    if (!toman) amount = Math.round(amount / 10);
    const hint = { kind: tr ? 'transfer' : (/خرید|پرداخت/.test(body) ? 'purchase' : 'other'), amount: amount, toCardTail: tr ? tr[2] : '', toCardBin: tr && tr[1] ? tr[1] : '', merchant: '' };
    if (hint.kind === 'purchase') {
      hint.merchant = body.replace(m[0], ' ').replace(/خرید|پرداخت|بفرمایید|مبلغ|بلو|[:\d,]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
    }
    return hint;
  }

  function extractAccount(work) {
    const out = { cardTail: '', accountTail: '', spans: [] };
    // شماره حساب تنها در یک خط (قالب مهر: «6402700183738090001»)
    const lone = work.match(/^(\d{10,26})$/m);
    if (lone) { out.accountTail = lone[1].slice(-4); out.spans.push(lone[1]); }
    // کارت ماسک‌شده: 6037-99**-****-1234 یا 603799******1234 یا ****1234 یا ...1234
    const cardRe = /(?:کارت|card)?\s*[:]?\s*((?:\d{4}[- ]?)?\d{0,2}[*xX•.]{2,}[- ]?[*xX•.\d-]*?(\d{4}))(?!\d)/i;
    let m = work.match(cardRe);
    if (m) { out.cardTail = m[2]; out.spans.push(m[0]); }
    // شماره کارت کامل ۱۶ رقمی
    if (!out.cardTail) {
      m = work.match(/(?:^|\D)(\d{4})[- ]?(\d{4})[- ]?(\d{4})[- ]?(\d{4})(?!\d)/);
      if (m) { out.cardTail = m[4]; out.spans.push(m[0].replace(/^\D/, '')); }
    }
    // حساب / سپرده: «حساب 0123456789» «از حساب:...5678» «سپرده 12-345678-1»
    if (!out.accountTail) m = work.match(/(?:حساب|سپرده|acc(?:ount)?|ح\/?س)\s*(?:شما|شماره)?\s*[:]?\s*([*xX•.]*[\d][\d.\-*/]{2,})/i);
    else m = null;
    if (m) {
      const digits = m[1].replace(/\D/g, '');
      if (digits.length >= 4) out.accountTail = digits.slice(-4);
      out.spans.push(m[0]);
    }
    // شماره حساب بدون برچسب، بعد از «از» یا «به»: «انتقال از 0123456789»
    if (!out.accountTail && !out.cardTail) {
      m = work.match(/(?:از|به)\s*(\d{8,20})(?![\d,])/);
      if (m) { out.accountTail = m[1].slice(-4); out.spans.push(m[1]); }
    }
    return out;
  }

  function extractDateTime(work) {
    const out = { date: '', time: '', spans: [] };
    // تاریخ کامل یا دو رقمی: 1403/05/12  03/05/12  1403-05-12  1403.05.12
    let m = work.match(/(?:^|[^\d])((1[34]\d{2}|\d{2})[\/\-.](\d{1,2})[\/\-.](\d{1,2}))(?!\d)/);
    if (m) {
      let y = Number(m[2]); const mo = Number(m[3]), d = Number(m[4]);
      if (y < 100) y += 1400;
      if (mo >= 1 && mo <= 12 && d >= 1 && d <= 31) {
        out.date = y + '/' + pad2(mo) + '/' + pad2(d);
        out.spans.push(m[1]);
      }
    }
    // تاریخ بدون سال: 05/12 (فقط وقتی کنار ساعت است تا با چیز دیگر اشتباه نشود)
    if (!out.date) {
      m = work.match(/(?:^|[^\d\/])(\d{2})[\/\-](\d{2})\s*[-_ ]\s*(\d{1,2}):(\d{2})/);
      if (m && Number(m[1]) >= 1 && Number(m[1]) <= 12 && Number(m[2]) >= 1 && Number(m[2]) <= 31) {
        out.date = '?/' + m[1] + '/' + m[2];
        out.spans.push(m[0].replace(/^[^\d]/, '').replace(/\s*[-_ ]\s*\d{1,2}:\d{2}$/, ''));
      }
    }
    // فرم فشرده ملی/ملت: 0512-10:20 یا 0512-1020
    if (!out.date) {
      m = work.match(/(?:^|\s)(\d{2})(\d{2})[-_](\d{2}):?(\d{2})(?!\d)/);
      if (m && Number(m[1]) >= 1 && Number(m[1]) <= 12 && Number(m[2]) >= 1 && Number(m[2]) <= 31 &&
          Number(m[3]) >= 0 && Number(m[3]) <= 23 && Number(m[4]) >= 0 && Number(m[4]) <= 59) {
        out.date = '?/' + m[1] + '/' + m[2];
        out.time = m[3] + ':' + m[4];
        out.spans.push(m[0].trim());
      }
    }
    // ساعت
    if (!out.time) {
      m = work.match(/(?:ساعت\s*)?(?:^|[^\d:])([01]?\d|2[0-3]):([0-5]\d)(?::[0-5]\d)?(?!\d)/);
      if (m) { out.time = pad2(Number(m[1])) + ':' + m[2]; out.spans.push(m[0].replace(/^[^\dس]/, '')); }
    }
    return out;
  }

  function cleanDescription(work, bank) {
    let s = work;
    if (bank) s = s.replace(bank.re, ' ');
    // «بابت تسویه وام» بهترین توضیح است
    const babat = s.match(/بابت\s+([^\n,.]+)/);
    if (babat) s = babat[1];
    s = s
      .replace(/[^\s,]+\s+عزیز\s*,?/g, ' ')            // «فلانی عزیز،» (اسم صاحب حساب)
      .replace(/(مشتری|کاربر)\s*گرامی\s*,?/g, ' ')
      .replace(/(از|به)\s*حساب\s*شما/g, ' ')
      .replace(/(واریز|برداشت)\s*پول|پرید|نشست|واریز\s*شد|برداشت\s*شد|کسر\s*شد/g, ' ')
      .replace(/بانک|ریال|تومان|تومن|مبلغ|مانده|موجودی|تاریخ|ساعت|شماره/g, ' ')
      .replace(/[:=+*\-_\/.,]+/g, ' ')
      .replace(/\b\d+\b/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return s.length > 60 ? s.slice(0, 60) + '…' : s;
  }

  // ---------------- جدا کردن چند پیامک ----------------
  function splitMessages(text) {
    const t = String(text || '').replace(/\r\n?/g, '\n').trim();
    if (!t) return [];
    // جداکننده اصلی: یک یا چند خط خالی
    let parts = t.split(/\n\s*\n+/).map(s => s.trim()).filter(Boolean);
    // اگر کاربر بدون خط خالی چسبانده: هر جا خطی با نام بانک شروع شد، پیامک جدید است
    if (parts.length === 1) {
      const lines = t.split('\n');
      const chunks = [];
      let cur = [];
      lines.forEach(line => {
        const nl = normalize(line);
        const startsBank = /^(بانک|بلو|blu|پست\s*بانک)/i.test(nl) || (detectBank(nl) && nl.length < 25 && !/\d{3}/.test(nl));
        if (startsBank && cur.length && cur.some(l => /\d{3}/.test(normalize(l)))) { chunks.push(cur.join('\n')); cur = []; }
        cur.push(line);
      });
      if (cur.length) chunks.push(cur.join('\n'));
      if (chunks.length > 1) parts = chunks;
    }
    return parts;
  }

  function parseMany(text, opts) {
    return splitMessages(text).map(t => parse(t, opts));
  }

  // ---------------- اثرانگشت برای جلوگیری از ثبت تکراری ----------------
  function fingerprint(normText) {
    const s = String(normText || '').replace(/\s+/g, '');
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return 'sms_' + (h >>> 0).toString(36) + '_' + s.length.toString(36);
  }

  function pad2(n) { return String(n).padStart(2, '0'); }

  const api = { parse, parseMany, splitMessages, normalize, detectBank, detectKind, BANKS, version: 3 };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.JibSms = api;
})(typeof window !== 'undefined' ? window : globalThis);
