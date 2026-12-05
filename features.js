/* Jib v55 — قابلیت‌های جدید روی هسته app.js:
   مدل درآمد (پروژه‌ای / جلسه‌ای با سهم / فقط مالی)، ثبت جلسه و تسویه با مجموعه، قرارداد ماهانه،
   پیش‌بینی جریان نقدی، بودجه دسته‌ها، مدیریت یادگیری دسته‌ها، پیگیری طلب، مرور ماه و روند دارایی.
   همه نوشتن‌ها فقط با اکشن‌های موجود سرور (addWorkItem / addPayment / addTransaction / delete*) انجام می‌شود. */

// ==================== ذخیره‌سازی ====================
const BUDGETS_KEY = 'cutkif_budgets_v1';          // { دسته: سقف ماهانه }
const CLIENT_PLANS_KEY = 'cutkif_client_plans_v1'; // { clientId: { mode, percent, fee, services[], monthlyFee, monthlyTitle, monthlySince, createdMonths[] } }
const SESSION_LINKS_KEY = 'cutkif_session_links_v1'; // { workId: { pay, tip } }

function v55GetObj(key) {
  try { const o = JSON.parse(localStorage.getItem(key) || '{}'); return (o && typeof o === 'object' && !Array.isArray(o)) ? o : {}; } catch (e) { return {}; }
}
function v55SetObj(key, obj) {
  try { localStorage.setItem(key, JSON.stringify(obj || {})); } catch (e) {}
  queueCloudExtrasSync('appExtras', getAppExtrasObj());
}
function getBudgets() { return v55GetObj(BUDGETS_KEY); }
function getClientPlans() { return v55GetObj(CLIENT_PLANS_KEY); }
function getClientPlan(clientId) { return getClientPlans()[clientId] || {}; }
function saveClientPlan(clientId, plan) { const all = getClientPlans(); all[clientId] = plan; v55SetObj(CLIENT_PLANS_KEY, all); }
function saveSessionLiab(obj) { v55SetObj(SESSION_LIAB_KEY, obj); }
function getSessionLinks() { return v55GetObj(SESSION_LINKS_KEY); }
function saveSessionLinks(obj) { v55SetObj(SESSION_LINKS_KEY, obj); }

function v55RawModel() {
  try { const o = JSON.parse(localStorage.getItem(INCOME_MODEL_KEY) || 'null'); return (o && typeof o === 'object' && o.kind) ? o : null; } catch (e) { return null; }
}
function v55ExtrasObj() {
  const o = { budgets: getBudgets(), clientPlans: getClientPlans(), sessionLiab: getSessionLiab(), sessionLinks: getSessionLinks() };
  const m = v55RawModel();
  if (m) o.incomeModel = m;
  return o;
}
function v55ApplyExtras(ae) {
  const map = { budgets: BUDGETS_KEY, clientPlans: CLIENT_PLANS_KEY, sessionLiab: SESSION_LIAB_KEY, sessionLinks: SESSION_LINKS_KEY };
  Object.keys(map).forEach(k => {
    if (ae[k] && typeof ae[k] === 'object' && !Array.isArray(ae[k])) {
      try { localStorage.setItem(map[k], JSON.stringify(ae[k])); } catch (e) {}
    }
  });
  if (ae.incomeModel && typeof ae.incomeModel === 'object' && MODEL_PRESETS[ae.incomeModel.kind]) {
    try { localStorage.setItem(INCOME_MODEL_KEY, JSON.stringify(ae.incomeModel)); } catch (e) {}
  }
  __incomeModelCache = null;
  v55ApplyModel();
}

