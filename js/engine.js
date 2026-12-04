/* Jib engine — منطق مالی خالص (بدون DOM)؛ در مرورگر به شکل window.JibEngine و در Node با require قابل تست است */
(function (root) {
  'use strict';
  const E = {};

  // ---------- یادگیری دسته‌بندی: کلید یادگیری از متن یادداشت/پذیرنده ----------
  const STOP = ['خرید', 'پرداخت', 'بابت', 'فروشگاه', 'فروشگاهی', 'به', 'از', 'در', 'برای', 'کارت', 'انتقال', 'واریز',
    'پیامک', 'بانک', 'هزینه', 'با', 'و', 'یک', 'دو', 'سه', 'تومن', 'تومان', 'هزار', 'میلیون', 'ریال', 'امروز', 'دیروز', 'رو', 'را'];
  E.learnKey = function (text) {
    const toks = String(text || '')
      .replace(/[0-9۰-۹٠-٩]+/g, ' ')
      .replace(/[.,،؛:;!?؟()\[\]{}"'«»\-_/\\|+*=#@%^&~`<>]+/g, ' ')
      .split(/\s+/)
      .filter(Boolean);
    for (let i = 0; i < toks.length; i++) {
      const t = toks[i];
      if (STOP.indexOf(t) !== -1) continue;
      if (t.length >= 3) return t;
      // کلمه کوتاه (مثل «کی») با کلمه بعدی ترکیب می‌شود تا کلید بی‌معنی نسازد
      const nx = toks[i + 1];
      if (nx && STOP.indexOf(nx) === -1) return t + ' ' + nx;
    }
    return '';
  };
  // پیدا کردن دسته یادگرفته: طولانی‌ترین کلیدی که در متن هست برنده است
  E.matchLearned = function (text, map) {
    const txt = String(text || '');
    if (!txt || !map) return '';
    let best = '', bestLen = 0;
    Object.keys(map).forEach(k => {
      if (k && k.length > bestLen && txt.indexOf(k) !== -1) { best = map[k]; bestLen = k.length; }
    });
    return best || '';
  };

  // ---------- بودجه دسته‌ها و «سرعت خرج» ----------
  // day: روز جاری ماه (۱..monthDays)
  E.budgetPace = function (spent, budget, day, monthDays) {
    spent = Math.max(0, Number(spent) || 0);
    budget = Math.max(0, Number(budget) || 0);
    const md = Math.max(1, Number(monthDays) || 30);
    const d = Math.min(md, Math.max(1, Number(day) || 1));
    const timeRatio = d / md;
    const ratio = budget > 0 ? spent / budget : 0;
    const projected = Math.round(spent / timeRatio);
    const remaining = budget - spent;
    const daysLeft = md - d + 1;
    let status = 'ok';
    if (budget > 0) {
      if (spent > budget) status = 'over';
      else if (ratio > timeRatio + 0.1 || projected > budget * 1.1) status = 'warn';
    }
    return {
      ratio: ratio, timeRatio: timeRatio, projected: projected, remaining: remaining,
      perDayLeft: remaining > 0 ? Math.floor(remaining / daysLeft) : 0,
      aheadPct: Math.round((ratio - timeRatio) * 100),
      status: status
    };
  };

  // ---------- پیش‌بینی جریان نقدی ----------
  // events: [{ day: 0..days, amount: +درآمد / −پرداخت, label }]
  // dailySpend از روز ۱ به بعد کسر می‌شود (خرج امروز در موجودی فعلی آمده)
  E.forecast = function (start, days, dailySpend, events) {
    const n = Math.max(1, Math.floor(Number(days) || 30));
    const spend = Math.max(0, Number(dailySpend) || 0);
    const byDay = {};
    (events || []).forEach(ev => {
      const d = Math.floor(Number(ev.day));
      if (!(d >= 0 && d <= n) || !Number(ev.amount)) return;
      (byDay[d] = byDay[d] || []).push(ev);
    });
    let bal = Number(start) || 0, minBal = Infinity, minDay = 0, firstNegDay = -1, totalIn = 0, totalOut = 0;
    const series = [];
    for (let d = 0; d <= n; d++) {
      if (d > 0) { bal -= spend; totalOut += spend; }
      (byDay[d] || []).forEach(ev => {
        const a = Number(ev.amount);
        bal += a;
        if (a > 0) totalIn += a; else totalOut += -a;
      });
      bal = Math.round(bal);
      series.push(bal);
      if (bal < minBal) { minBal = bal; minDay = d; }
      if (bal < 0 && firstNegDay === -1) firstNegDay = d;
    }
    return { series: series, minBal: minBal, minDay: minDay, firstNegDay: firstNegDay, endBal: series[series.length - 1], totalIn: Math.round(totalIn), totalOut: Math.round(totalOut) };
  };

  // ---------- مدل جلسه‌ای با سهم ----------
  // o: { price, count, mode: 'percent'|'fixed', percent, fee, collector: 'org'|'me', tip, tipVia: 'org'|'me' }
  E.sessionCalc = function (o) {
    const price = Math.max(0, Number(o.price) || 0);
    const count = Math.max(1, Math.floor(Number(o.count) || 1));
    const tip = Math.max(0, Number(o.tip) || 0);
    const unitShare = o.mode === 'fixed'
      ? Math.max(0, Number(o.fee) || 0)
      : Math.round(price * Math.min(100, Math.max(0, Number(o.percent) || 0)) / 100);
    const share = unitShare * count;
    const gross = price * count;
    const orgCut = Math.max(0, gross - share);
    const me = o.collector === 'me';
    const tipOrg = o.tipVia === 'org' ? tip : 0;
    const tipMe = o.tipVia === 'org' ? 0 : tip;
    return {
      unitShare: unitShare, share: share, gross: gross, orgCut: orgCut, count: count,
      workAmount: share + tipOrg,                               // مبلغ «کار» ثبت‌شده برای مجموعه
      payAmount: me ? gross : 0,                                // پول مستقیمی که مشتری به کارت تو زد
      balanceDelta: share + tipOrg - (me ? gross : 0),          // اثر روی طلب از مجموعه (+ طلب، − بدهی)
      cardIn: (me ? gross : 0) + tipMe,                         // ورودی کارت
      liability: me ? orgCut : 0,                               // سهم مجموعه که نزد توست (درآمد نیست)
      income: share + tip                                       // درآمد واقعی تو
    };
  };

  // ---------- روند دارایی نقد ----------
  // months: کلیدهای ماه صعودی (آخری = ماه جاری)، deltas: { ym: خالص ورود−خروج همان ماه }
  E.netWorthSeries = function (current, months, deltas) {
    const out = new Array(months.length);
    let bal = Number(current) || 0;
    for (let i = months.length - 1; i >= 0; i--) {
      out[i] = Math.round(bal);
      bal -= Number((deltas || {})[months[i]]) || 0;
    }
    return out;
  };

  // ---------- متن یادآوری تسویه ----------
  E.reminderText = function (o) {
    const lines = ['سلام، وقتتون بخیر'];
    let l2 = 'یادآوری دوستانه بابت تسویه حساب' + (o.orgName ? ' ' + o.orgName : '') + ': مانده تا امروز ' + o.amountTxt + ' تومان است';
    if (o.count > 0) l2 += ' (' + o.countTxt + ' ' + (o.itemLabel || 'کار') + (o.oldestTxt ? '، قدیمی‌ترین از ' + o.oldestTxt : '') + ')';
    lines.push(l2 + '.');
    if (o.cardLine) lines.push(o.cardLine);
    lines.push('ممنون از همراهیتون 🙏');
    return lines.join('\n');
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = E;
  else root.JibEngine = E;
})(typeof window !== 'undefined' ? window : this);