// ==================== کمکی‌ها ====================
function v55Today() {
  const t = todayJalali();
  const p = parseJalaliParts(t) || [1400, 1, 1];
  return { date: t, ym: monthKeyFromDate(t), y: p[0], m: p[1], d: p[2], md: jalaliMonthDays(p[0], p[1]) };
}
function v55DateIn(ym, day) {
  const pr = String(ym).split('/').map(Number);
  return ym + '/' + pad2(Math.min(jalaliMonthDays(pr[0], pr[1]), Math.max(1, Number(day) || 1)));
}
function v55ShortDate(dateStr) {
  const p = parseJalaliParts(dateStr);
  return p ? toFa(p[2]) + ' ' + (JALALI_MONTHS[p[1] - 1] || '') : toFa(dateStr || '');
}
function v55ActiveCards() { return getOrderedCards(state.accounts.filter(a => !a.archived)); }
function v55CardOptions(selected) {
  const cards = v55ActiveCards();
  if (!cards.length) return '<option value="">ابتدا یک کارت بسازید</option>';
  return cards.map(a => '<option value="' + escapeHtml(a.name) + '"' + (a.name === selected ? ' selected' : '') + '>' + escapeHtml(a.name) + '</option>').join('');
}
function v55SetPills(groupId, val) {
  document.querySelectorAll('#' + groupId + ' .pill').forEach(p => p.classList.toggle('active', p.dataset.val === val));
}
function v55Int(id) { return parseInt(toEn((document.getElementById(id) || {}).value || ''), 10) || 0; }
function v55Kind() { return getIncomeModel().kind; }
function v55JsArg(s) { return escapeHtml(String(s == null ? '' : s)).replace(/'/g, "\\'"); }

// ==================== مدل درآمد ====================
const MODEL_DESCS = {
  project: 'برای کار پروژه‌ای: هر کار مبلغ خودش را دارد، تحویل می‌شود و طرف حساب جداگانه تسویه می‌کند (فریلنسر، تدوینگر، طراح، برنامه‌نویس…).',
  session: 'برای کار نوبتی در یک مجموعه: هر جلسه درصدی از قیمت یا دستمزد ثابت دارد، مشتری به مجموعه یا مستقیم به تو پول می‌دهد و دوره‌ای تسویه می‌کنید (ماساژ، مربی، مدرس، آرایشگر…).',
  finance: 'فقط مدیریت مالی شخصی: کارت‌ها، خرج و درآمد، اقساط، اشتراک‌ها، بودجه و گزارش؛ بخش کارفرما و کارها پنهان می‌شود.'
};
function defaultWorkMode() { return v55Kind() === 'project' ? 'pending' : 'all'; }
function v55ApplyModel() {
  applyModelUI();
  const kind = v55Kind();
  const fm = document.getElementById('filterWorkMode');
  if (fm) {
    if (kind !== 'project' && fm.value === 'pending') fm.value = 'all';
    if (kind === 'project' && fm.value === 'all' && !fm.dataset.userSet) fm.value = 'pending';
  }
  if (kind === 'finance') {
    setTasksSubTab('reminders');
    if (typeof activeView !== 'undefined' && activeView === 'clients') switchView('home');
  }
  v55PlaceReport();
}
// در حالت «فقط مالی» بخش گزارش از کیف پول به تب مستقل «گزارش» منتقل می‌شود
function v55PlaceReport() {
  const pane = document.getElementById('walletPaneReport');
  const host = document.getElementById('view-report');
  const wallet = document.getElementById('view-wallet');
  if (!pane || !host || !wallet) return;
  if (v55Kind() === 'finance') {
    if (pane.parentNode !== host) host.appendChild(pane);
    pane.style.display = '';
    if (activeWalletSubTab === 'report') setWalletSubTab('tx');
  } else {
    if (pane.parentNode !== wallet) {
      wallet.appendChild(pane);
      pane.style.display = activeWalletSubTab === 'report' ? '' : 'none';
    }
    if (activeView === 'report') switchView('wallet');
  }
}
function v55RenderReport() {
  renderWallet();
  renderDailyAllowanceCard();
}
function saveIncomeModel(patch) {
  const cur = v55RawModel() || { kind: getIncomeModel().kind, orgName: '', itemName: '' };
  const next = Object.assign({}, cur, patch);
  try { localStorage.setItem(INCOME_MODEL_KEY, JSON.stringify(next)); } catch (e) {}
  __incomeModelCache = null;
  queueCloudExtrasSync('appExtras', getAppExtrasObj());
  v55ApplyModel();
  _lastDropdownSig = '';
  renderAll();
  v55SyncSettings();
}
function setIncomeModelKind(kind) {
  if (!MODEL_PRESETS[kind]) return;
  saveIncomeModel({ kind: kind });
  showToast('مدل درآمد: ' + ({ project: 'پروژه‌ای', session: 'جلسه‌ای با سهم', finance: 'فقط مالی' })[kind]);
}
function saveModelLabels() {
  const org = normFa(((document.getElementById('cfgOrgName') || {}).value || '').trim()).slice(0, 20);
  const item = normFa(((document.getElementById('cfgItemName') || {}).value || '').trim()).slice(0, 20);
  saveIncomeModel({ orgName: org, itemName: item });
  showToast('نام‌ها ذخیره شد');
}
function v55SyncSettings() {
  const m = getIncomeModel();
  document.querySelectorAll('#modelSeg .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.val === m.kind));
  const d = document.getElementById('modelDesc'); if (d) d.textContent = MODEL_DESCS[m.kind];
  const o = document.getElementById('cfgOrgName'); if (o) { o.value = m.orgName; o.placeholder = MODEL_PRESETS[m.kind].org; }
  const i = document.getElementById('cfgItemName'); if (i) { i.value = m.itemName; i.placeholder = MODEL_PRESETS[m.kind].item; }
  const c = document.getElementById('learnRulesCount');
  if (c) { const n = Object.keys(getLearnedCatMap()).length; c.textContent = n ? toFa(n) + ' قانون از اصلاح‌های تو ساخته شده' : 'هنوز قانونی یاد گرفته نشده'; }
}
function openNewWorkByModel() {
  if (v55Kind() === 'session') openSessionSheet();
  else openActionForm('work');
}

// ==================== مدل جلسه‌ای: ثبت جلسه ====================
function openSessionSheet(clientId) {
  if (!state.clients.length) {
    showToast('اول یک ' + L('org') + ' بساز');
    openClientModal();
    return;
  }
  const sel = document.getElementById('ssOrg');
  sel.innerHTML = state.clients.map(c => '<option value="' + escapeHtml(c.id) + '">' + escapeHtml(c.name) + '</option>').join('');
  const pick = (clientId && state.clients.some(c => c.id === clientId)) ? clientId : (openSessionSheet.last && state.clients.some(c => c.id === openSessionSheet.last) ? openSessionSheet.last : state.clients[0].id);
  sel.value = pick;
  document.getElementById('ssCount').value = '1';
  document.getElementById('ssTip').value = '';
  document.getElementById('ssTipVia').value = 'me';
  document.getElementById('ssNote').value = '';
  document.getElementById('ssDate').value = todayJalali();
  document.getElementById('ssCard').innerHTML = v55CardOptions('');
  setSessionCollector('org', true);
  onSessionOrgChange();
  closeSheet('quickSheet');
  openSheet('sessionSheet');
}
function onSessionOrgChange() {
  const cid = document.getElementById('ssOrg').value;
  const plan = getClientPlan(cid);
  const mode = plan.mode === 'fixed' ? 'fixed' : 'percent';
  setSessionMode(mode, true);
  document.getElementById('ssPercent').value = plan.percent ? toFa(plan.percent) : '';
  if (plan.fee) setMoneyInput('ssFee', plan.fee); else document.getElementById('ssFee').value = '';
  const svcs = Array.isArray(plan.services) ? plan.services : [];
  document.getElementById('ssService').value = '';
  document.getElementById('ssServices').innerHTML = svcs.map((s, i) =>
    '<button type="button" class="v55-chip" data-i="' + i + '" onclick="pickSessionService(' + i + ')">' + escapeHtml(s.name) + (s.price ? ' <small>' + fmtCompact(s.price) + '</small>' : '') + '</button>'
  ).join('');
  if (svcs.length === 1) pickSessionService(0);
  else { document.getElementById('ssPrice').value = ''; updateSessionPreview(); }
}
function pickSessionService(i) {
  const plan = getClientPlan(document.getElementById('ssOrg').value);
  const s = (plan.services || [])[i];
  if (!s) return;
  document.getElementById('ssService').value = s.name;
  if (s.price) setMoneyInput('ssPrice', s.price);
  document.querySelectorAll('#ssServices .v55-chip').forEach(b => b.classList.toggle('active', Number(b.dataset.i) === i));
  updateSessionPreview();
}
function setSessionMode(mode, silent) {
  const m = mode === 'fixed' ? 'fixed' : 'percent';
  document.getElementById('ssMode').value = m;
  v55SetPills('ssModePills', m);
  document.getElementById('ssPercentWrap').style.display = m === 'percent' ? '' : 'none';
  document.getElementById('ssFeeWrap').style.display = m === 'fixed' ? '' : 'none';
  if (!silent) updateSessionPreview();
}
function setSessionCollector(who, silent) {
  const w = who === 'me' ? 'me' : 'org';
  document.getElementById('ssCollector').value = w;
  v55SetPills('ssCollectorPills', w);
  if (!silent) updateSessionPreview();
}
function v55SessionInput() {
  return {
    price: parseNum(document.getElementById('ssPrice').value),
    count: Math.max(1, v55Int('ssCount')),
    mode: document.getElementById('ssMode').value,
    percent: Math.min(100, v55Int('ssPercent')),
    fee: parseNum(document.getElementById('ssFee').value),
    collector: document.getElementById('ssCollector').value,
    tip: parseNum(document.getElementById('ssTip').value),
    tipVia: document.getElementById('ssTipVia').value
  };
}
function updateSessionPreview() {
  const o = v55SessionInput();
  const r = JibEngine.sessionCalc(o);
  const needCard = o.collector === 'me' || (o.tip > 0 && o.tipVia === 'me');
  document.getElementById('ssCardWrap').style.display = needCard ? '' : 'none';
  const box = document.getElementById('ssPreview');
  if (!r.share && !o.tip) { box.innerHTML = '<span class="v55-muted">قیمت و سهم را وارد کن تا حساب‌وکتاب را ببینی.</span>'; return; }
  const org = L('org');
  const lines = ['<div class="v55-pv-row"><span>درآمد تو</span><strong class="v55-pos">' + fmt(r.income) + ' ت</strong></div>'];
  if (r.orgCut > 0) lines.push('<div class="v55-pv-row"><span>سهم ' + escapeHtml(org) + '</span><span>' + fmt(r.orgCut) + ' ت</span></div>');
  if (r.cardIn > 0) lines.push('<div class="v55-pv-row"><span>به کارتت می‌آید</span><span>' + fmt(r.cardIn) + ' ت</span></div>');
  const bd = r.balanceDelta;
  lines.push('<div class="v55-pv-row"><span>اثر روی حساب با ' + escapeHtml(org) + '</span><strong class="' + (bd >= 0 ? 'v55-pos' : 'v55-neg') + '">' +
    (bd >= 0 ? fmt(bd) + ' ت طلب' : fmt(-bd) + ' ت بدهی تو') + '</strong></div>');
  if (r.liability > 0) lines.push('<div class="v55-muted" style="margin-top:4px;">از پولی که مشتری به تو داد، ' + fmt(r.liability) + ' ت سهم ' + escapeHtml(org) + ' است و جزو درآمدت حساب نمی‌شود.</div>');
  box.innerHTML = lines.join('');
}
function submitSession(e) {
  if (e) e.preventDefault();
  const cid = document.getElementById('ssOrg').value;
  const c = state.clients.find(x => x.id === cid);
  if (!c) return showToast(L('org') + ' را انتخاب کن');
  const o = v55SessionInput();
  if (o.mode === 'percent' && (!o.price || !o.percent)) return showToast('قیمت و درصد سهم را وارد کن');
  if (o.mode === 'fixed' && !o.fee) return showToast('دستمزد هر نوبت را وارد کن');
  if (o.mode === 'fixed' && o.collector === 'me' && !o.price) return showToast('وقتی مشتری مستقیم به خودت پرداخت کرده، قیمت کل خدمت را هم وارد کن');
  const date = normalizeDateStr(document.getElementById('ssDate').value, true);
  if (!date) return showToast('تاریخ معتبر نیست (مثلاً ۱۴۰۵/۰۹/۱۵)');
  const r = JibEngine.sessionCalc(o);
  const needCard = r.payAmount > 0 || (o.tip > 0 && o.tipVia === 'me');
  const card = document.getElementById('ssCard').value;
  if (needCard && !card) return showToast('کارت واریز را انتخاب کن');

  // سهم و درصد آخر برای دفعه بعد همین مجموعه بماند
  const plan = getClientPlan(cid);
  if (plan.mode !== o.mode || (o.mode === 'percent' && plan.percent !== o.percent) || (o.mode === 'fixed' && plan.fee !== o.fee)) {
    plan.mode = o.mode;
    if (o.mode === 'percent') plan.percent = o.percent; else plan.fee = o.fee;
    saveClientPlan(cid, plan);
  }
  openSessionSheet.last = cid;

  const service = document.getElementById('ssService').value || L('item');
  const title = service + (r.count > 1 ? ' ×' + toFa(r.count) : '');
  const userNote = (document.getElementById('ssNote').value || '').trim();
  const shareTxt = o.mode === 'percent' ? (toFa(o.percent) + '٪ از ' + fmt(o.price)) : ('ثابت ' + fmt(o.fee));
  const noteParts = ['سهم ' + shareTxt];
  if (r.payAmount > 0) noteParts.push('مشتری مستقیم پرداخت کرد');
  if (o.tip > 0) noteParts.push('انعام ' + fmt(o.tip) + (o.tipVia === 'org' ? ' (از ' + L('org') + ')' : ' (مستقیم)'));
  if (userNote) noteParts.push(userNote);

  const wid = genId('wk');
  const link = {};
  if (r.payAmount > 0) {
    link.pay = genId('pay');
    const liab = getSessionLiab();
    liab[link.pay] = r.liability;
    saveSessionLiab(liab);
  }
  if (o.tip > 0 && o.tipVia === 'me') link.tip = genId('tx');
  if (link.pay || link.tip) { const lk = getSessionLinks(); lk[wid] = link; saveSessionLinks(lk); }

  enqueueOp('addWorkItem', {
    id: wid, date: date, client: c.name, type: 'جلسه', title: title, qty: r.count,
    status: 'انجام شده', amount: r.workAmount, dueDate: '', notes: noteParts.join('، ')
  }, '');
  if (link.pay) {
    enqueueOp('addPayment', {
      id: link.pay, date: date, client: c.name, linkedTxId: genId('tx'), amount: r.payAmount,
      toAccount: card, method: 'دریافت مستقیم از مشتری', notes: 'پرداخت مستقیم مشتری، ' + title
    }, '');
  }
  if (link.tip) {
    enqueueOp('addTransaction', {
      id: link.tip, date: date, type: 'درآمد', category: 'انعام', fromAccount: '', toAccount: card,
      client: c.name, amount: o.tip, notes: 'انعام، ' + title
    }, '');
  }
  closeSheet('sessionSheet');
  showToast(L('item') + ' ثبت شد، درآمد تو ' + fmt(r.income) + ' ت');
}

// پاکسازی داده‌های جانبی هنگام حذف کارفرما
function cleanupClientV55Data(clientId, wIds, pIds) {
  const plans = getClientPlans();
  if (plans[clientId]) { delete plans[clientId]; v55SetObj(CLIENT_PLANS_KEY, plans); }
  const wSet = new Set(wIds || []);
  const pSet = new Set(pIds || []);
  const links = getSessionLinks();
  let lCh = false;
  Object.keys(links).forEach(k => { if (wSet.has(k)) { delete links[k]; lCh = true; } });
  if (lCh) saveSessionLinks(links);
  const liab = getSessionLiab();
  let bCh = false;
  Object.keys(liab).forEach(k => { if (pSet.has(k)) { delete liab[k]; bCh = true; } });
  if (bCh) saveSessionLiab(liab);
}
// پاکسازی جلساتی که کاربر روی همین دستگاه حذف کرده ولی قبل از ۵ ثانیه صفحه را بسته است.
// v58: فقط شناسه‌های علامت‌خورده روی همین دستگاه؛ لینک‌هایی که از دستگاه دیگر رسیده‌اند هرگز باعث حذف پرداخت نمی‌شوند
let __v57OrphanBusy = false;
function reconcileOrphanSessionLinks() {
  if (__v57OrphanBusy || !isTxDataReady()) return;
  const pend = getPendingSessionDel();
  if (!pend.length) return;
  const links = getSessionLinks();
  const wSet = new Set((state.workItems || []).map(w => w.id));
  const pendingUndo = new Set((offlineQueue || []).filter(op => op.undoUntil && op.undoUntil > Date.now() && op.action === 'deleteWorkItem').map(op => op.payload && op.payload.id));
  const toClean = [];
  const keep = [];
  pend.forEach(wid => {
    if (pendingUndo.has(wid)) { keep.push(wid); return; }
    if (wSet.has(wid) || !links[wid]) return;
    toClean.push(links[wid] || {});
    delete links[wid];
  });
  setPendingSessionDel(keep);
  if (!toClean.length) return;
  __v57OrphanBusy = true;
  try {
    saveSessionLinks(links);
    toClean.forEach(lk => {
      if (lk.pay && state.payments.some(p => p.id === lk.pay)) enqueueOp('deletePayment', { id: lk.pay }, '');
      if (lk.pay) { const lb = getSessionLiab(); if (lb[lk.pay] != null) { delete lb[lk.pay]; saveSessionLiab(lb); } }
      if (lk.tip && state.transactions.some(t => t.id === lk.tip)) enqueueOp('deleteTransaction', { id: lk.tip }, '');
    });
  } finally {
    __v57OrphanBusy = false;
  }
}

// حذف جلسه: بعد از پایان مهلت «برگرداندن»، پرداخت مستقیم و انعامِ متصل هم حذف شوند
const _v55HandleDeleteWork = handleDeleteWork;
// v58: فقط کارهایی که روی همین دستگاه حذف شده‌اند برای پاکسازی پرداخت/انعام علامت می‌خورند (کلید محلی، همگام نمی‌شود)
const PENDING_SESSION_DEL_KEY = 'cutkif_pending_session_del_v1';
function getPendingSessionDel() { try { const a = JSON.parse(localStorage.getItem(PENDING_SESSION_DEL_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
function setPendingSessionDel(arr) { try { if (arr.length) localStorage.setItem(PENDING_SESSION_DEL_KEY, JSON.stringify(arr)); else localStorage.removeItem(PENDING_SESSION_DEL_KEY); } catch (e) {} }
function markPendingSessionDel(id, on) {
  const arr = getPendingSessionDel().filter(x => x !== id);
  if (on) arr.push(id);
  setPendingSessionDel(arr);
}
handleDeleteWork = function (id) {
  _v55HandleDeleteWork.apply(this, arguments);
  const lk = getSessionLinks()[id];
  if (!lk) return;
  markPendingSessionDel(id, true);
  setTimeout(() => {
    if (state.workItems.some(w => w.id === id)) { markPendingSessionDel(id, false); return; }
    markPendingSessionDel(id, false);
    const links = getSessionLinks(); delete links[id]; saveSessionLinks(links);
    let n = 0;
    if (lk.pay && state.payments.some(p => p.id === lk.pay)) { enqueueOp('deletePayment', { id: lk.pay }, ''); n++; }
    if (lk.pay) { const lb = getSessionLiab(); if (lb[lk.pay] != null) { delete lb[lk.pay]; saveSessionLiab(lb); } }
    if (lk.tip && state.transactions.some(t => t.id === lk.tip)) { enqueueOp('deleteTransaction', { id: lk.tip }, ''); n++; }
    if (n) showToast('پرداخت/انعام متصل به این ' + L('item') + ' هم حذف شد');
  }, 5600);
};

// ==================== دستمزد، خدمات و قرارداد ماهانه ====================
function openOrgPlanSheet(clientId, focusMonthly) {
  const c = state.clients.find(x => x.id === clientId);
  if (!c) return;
  const plan = getClientPlan(clientId);
  document.getElementById('opClientId').value = clientId;
  const showShare = !focusMonthly && v55Kind() === 'session';
  document.getElementById('opShareBlock').style.display = showShare ? '' : 'none';
  document.getElementById('opTitle').textContent = (focusMonthly ? 'قرارداد ماهانه' : 'دستمزد و خدمات') + ' — ' + c.name;
  setOrgPlanMode(plan.mode === 'fixed' ? 'fixed' : 'percent');
  document.getElementById('opPercent').value = plan.percent ? toFa(plan.percent) : '';
  if (plan.fee) setMoneyInput('opFee', plan.fee); else document.getElementById('opFee').value = '';
  const box = document.getElementById('opServices');
  box.innerHTML = '';
  (plan.services || []).forEach(s => addOrgServiceRow(s.name, s.price));
  if (!(plan.services || []).length) addOrgServiceRow('', 0);
  if (plan.monthlyFee) setMoneyInput('opMonthlyFee', plan.monthlyFee); else document.getElementById('opMonthlyFee').value = '';
  document.getElementById('opMonthlyTitle').value = plan.monthlyTitle || '';
  const made = (plan.createdMonths || []).length;
  document.getElementById('opMonthlyInfo').textContent = plan.monthlyFee
    ? 'فعال از ' + formatMonthLabel(plan.monthlySince || monthKeyFromDate(todayJalali())) + (made ? '، ' + toFa(made) + ' ماه ثبت شده' : '')
    : '';
  openSheet('orgPlanSheet');
}
function setOrgPlanMode(mode) {
  const m = mode === 'fixed' ? 'fixed' : 'percent';
  document.getElementById('opMode').value = m;
  v55SetPills('opModePills', m);
  document.getElementById('opPercentWrap').style.display = m === 'percent' ? '' : 'none';
  document.getElementById('opFeeWrap').style.display = m === 'fixed' ? '' : 'none';
}
function addOrgServiceRow(name, price) {
  const row = document.createElement('div');
  row.className = 'v55-svc-row';
  row.innerHTML = '<input type="text" class="input v55-svc-name" placeholder="نام خدمت (مثلاً ماساژ ۶۰ دقیقه)" />' +
    '<input type="text" inputmode="numeric" class="input v55-svc-price" dir="ltr" placeholder="قیمت" oninput="formatMoneyInput(this)" />' +
    '<button type="button" class="mini-btn" onclick="this.parentNode.remove()" aria-label="حذف">×</button>';
  row.querySelector('.v55-svc-name').value = name || '';
  if (price) row.querySelector('.v55-svc-price').value = fmt(price);
  document.getElementById('opServices').appendChild(row);
}
function saveOrgPlan() {
  const cid = document.getElementById('opClientId').value;
  if (!state.clients.some(c => c.id === cid)) return closeSheet('orgPlanSheet');
  const plan = getClientPlan(cid);
  if (document.getElementById('opShareBlock').style.display !== 'none') {
    plan.mode = document.getElementById('opMode').value;
    plan.percent = Math.min(100, v55Int('opPercent'));
    plan.fee = parseNum(document.getElementById('opFee').value);
    plan.services = Array.prototype.map.call(document.querySelectorAll('#opServices .v55-svc-row'), r => ({
      name: normFa(r.querySelector('.v55-svc-name').value.trim()).slice(0, 40),
      price: parseNum(r.querySelector('.v55-svc-price').value)
    })).filter(s => s.name);
  }
  const fee = parseNum(document.getElementById('opMonthlyFee').value);
  plan.monthlyTitle = normFa(document.getElementById('opMonthlyTitle').value.trim()).slice(0, 40);
  if (fee > 0) {
    if (!plan.monthlyFee || !plan.monthlySince) plan.monthlySince = monthKeyFromDate(todayJalali());
    plan.monthlyFee = fee;
  } else {
    plan.monthlyFee = 0;
    plan.monthlySince = '';
  }
  if (!Array.isArray(plan.createdMonths)) plan.createdMonths = [];
  saveClientPlan(cid, plan);
  closeSheet('orgPlanSheet');
  showToast('ذخیره شد');
  v55RunPackages();
}

// ساخت خودکار کارِ قرارداد ماهانه (حداکثر ۳ ماه عقب‌افتاده؛ شناسه ثابت تا تکراری نشود)
let __v55PkgBusy = false;
function v55RunPackages() {
  if (__v55PkgBusy || !isTxDataReady()) return;
  const plans = getClientPlans();
  const curM = monthKeyFromDate(todayJalali());
  let changed = false;
  __v55PkgBusy = true;
  try {
    Object.keys(plans).forEach(cid => {
      const p = plans[cid];
      const c = state.clients.find(x => x.id === cid);
      if (!c || !p || !(Number(p.monthlyFee) > 0) || !p.monthlySince) return;
      if (!Array.isArray(p.createdMonths)) p.createdMonths = [];
      let first = prevMonthKey(prevMonthKey(curM));
      if (p.monthlySince > first) first = p.monthlySince;
      for (let ym = first, guard = 0; ym <= curM && guard < 4; ym = nextMonthKey(ym), guard++) {
        if (p.createdMonths.indexOf(ym) !== -1) continue;
        const wid = 'pkg_' + String(cid).replace(/[^\w-]/g, '') + '_' + ym.replace('/', '');
        if (!state.workItems.some(w => w.id === wid)) {
          enqueueOp('addWorkItem', {
            id: wid, date: ym + '/01', client: c.name, type: 'قرارداد ماهانه',
            title: (p.monthlyTitle || 'قرارداد ماهانه') + ' ' + formatMonthLabel(ym), qty: 1,
            status: 'انجام شده', amount: Number(p.monthlyFee), dueDate: '', notes: 'ثبت خودکار قرارداد ماهانه'
          }, '');
          showToast('قرارداد ماهانه ' + c.name + ' برای ' + formatMonthLabel(ym) + ' ثبت شد');
        }
        p.createdMonths.push(ym);
        p.createdMonths = p.createdMonths.slice(-24);
        changed = true;
      }
    });
    if (changed) v55SetObj(CLIENT_PLANS_KEY, plans);
  } finally {
    __v55PkgBusy = false;
  }
}

// ==================== پرداخت بدهی به مجموعه ====================
function settleDebtToOrg(clientId) {
  const c = state.clients.find(x => x.id === clientId);
  if (!c) return;
  const debt = Math.max(0, -(Number(c.balance) || 0));
  if (!debt) return showToast('بدهی‌ای به ' + c.name + ' نداری');
  document.getElementById('soClientId').value = clientId;
  document.getElementById('soInfo').textContent = 'سهم ' + L('org') + ' از پرداخت‌های مستقیم مشتری‌ها نزد توست: ' + fmt(debt) + ' تومان. با ثبت پرداخت، این مبلغ از کارتت کم می‌شود اما جزو خرج‌هایت حساب نمی‌شود.';
  setMoneyInput('soAmount', debt);
  document.getElementById('soCard').innerHTML = v55CardOptions('');
  openSheet('settleOrgSheet');
}
function submitSettleOrg(e) {
  if (e) e.preventDefault();
  const c = state.clients.find(x => x.id === document.getElementById('soClientId').value);
  if (!c) return closeSheet('settleOrgSheet');
  const amt = parseNum(document.getElementById('soAmount').value);
  const card = document.getElementById('soCard').value;
  if (!(amt > 0)) return showToast('مبلغ را وارد کن');
  if (!card) return showToast('کارت را انتخاب کن');
  const d = todayJalali();
  const settleWid = genId('wk');
  enqueueOp('addWorkItem', {
    id: settleWid, date: d, client: c.name, type: 'تسویه', title: 'پرداخت سهم ' + L('org'), qty: 1,
    status: 'انجام شده', amount: amt, dueDate: '', notes: 'پرداخت بدهی به ' + c.name + ' از ' + card
  }, '');
  enqueueOp('addTransaction', {
    id: genId('tx'), date: d, type: 'هزینه', category: 'سهم مجموعه', fromAccount: card, toAccount: '',
    client: c.name, amount: amt, notes: 'پرداخت سهم ' + c.name, refId: settleWid
  }, '');
  closeSheet('settleOrgSheet');
  showToast('پرداخت ' + fmt(amt) + ' ت به ' + c.name + ' ثبت شد');
}

// ==================== پیگیری طلب ====================
function v55UnpaidInfo(c) {
  const works = state.workItems
    .filter(w => w.client === c.name && (w.status === 'تحویل شده' || w.status === 'انجام شده') && w.date)
    .sort((a, b) => jalaliToApproxDays(a.date) - jalaliToApproxDays(b.date));
  let paidLeft = Number(c.paidTotal) || 0, count = 0, oldest = '';
  works.forEach(w => {
    if (paidLeft >= w.amount) { paidLeft -= w.amount; return; }
    paidLeft = 0;
    if (!oldest) oldest = w.date;
    count += Number(w.qty) || 1;
  });
  return { count: count, oldest: oldest };
}
function v55ReminderCard() {
  let pref = '';
  try { pref = localStorage.getItem(INV_CARD_KEY) || ''; } catch (e) {}
  const cards = state.accounts.filter(a => !a.archived && a.cardNumber);
  return cards.find(a => a.name === pref) || cards[0] || null;
}
function copyPaymentReminder(clientId) {
  const c = state.clients.find(x => x.id === clientId);
  if (!c) return;
  if (c.balance <= 0) return showToast('این ' + L('org') + ' بدهی ندارد');
  const u = v55UnpaidInfo(c);
  const card = v55ReminderCard();
  const msg = JibEngine.reminderText({
    orgName: c.name, amountTxt: fmt(c.balance), count: u.count, countTxt: toFa(u.count),
    itemLabel: L('item'), oldestTxt: u.oldest ? toFa(u.oldest) : '',
    cardLine: card ? ('شماره کارت (' + card.name + '): ' + card.cardNumber) : ''
  });
  if (navigator.share) {
    navigator.share({ text: msg }).catch(err => { if (!err || err.name !== 'AbortError') copyText(msg, 'متن یادآوری کپی شد'); });
  } else {
    copyText(msg, 'متن یادآوری کپی شد');
  }
}
function v55OverdueClients(minDays) {
  return state.clients
    .filter(c => c.balance > 0)
    .map(c => ({ c: c, days: computeClientAgingDays(c) }))
    .filter(x => x.days >= minDays)
    .sort((a, b) => b.days - a.days);
}
function renderReceivablesCard() {
  let box = document.getElementById('receivablesCard');
  const list = document.getElementById('clientsSubCards');
  if (!box && list) {
    box = document.createElement('div');
    box.id = 'receivablesCard';
    list.parentNode.insertBefore(box, list);
  }
  if (!box) return;
  const od = v55OverdueClients(15);
  if (!od.length || v55Kind() === 'finance') { box.innerHTML = ''; return; }
  const total = od.reduce((s, x) => s + x.c.balance, 0);
  box.innerHTML = '<div class="card v55-card v55-recv">' +
    '<div class="v55-card-head"><h3 class="sec-title" style="margin:0;">پیگیری طلب‌ها</h3><span class="v55-tag v55-tag-warn">' + maskAmt(fmt(total)) + ' ت</span></div>' +
    od.slice(0, 5).map(x => {
      const u = v55UnpaidInfo(x.c);
      return '<div class="v55-recv-row">' +
        '<div class="v55-recv-info"><strong>' + escapeHtml(x.c.name) + '</strong><span>' + maskAmt(fmt(x.c.balance)) + ' ت، ' + toFa(x.days) + ' روز' + (u.count ? '، ' + toFa(u.count) + ' ' + escapeHtml(L('item')) : '') + '</span></div>' +
        '<button type="button" class="mini-btn" onclick="copyPaymentReminder(\'' + v55JsArg(x.c.id) + '\')">یادآوری</button>' +
      '</div>';
    }).join('') +
    '<div class="v55-foot">طلب‌هایی که بیش از ۱۵ روز از قدیمی‌ترین کار تسویه‌نشده‌شان گذشته</div>' +
  '</div>';
}

// ==================== بودجه دسته‌ها ====================
function v55BudgetRows() {
  const budgets = getBudgets();
  const t = v55Today();
  const byCat = computeNetExpensesByCat(state.transactions.filter(x => monthKeyFromDate(x.date) === t.ym)).byCat;
  return Object.keys(budgets).filter(k => Number(budgets[k]) > 0).map(cat => {
    const spent = Math.round(byCat[cat] || 0);
    return { cat: cat, budget: Number(budgets[cat]), spent: spent, pace: JibEngine.budgetPace(spent, budgets[cat], t.d, t.md) };
  }).sort((a, b) => b.pace.ratio - a.pace.ratio);
}
function v55CatColor(cat) { return V54_CAT_COLORS[catKeyFor(cat, 'exp')] || V54_CAT_COLORS.other; }
function renderBudgetsInline() {
  const box = document.getElementById('walletBudgetsInline');
  if (!box) return;
  const rows = v55BudgetRows();
  if (!rows.length) {
    box.innerHTML = '<div class="card empty-state" style="padding:16px;">برای دسته‌های مهم (مثلاً خوراک یا خرید) سقف ماهانه بگذار تا Jib سرعت خرجت را با گذر ماه مقایسه کند و قبل از عبور هشدار بدهد.</div>';
    return;
  }
  box.innerHTML = rows.map(r => {
    const p = r.pace;
    const pct = Math.min(100, Math.round(p.ratio * 100));
    const col = p.status === 'over' ? 'var(--danger)' : (p.status === 'warn' ? 'var(--warn)' : 'var(--success)');
    let msg;
    if (p.status === 'over') msg = '<span style="color:var(--danger);">' + maskAmt(fmt(r.spent - r.budget)) + ' ت بیشتر از بودجه</span>';
    else if (p.status === 'warn') msg = '<span style="color:var(--warn);">' + toFa(Math.max(1, p.aheadPct)) + '٪ جلوتر از زمان، پیش‌بینی پایان ماه ' + maskAmt(fmtCompact(p.projected)) + '</span>';
    else msg = 'تا آخر ماه روزی ' + maskAmt(fmtCompact(p.perDayLeft)) + ' ت';
    return '<div class="card v55-budget" onclick="setTxFilterCategory(\'' + v55JsArg(r.cat) + '\')">' +
      '<div class="v55-budget-top"><span class="v55-dot" style="background:' + v55CatColor(r.cat) + ';"></span><strong>' + escapeHtml(r.cat) + '</strong>' +
        '<span class="v55-budget-amt">' + maskAmt(fmtCompact(r.spent)) + ' / ' + maskAmt(fmtCompact(r.budget)) + '</span></div>' +
      '<div class="v55-bar"><i style="width:' + pct + '%;background:' + col + ';"></i><b style="right:' + Math.round(p.timeRatio * 100) + '%;" title="امروز"></b></div>' +
      '<div class="v55-budget-msg">' + msg + '</div>' +
    '</div>';
  }).join('');
}
function openBudgetSheet() {
  const budgets = getBudgets();
  const t = v55Today();
  const avg = {};
  let ym = t.ym;
  for (let i = 0; i < 3; i++) {
    ym = prevMonthKey(ym);
    const key = ym;
    const bc = computeNetExpensesByCat(state.transactions.filter(x => monthKeyFromDate(x.date) === key)).byCat;
    Object.keys(bc).forEach(c => { avg[c] = (avg[c] || 0) + bc[c] / 3; });
  }
  const cats = getExpenseCats().filter(c => c !== 'قرض و دنگ' && c !== 'سهم مجموعه');
  Object.keys(budgets).forEach(c => { if (cats.indexOf(c) === -1) cats.push(c); });
  document.getElementById('budgetRows').innerHTML = cats.map((c, i) =>
    '<div class="v55-bg-row">' +
      '<div class="v55-bg-lbl"><span class="v55-dot" style="background:' + v55CatColor(c) + ';"></span>' + escapeHtml(c) +
        (avg[c] ? '<small>میانگین ' + fmtCompact(Math.round(avg[c])) + '</small>' : '') + '</div>' +
      '<input type="text" inputmode="numeric" class="input" dir="ltr" id="bg_' + i + '" data-cat="' + escapeHtml(c) + '" placeholder="بدون بودجه" oninput="formatMoneyInput(this)" value="' + (budgets[c] ? fmt(budgets[c]) : '') + '" />' +
    '</div>'
  ).join('');
  openSheet('budgetSheet');
}
function saveBudgetSheet() {
  const out = {};
  document.querySelectorAll('#budgetRows input[data-cat]').forEach(inp => {
    const v = parseNum(inp.value);
    if (v > 0) out[inp.getAttribute('data-cat')] = v;
  });
  v55SetObj(BUDGETS_KEY, out);
  closeSheet('budgetSheet');
  renderBudgetsInline();
  dirtyViews.home = true;
  showToast(Object.keys(out).length ? 'بودجه ' + toFa(Object.keys(out).length) + ' دسته ذخیره شد' : 'بودجه‌ها پاک شد');
}

// ==================== پیش‌بینی جریان نقدی ====================
let v55ForecastMode = 'fixed';
function setV55ForecastMode(mode) {
  v55ForecastMode = mode === 'trend' ? 'trend' : 'fixed';
  renderForecastCard();
}
// v58: خرج روزانه فرضی که خود کاربر وارد می‌کند (فقط روی همین دستگاه)؛ خالی = روند واقعی ۳۰ روز اخیر
const FC_DAILY_KEY = 'cutkif_fc_daily_v1';
const FC_MIN_DAYS = 10;
function getFcCustomDaily() { try { return Math.max(0, Number(localStorage.getItem(FC_DAILY_KEY)) || 0); } catch (e) { return 0; } }
function setFcCustomDaily(raw) {
  const v = parseNum(raw || '');
  try { if (v > 0) localStorage.setItem(FC_DAILY_KEY, String(v)); else localStorage.removeItem(FC_DAILY_KEY); } catch (e) {}
  renderForecastCard();
}
function v55ForecastData(modeOverride) {
  const mode = modeOverride || v55ForecastMode;
  const t = v55Today();
  const DAYS = 30;
  const curM = t.ym, nxtM = nextMonthKey(curM), prvM = prevMonthKey(curM);
  const events = [];
  const push = (date, amount, label, kind) => {
    const d = daysUntilJalali(date);
    if (d > DAYS || d < -60 || !amount) return;
    events.push({ day: Math.max(0, d), amount: amount, label: label, kind: kind, date: date, overdue: d < 0 });
  };
  getLockedBills().forEach(b => {
    const amt = Number(b.amount) || 0;
    if (amt <= 0) return;
    const start = b.startMonth || curM;
    [prvM, curM, nxtM].forEach(ym => {
      if (ym < start || isBillPaid(b, ym)) return;
      push(billDueDateFor(b, ym), -amt, b.title || 'قسط', 'bill');
    });
  });
  getSubs().filter(s => s.active !== false && !s.companyCovered).forEach(s => {
    const amt = subAmountToToman(s);
    if (amt <= 0) return;
    [curM, nxtM].forEach(ym => {
      if (subMonthEntry(s, ym)) return;
      const date = v55DateIn(ym, s.renewDay);
      if (daysUntilJalali(date) < 0) return;
      push(date, -amt, 'اشتراک ' + (s.title || ''), 'sub');
    });
  });
  getReminders().filter(r => !r.done && !remMergedIntoBill(r) && !r.linkedBillId && !r.linkedDebtId && Number(r.amount) > 0 && r.dueDate)
    .forEach(r => push(r.dueDate, -Number(r.amount), r.title || 'یادآور', 'rem'));
  getDebts().filter(d => !d.settled && d.type === 'owed_by_me' && d.dueDate && Number(d.amount) > 0)
    .forEach(d => push(d.dueDate, -Number(d.amount), 'بدهی به ' + d.person, 'debt'));
  const sal = getSalaryConfig();
  let payDate = '';
  if (sal && Number(sal.amount) > 0 && Number(sal.payDay) > 0) {
    [curM, nxtM].forEach(ym => {
      const date = v55DateIn(ym, sal.payDay);
      const d = daysUntilJalali(date);
      if (d >= 1 && d <= DAYS) { push(date, Number(sal.amount), 'حقوق', 'salary'); if (!payDate) payDate = date; }
    });
  }
  // خرج روزمره اختیاری با حذف خریدهای سنگین/پرت (تجهیزات، قسط، اشتراک، قرض و روزهای پرتِ بالای ۲.۵ برابر میانه)
  const recentDisc = state.transactions.filter(x => {
    const d = daysUntilJalali(x.date);
    return d <= 0 && d >= -30 && x.type === 'هزینه' &&
      x.category !== 'قسط و قبض' && x.category !== 'تجهیزات و کار' &&
      x.category !== 'قرض و دنگ' && x.category !== 'سهم مجموعه' &&
      String(x.category || '').indexOf('اشتراک') === -1 && companyCoveredAmount(x) < (Number(x.amount) || 0);
  });
  const byDay = {};
  recentDisc.forEach(x => { byDay[x.date] = (byDay[x.date] || 0) + Math.max(0, (Number(x.amount) || 0) - companyCoveredAmount(x)); });
  const dayVals = Object.values(byDay).filter(v => v > 0).sort((a, b) => a - b);
  let dailyTrend = 0;
  if (dayVals.length >= FC_MIN_DAYS) {
    const med = dayVals[Math.floor(dayVals.length / 2)];
    const cap = med * 2.5;
    const trimmedSum = dayVals.reduce((s, v) => s + Math.min(v, cap), 0);
    let span = 7;
    state.transactions.forEach(x => { const d = -daysUntilJalali(x.date); if (d > span && d <= 30) span = d; });
    dailyTrend = Math.round(trimmedSum / Math.max(7, Math.min(30, span)));
  }
  const customDaily = getFcCustomDaily();
  const daily = mode === 'trend' ? (customDaily || dailyTrend) : 0;
  const start = getActiveTotalBalance();
  const f = JibEngine.forecast(start, DAYS, daily, events);
  f.mode = mode;
  f.dailyTrend = dailyTrend;
  f.customDaily = customDaily;
  f.dataDays = dayVals.length;
  f.events = events.sort((a, b) => a.day - b.day);
  f.daily = daily;
  f.start = start;
  f.payDate = payDate;
  f.payDay = payDate ? daysUntilJalali(payDate) : -1;
  return f;
}
function v55ForecastSvg(series, W, H) {
  const n = series.length - 1;
  const minV = Math.min(0, Math.min.apply(null, series));
  const maxV = Math.max.apply(null, series.concat([1]));
  const rng = (maxV - minV) || 1;
  const X = i => Math.round((W - (i / n) * W) * 10) / 10;     // راست‌به‌چپ: امروز سمت راست
  const Y = v => Math.round((6 + (H - 12) * (1 - (v - minV) / rng)) * 10) / 10;
  const pts = series.map((v, i) => X(i) + ',' + Y(v)).join(' ');
  let minI = 0;
  series.forEach((v, i) => { if (v < series[minI]) minI = i; });
  const neg = series[minI] < 0;
  const col = neg ? 'var(--danger)' : 'var(--primary)';
  return '<svg class="v55-fc-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" width="100%" height="' + H + '">' +
    (minV < 0 ? '<line x1="0" x2="' + W + '" y1="' + Y(0) + '" y2="' + Y(0) + '" style="stroke:var(--danger);stroke-width:1;stroke-dasharray:4 3;opacity:.6;" />' : '') +
    '<polygon points="' + X(0) + ',' + H + ' ' + pts + ' ' + X(n) + ',' + H + '" style="fill:' + col + ';opacity:.12;" />' +
    '<polyline points="' + pts + '" style="fill:none;stroke:' + col + ';stroke-width:2;stroke-linejoin:round;" vector-effect="non-scaling-stroke" />' +
    '<circle cx="' + X(minI) + '" cy="' + Y(series[minI]) + '" r="3.5" style="fill:' + col + ';" />' +
  '</svg>';
}
function renderForecastCard() {
  const box = document.getElementById('forecastCard');
  if (!box) return;
  if (!state.accounts.some(a => !a.archived)) { box.innerHTML = ''; return; }
  const f = v55ForecastData();
  const t = v55Today();
  const dateAt = d => v55ShortDate(shiftJalaliDate(t.date, d));
  let alert = '';
  const noTrendData = f.mode === 'trend' && !f.customDaily && f.dataDays < FC_MIN_DAYS;
  if (noTrendData) {
    alert = '<div class="v55-alert v55-alert-warn">برای حدس خرج روزانه هنوز داده کافی نیست (' + toFa(f.dataDays) + ' از ' + toFa(FC_MIN_DAYS) + ' روز ثبت خرج در ۳۰ روز اخیر). تا آن موقع یک مبلغ روزانه فرضی وارد کن یا حالت «فقط تعهدات» را ببین.</div>';
  } else if (f.mode === 'trend' && f.firstNegDay >= 0) {
    alert = '<div class="v55-alert v55-alert-bad">اگر روزی حدود ' + maskAmt(fmtCompact(f.daily)) + ' ت خرج کنی، حدود ' + dateAt(f.firstNegDay) + ' موجودی تمام می‌شود' + (f.payDay > f.firstNegDay ? '؛ یعنی قبل از رسیدن حقوق.' : '.') + '</div>';
  } else if (f.firstNegDay >= 0) {
    alert = '<div class="v55-alert v55-alert-bad">حدود ' + dateAt(f.firstNegDay) + ' موجودی‌ات منفی می‌شود؛ کمترین مقدار ' + maskAmt(fmt(f.minBal)) + ' ت در ' + dateAt(f.minDay) + '. ' +
      (f.payDay > f.firstNegDay ? 'این قبل از رسیدن حقوق است.' : (f.mode === 'fixed' ? 'تعهدات قطعی بیشتر از موجودی فعلی است؛ طلب‌ها را پیگیری کن یا از کارت دیگر پوشش بده.' : 'خرج روزانه را کم کن یا طلب‌ها را پیگیری کن.')) + '</div>';
  } else if (f.minBal < f.daily * 3 && f.daily > 0) {
    alert = '<div class="v55-alert v55-alert-warn">کمترین موجودی پیش رو ' + maskAmt(fmt(f.minBal)) + ' ت در ' + dateAt(f.minDay) + ' است؛ حاشیه کمی داری.</div>';
  }
  const evHtml = f.events.slice(0, 6).map(ev =>
    '<div class="v55-ev"><span class="v55-ev-d">' + (ev.overdue ? 'عقب‌افتاده' : (ev.day === 0 ? 'امروز' : v55ShortDate(ev.date))) + '</span>' +
    '<span class="v55-ev-l">' + escapeHtml(ev.label) + '</span>' +
    '<strong class="' + (ev.amount > 0 ? 'v55-pos' : 'v55-neg') + '">' + maskAmt((ev.amount > 0 ? '+' : '−') + fmtCompact(Math.abs(ev.amount))) + '</strong></div>'
  ).join('');
  const dailyCtl = f.mode === 'trend'
    ? '<div class="v55-fc-daily"><span>خرج روزانه فرضی</span><input type="text" inputmode="numeric" class="input" dir="ltr" id="fcDailyInp" value="' + (f.customDaily ? fmt(f.customDaily) : '') + '" placeholder="' + (f.dailyTrend ? ('روند تو: ' + fmt(f.dailyTrend)) : 'مثلاً 500,000') + '" oninput="formatMoneyInput(this)" onchange="setFcCustomDaily(this.value)" />' +
      (f.customDaily ? '<button type="button" class="mini-btn" onclick="setFcCustomDaily(0)">روند واقعی</button>' : '') + '</div>'
    : '';
  const payLine = f.payDay > 0 ? '<div class="v55-fc-stat"><span>روز قبل از حقوق</span><strong>' + maskAmt(fmtCompact(f.series[f.payDay - 1])) + '</strong></div>' : '';
  box.innerHTML = '<div class="card v55-card">' +
    '<div class="v55-card-head"><h3 class="sec-title" style="margin:0;">پیش‌بینی ۳۰ روز آینده</h3><div class="pills" style="margin:0;"><button type="button" class="pill' + (f.mode === 'fixed' ? ' active' : '') + '" style="padding:3px 9px;font-size:11px;" onclick="setV55ForecastMode(\'fixed\')">فقط تعهدات قطعی</button><button type="button" class="pill' + (f.mode === 'trend' ? ' active' : '') + '" style="padding:3px 9px;font-size:11px;" onclick="setV55ForecastMode(\'trend\')">با روند روزمره</button></div></div>' +
    '<div class="v55-fc-stats">' +
      '<div class="v55-fc-stat"><span>امروز</span><strong>' + maskAmt(fmtCompact(f.start)) + '</strong></div>' +
      payLine +
      '<div class="v55-fc-stat"><span>کمترین</span><strong class="' + (f.minBal < 0 ? 'v55-neg' : '') + '">' + maskAmt(fmtCompact(f.minBal)) + '</strong></div>' +
      '<div class="v55-fc-stat"><span>۳۰ روز بعد</span><strong>' + maskAmt(fmtCompact(f.endBal)) + '</strong></div>' +
    '</div>' +
    dailyCtl +
    (isPrivacyOn ? '' : v55ForecastSvg(f.series, 320, 90)) +
    alert +
    (evHtml ? '<div class="v55-ev-list">' + evHtml + '</div>' : '') +
    '<div class="v55-foot">' + (f.mode === 'fixed'
      ? 'فقط تعهدات قطعی (اقساط، اشتراک‌های شخصی، بدهی‌های تاریخ‌دار، یادآورها و حقوق پایه) بدون حدس خرج روزانه'
      : (f.customDaily
          ? ('سناریو با خرج روزانه دلخواه ' + maskAmt(fmtCompact(f.daily)) + ' ت به‌علاوه تعهدات قطعی؛ این پیش‌بینی نیست، یک «اگر» است')
          : ('سناریو با روند خرج روزمره خودت ' + maskAmt(fmtCompact(f.daily)) + ' ت (میانه ۳۰ روز اخیر بدون خریدهای سنگین)؛ هرچه بیشتر ثبت کنی دقیق‌تر می‌شود'))) + '</div>' +
  '</div>';
}

// ==================== روند دارایی نقد ====================
function v55NetWorth(nMonths) {
  const curM = monthKeyFromDate(todayJalali());
  const months = [curM];
  while (months.length < nMonths) months.unshift(prevMonthKey(months[0]));
  const set = {};
  state.accounts.filter(a => !a.archived).forEach(a => { set[a.name] = true; });
  const deltas = {};
  let firstYm = curM;
  let futureNet = 0;
  state.transactions.forEach(x => {
    const ym = monthKeyFromDate(x.date);
    if (!ym) return;
    const amt = Number(x.amount) || 0;
    const d = (set[x.toAccount] ? amt : 0) - (set[x.fromAccount] ? amt : 0);
    if (ym > curM) { futureNet += d; return; }
    if (ym < firstYm) firstYm = ym;
    if (d) deltas[ym] = (deltas[ym] || 0) + d;
  });
  return { months: months, deltas: deltas, firstYm: firstYm, series: JibEngine.netWorthSeries(getActiveTotalBalance() - futureNet, months, deltas) };
}
function renderNetWorthCard() {
  const box = document.getElementById('netWorthCard');
  if (!box) return;
  const nw = v55NetWorth(6);
  const startIdx = Math.max(0, nw.months.indexOf(nw.firstYm));
  const months = nw.months.slice(startIdx), series = nw.series.slice(startIdx);
  if (months.length < 2) { box.innerHTML = ''; return; }
  const maxV = Math.max.apply(null, series.map(v => Math.abs(v)).concat([1]));
  const bars = months.map((ym, i) => {
    const v = series[i];
    const h = Math.max(4, Math.round(Math.abs(v) / maxV * 70));
    const mm = Number(ym.split('/')[1]);
    return '<div class="v55-nw-col"><span class="v55-nw-v">' + (isPrivacyOn ? '' : fmtCompact(v)) + '</span>' +
      '<i style="height:' + h + 'px;background:' + (v < 0 ? 'var(--danger)' : (i === months.length - 1 ? 'var(--primary)' : v54Soft('#4F7CFF', 0.45))) + ';"></i>' +
      '<span class="v55-nw-m">' + (JALALI_MONTHS[mm - 1] || '') + '</span></div>';
  }).join('');
  const change = series[series.length - 1] - series[0];
  box.innerHTML = '<div class="card v55-card">' +
    '<div class="v55-card-head"><h3 class="sec-title" style="margin:0;">روند دارایی نقد</h3><span class="v55-tag">تقریبی</span></div>' +
    '<div class="v55-nw">' + bars + '</div>' +
    '<div class="v55-foot">' + toFa(months.length) + ' ماه اخیر: <strong class="' + (change >= 0 ? 'v55-pos' : 'v55-neg') + '">' + maskAmt(fmtSigned(change)) + ' ت</strong>، موجودی پایان هر ماه از روی تراکنش‌های کارت‌های فعال</div>' +
  '</div>';
}

// ==================== مرور ماه ====================
function modelWorkStatBox(works, deliveredVids, pendingVids) {
  const kind = v55Kind();
  if (kind === 'session') {
    const ss = works.filter(w => w.type === 'جلسه');
    const n = ss.reduce((s, w) => s + (Number(w.qty) || 1), 0);
    const sum = ss.reduce((s, w) => s + (Number(w.amount) || 0), 0);
    return '<div class="ms-box"><div class="ms-lbl">' + escapeHtml(L('items')) + '</div><div class="ms-val">' + toFa(n) + ' <span style="font-size:11px;color:var(--muted);">(' + maskAmt(fmtCompact(sum)) + ')</span></div></div>';
  }
  if (kind === 'finance') {
    return '<div class="ms-box"><div class="ms-lbl">موجودی فعلی کارت‌ها</div><div class="ms-val">' + maskAmt(fmtCompact(getActiveTotalBalance())) + '</div></div>';
  }
  return '<div class="ms-box"><div class="ms-lbl">ویدیوهای تحویلی</div><div class="ms-val">' + toFa(deliveredVids) + ' <span style="font-size:11px;color:var(--muted);">(' + toFa(pendingVids) + ' در ادیت)</span></div></div>';
}
function v55Delta(cur, prev, invert) {
  if (!prev) return '';
  const pct = Math.round((cur - prev) / Math.abs(prev) * 100);
  if (!pct) return '<span class="v55-muted">بدون تغییر</span>';
  const good = invert ? pct < 0 : pct > 0;
  return '<span class="' + (good ? 'v55-pos' : 'v55-neg') + '">' + (pct > 0 ? '▲' : '▼') + toFa(Math.abs(pct)) + '٪</span>';
}
function monthReviewHtml(m) {
  if (!m) return '';
  const pm = prevMonthKey(m);
  const txOf = ym => state.transactions.filter(t => monthKeyFromDate(t.date) === ym);
  const cur = txOf(m), prv = txOf(pm);
  const inc = realIncomeOf(cur), pInc = realIncomeOf(prv);
  const ce = computeNetExpensesByCat(cur), pe = computeNetExpensesByCat(prv);
  const rows = [];
  rows.push('<div class="v55-rv-row"><span>درآمد</span><strong>' + maskAmt(fmt(inc)) + '</strong>' + v55Delta(inc, pInc) + '</div>');
  rows.push('<div class="v55-rv-row"><span>خرج</span><strong>' + maskAmt(fmt(ce.total)) + '</strong>' + v55Delta(ce.total, pe.total, true) + '</div>');
  const rate = inc > 0 ? Math.round((inc - ce.total) / inc * 100) : 0;
  if (inc > 0) rows.push('<div class="v55-rv-row"><span>نرخ پس‌انداز</span><strong class="' + (rate >= 0 ? 'v55-pos' : 'v55-neg') + '">' + toFa(rate) + '٪</strong><span></span></div>');
  const nw = v55NetWorth(13);
  if (nw.months.indexOf(m) !== -1 && m >= nw.firstYm) {
    const d = nw.deltas[m] || 0;
    rows.push('<div class="v55-rv-row"><span>تغییر دارایی نقد</span><strong class="' + (d >= 0 ? 'v55-pos' : 'v55-neg') + '">' + maskAmt(fmtSigned(d)) + '</strong><span></span></div>');
  }
  const top = Object.keys(ce.byCat).sort((a, b) => ce.byCat[b] - ce.byCat[a]).slice(0, 4);
  const catHtml = top.map(c =>
    '<div class="v55-rv-row"><span><i class="v55-dot" style="background:' + v55CatColor(c) + ';"></i>' + escapeHtml(c) + '</span><strong>' + maskAmt(fmtCompact(ce.byCat[c])) + '</strong>' + v55Delta(ce.byCat[c], pe.byCat[c] || 0, true) + '</div>'
  ).join('');
  const budgets = getBudgets();
  const bKeys = Object.keys(budgets).filter(k => budgets[k] > 0);
  let budgetHtml = '';
  if (bKeys.length) {
    const ok = bKeys.filter(k => (ce.byCat[k] || 0) <= budgets[k]).length;
    const over = bKeys.filter(k => (ce.byCat[k] || 0) > budgets[k]);
    budgetHtml = '<div class="v55-rv-sub">بودجه: ' + toFa(ok) + ' از ' + toFa(bKeys.length) + ' دسته در سقف ماند' +
      (over.length ? '، عبور: ' + over.map(escapeHtml).join('، ') : ' 👏') + '</div>';
  }
  let orgHtml = '';
  if (v55Kind() !== 'finance') {
    const by = {};
    state.workItems.filter(w => monthKeyFromDate(w.date) === m && (w.status === 'تحویل شده' || w.status === 'انجام شده') && w.type !== 'تسویه')
      .forEach(w => { const o = by[w.client] || (by[w.client] = { n: 0, sum: 0 }); o.n += Number(w.qty) || 1; o.sum += Number(w.amount) || 0; });
    const orgs = Object.keys(by).sort((a, b) => by[b].sum - by[a].sum).slice(0, 4);
    if (orgs.length) {
      orgHtml = '<div class="v55-rv-title">کارکرد به تفکیک ' + escapeHtml(L('org')) + '</div>' + orgs.map(o =>
        '<div class="v55-rv-row"><span>' + escapeHtml(o) + '</span><strong>' + maskAmt(fmtCompact(by[o].sum)) + '</strong><span class="v55-muted">' + toFa(by[o].n) + ' ' + escapeHtml(L('item')) + '</span></div>'
      ).join('');
    }
  }
  return '<div class="v55-review">' +
    '<div class="v55-rv-title">مرور ماه در برابر ' + escapeHtml(formatMonthLabel(pm)) + '</div>' + rows.join('') +
    (catHtml ? '<div class="v55-rv-title">بیشترین خرج‌ها</div>' + catHtml : '') +
    budgetHtml + orgHtml +
  '</div>';
}

// ==================== بینش‌های صفحه خانه ====================
function renderHomeInsights() {
  const box = document.getElementById('homeInsights');
  if (!box) return;
  if (!isTxDataReady()) { box.innerHTML = ''; return; }
  const items = [];
  // پیش‌بینی جریان نقدی فقط در تب گزارش نمایش داده می‌شود (نه در صفحه خانه)
  v55BudgetRows().filter(r => r.pace.status !== 'ok').slice(0, 2).forEach(r => {
    items.push({
      tone: r.pace.status === 'over' ? 'bad' : 'warn',
      text: 'بودجه ' + r.cat + ': ' + toFa(Math.round(r.pace.ratio * 100)) + '٪ خرج شده، ' + toFa(Math.round(r.pace.timeRatio * 100)) + '٪ ماه گذشته',
      js: "switchView('wallet'); setWalletSubTab('plan');"
    });
  });
  const kind = v55Kind();
  if (kind !== 'finance') {
    const od = v55OverdueClients(30);
    if (od.length) items.push({ tone: 'warn', text: toFa(od.length) + ' طلب بیش از ۳۰ روز: ' + maskAmt(fmtCompact(od.reduce((s, x) => s + x.c.balance, 0))) + ' ت', js: "switchView('clients');" });
  }
  if (kind === 'session') {
    const owe = state.clients.filter(c => c.balance < 0).reduce((s, c) => s - c.balance, 0);
    if (owe > 0) items.push({ tone: 'info', text: 'سهم ' + L('orgs') + ' نزد تو: ' + maskAmt(fmtCompact(owe)) + ' ت (جزو موجودی‌ات است، خرج نکن)', js: "switchView('clients');" });
  }
  box.innerHTML = items.slice(0, 3).map(it =>
    '<button type="button" class="v55-insight v55-in-' + it.tone + '" onclick="' + it.js + '"><span class="v55-in-dot"></span><span>' + escapeHtml(it.text) + '</span><span class="v55-in-go">←</span></button>'
  ).join('');
}

// ==================== کارت جلسه‌های امروز ====================
function renderSessionTodayCard() {
  const box = document.getElementById('sessionTodayCard');
  if (!box) return;
  if (v55Kind() !== 'session') { box.innerHTML = ''; return; }
  const t = v55Today();
  const ss = state.workItems.filter(w => w.type === 'جلسه' && w.status !== 'لغو شده');
  const sum = arr => arr.reduce((a, w) => ({ n: a.n + (Number(w.qty) || 1), amt: a.amt + (Number(w.amount) || 0) }), { n: 0, amt: 0 });
  const today = sum(ss.filter(w => w.date === t.date));
  const month = sum(ss.filter(w => monthKeyFromDate(w.date) === t.ym));
  box.innerHTML = '<div class="card v55-card v55-today">' +
    '<div class="v55-fc-stats">' +
      '<div class="v55-fc-stat"><span>' + escapeHtml(L('items')) + 'ی امروز</span><strong>' + toFa(today.n) + '</strong></div>' +
      '<div class="v55-fc-stat"><span>سهم امروز</span><strong>' + maskAmt(fmtCompact(today.amt)) + '</strong></div>' +
      '<div class="v55-fc-stat"><span>این ماه</span><strong>' + toFa(month.n) + '، ' + maskAmt(fmtCompact(month.amt)) + '</strong></div>' +
    '</div>' +
    '<button type="button" class="btn btn-primary btn-sm" style="margin-top:8px;" onclick="openSessionSheet()">+ ثبت ' + escapeHtml(L('item')) + '</button>' +
  '</div>';
}

// ==================== قوانین دسته‌بندی یادگرفته ====================
function openLearnRulesSheet() {
  renderLearnRules();
  openSheet('learnRulesSheet');
}
function renderLearnRules() {
  const m = getLearnedCatMap();
  const keys = Object.keys(m).sort((a, b) => a.localeCompare(b, 'fa'));
  const box = document.getElementById('learnRulesList');
  if (!box) return;
  box.innerHTML = keys.length ? keys.map(k =>
    '<div class="v55-rule"><span class="v55-rule-k">' + escapeHtml(k) + '</span><span class="v55-rule-arrow">←</span>' +
    '<span class="v55-rule-c"><i class="v55-dot" style="background:' + v55CatColor(m[k]) + ';"></i>' + escapeHtml(m[k]) + '</span>' +
    '<button type="button" class="mini-btn" onclick="removeLearnRule(\'' + v55JsArg(k) + '\')">حذف</button></div>'
  ).join('') : '<div class="card empty-state" style="padding:16px;">هنوز قانونی ساخته نشده. وقتی دسته پیشنهادی یک خرج را عوض کنی، اینجا اضافه می‌شود.</div>';
}
function removeLearnRule(key) {
  const m = getLearnedCatMap();
  if (!(key in m)) return;
  delete m[key];
  try { localStorage.setItem(VLEARN_KEY, JSON.stringify(m)); } catch (e) {}
  queueCloudExtrasSync('appExtras', getAppExtrasObj());
  renderLearnRules();
  v55SyncSettings();
  showToast('قانون «' + key + '» حذف شد');
}

// ==================== فیلتر پیش‌فرض کارها بر اساس مدل ====================
function renderWorkFilterChips(fClient, fMode, sortMode) {
  const modeNames = { pending: 'فقط در حال ادیت', overdue: 'فقط عقب‌افتاده', delivered: 'تحویل‌شده‌ها', all: 'همه کارها' };
  const def = defaultWorkMode();
  const chips = [];
  if (fClient) chips.push(['client', fClient]);
  if (fMode && fMode !== def) chips.push(['mode', modeNames[fMode] || fMode]);
  if (sortMode && sortMode !== 'deadline') chips.push(['sort', 'جدیدترین']);
  const box = document.getElementById('workActiveChips');
  if (box) box.innerHTML = chips.map(c => '<button type="button" class="achip" onclick="clearWorkFilterChip(\'' + c[0] + '\')">' + escapeHtml(c[1]) + ' <b>×</b></button>').join('') +
    (chips.length > 1 ? '<button type="button" class="achip clear-all" onclick="clearAllWorkFilters()">پیش‌فرض</button>' : '');
  const btn = document.getElementById('workFilterBtn');
  if (btn) btn.classList.toggle('has', chips.length > 0);
  const cnt = document.getElementById('workFilterCount');
  if (cnt) cnt.textContent = chips.length ? toFa(chips.length) : '';
  return chips.length;
}
function clearWorkFilterChip(k) {
  const map = { client: ['filterWorkClient', ''], mode: ['filterWorkMode', defaultWorkMode()], sort: ['sortWorkMode', 'deadline'] };
  const p = map[k]; if (!p) return;
  const el = document.getElementById(p[0]); if (el) el.value = p[1];
  resetWorkPage(); renderWorks();
}
function clearAllWorkFilters(withSearch) {
  [['filterWorkClient', ''], ['filterWorkMode', defaultWorkMode()], ['sortWorkMode', 'deadline']].forEach(p => { const el = document.getElementById(p[0]); if (el) el.value = p[1]; });
  if (withSearch) { const s = document.getElementById('searchWorks'); if (s) s.value = ''; }
  resetWorkPage(); renderWorks();
}

// ==================== اتصال به رندرهای موجود ====================
const _v55RenderHome = renderHome;
renderHome = function () {
  _v55RenderHome.apply(this, arguments);
  renderHomeInsights();
};
const _v55RenderClients = renderClients;
renderClients = function () {
  _v55RenderClients.apply(this, arguments);
  renderReceivablesCard();
};
const _v55RenderWorks = renderWorks;
renderWorks = function () {
  _v55RenderWorks.apply(this, arguments);
  renderSessionTodayCard();
  if (v55Kind() === 'session' && !state.workItems.length) {
    const box = document.getElementById('worksList');
    if (box) box.innerHTML = emptyStateHtml('task', 'هنوز ' + L('item') + 'ی ثبت نکردی.', '+ ثبت ' + L('item'), 'openSessionSheet()');
  }
};
const _v55RenderPlan = renderWalletPlanPane;
renderWalletPlanPane = function () {
  _v55RenderPlan.apply(this, arguments);
  renderBudgetsInline();
};
const _v55RenderAllowance = renderDailyAllowanceCard;
renderDailyAllowanceCard = function () {
  _v55RenderAllowance.apply(this, arguments);
  renderForecastCard();
  renderNetWorthCard();
};
const _v55RenderClientDetail = renderClientDetail;
renderClientDetail = function () {
  _v55RenderClientDetail.apply(this, arguments);
  const btn = document.getElementById('cdSettleDebtBtn');
  const c = state.clients.find(x => x.id === activeClientId);
  if (btn) btn.style.display = (c && c.balance < 0 && v55Kind() === 'session') ? '' : 'none';
};
const _v55SetTasksSubTab = setTasksSubTab;
setTasksSubTab = function (tab) {
  return _v55SetTasksSubTab.call(this, v55Kind() === 'finance' ? 'reminders' : tab);
};
const _v55PopulateGen = populateGeneralSettingsUI;
populateGeneralSettingsUI = function () {
  _v55PopulateGen.apply(this, arguments);
  v55SyncSettings();
};
const _v55RenderViewIfDirty = renderViewIfDirty;
renderViewIfDirty = function (v) {
  if (v === 'report') {
    if (dirtyViews.wallet || dirtyViews.report) { dirtyViews.wallet = false; dirtyViews.report = false; v55RenderReport(); }
    return;
  }
  return _v55RenderViewIfDirty.apply(this, arguments);
};
const _v55SwitchView = switchView;
switchView = function (v) {
  if (v === 'report' && v55Kind() !== 'finance') { _v55SwitchView.call(this, 'wallet'); setWalletSubTab('report'); return; }
  if (v === 'report') dirtyViews.report = true;
  return _v55SwitchView.apply(this, arguments);
};
const _v55SetWalletSubTab = setWalletSubTab;
setWalletSubTab = function (tab) {
  if (tab === 'report' && v55Kind() === 'finance') { switchView('report'); return; }
  _v55SetWalletSubTab.apply(this, arguments);
  if (v55Kind() === 'finance') { const p = document.getElementById('walletPaneReport'); if (p) p.style.display = ''; }
};
const _v55RenderAll = renderAll;
renderAll = function () {
  _v55RenderAll.apply(this, arguments);
  v55RunPackages();
  reconcileOrphanSessionLinks();
};
(function () {
  const fm = document.getElementById('filterWorkMode');
  if (fm) fm.addEventListener('change', () => { fm.dataset.userSet = '1'; });
})();

// اولین اجرا: app.js قبل از این فایل یک بار رندر کرده؛ با مدل و قابلیت‌های جدید دوباره رندر می‌شود
v55ApplyModel();
renderAll();
if (activeWalletSubTab === 'report') renderDailyAllowanceCard();
if (activeWalletSubTab === 'plan') renderBudgetsInline();
