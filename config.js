/**
 * LICENSE SERVER for the GST Billing app
 * --------------------------------------
 * Ye script aapki "Licenses" Google Sheet ke andar chalti hai.
 * Setup guide ka Step 4 dekhein. Sirf neeche ki 3 lines badalni hain.
 */
const CLIENT_ID    = '83347599748-n8p1cpr1klbjcsm1ub32f606ejqbj9of.apps.googleusercontent.com';   // config.js wala googleClientId
const ADMIN_EMAILS = ['sainim078@gmail.com'];              // admin page kholne wale Gmail
const DEMO_DAYS    = 30;                                    // config.js ke demoDays jaisa
const GRACE_DAYS   = 30;                                    // config.js ke graceDays jaisa

const PLAN_DAYS = { Demo: DEMO_DAYS, Monthly: 30, Quarterly: 90, Yearly: 365 };
const TZ = 'Asia/Kolkata';
const HEAD = ['Email', 'Business', 'Phone', 'Plan', 'Start', 'Expiry', 'Status', 'Notes', 'Created', 'Last Seen', 'Name'];

function doGet() {
  return out({ ok: true, service: 'license' });
}

function doPost(e) {
  let req;
  try { req = JSON.parse(e.postData.contents); } catch (x) { return out({ error: 'Bad request' }); }
  const email = verify(req.token);
  if (!email) return out({ error: 'Sign-in could not be verified. Please sign in again.' });
  try {
    if (req.action === 'check') return out(check(email, req));
    if (req.action === 'list')  { mustAdmin(email); return out({ clients: list() }); }
    if (req.action === 'save')  { mustAdmin(email); return out(save(req.client || {})); }
    return out({ error: 'Unknown action' });
  } catch (err) {
    return out({ error: String(err.message || err) });
  }
}

/* ---------- helpers ---------- */
function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function verify(token) {
  if (!token) return null;
  const r = UrlFetchApp.fetch('https://oauth2.googleapis.com/tokeninfo?access_token=' + encodeURIComponent(token), { muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) return null;
  const j = JSON.parse(r.getContentText());
  if (j.aud !== CLIENT_ID && j.azp !== CLIENT_ID) return null;
  if (!j.email || String(j.email_verified) === 'false') return null;
  return String(j.email).toLowerCase();
}
function mustAdmin(email) {
  if (ADMIN_EMAILS.map(function (a) { return a.toLowerCase(); }).indexOf(email) < 0) throw new Error('Not an admin account');
}
function sheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('Licenses');
  if (!sh) {
    sh = ss.insertSheet('Licenses');
    sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.getRange('A:K').setNumberFormat('@');
  }
  return sh;
}
function day(d) { return Utilities.formatDate(d || new Date(), TZ, 'yyyy-MM-dd'); }
function addDays(s, n) { const p = s.split('-').map(Number); return day(new Date(p[0], p[1] - 1, p[2] + n, 12)); }
function str(v) { return v instanceof Date ? day(v) : String(v == null ? '' : v); }
function rows(sh) {
  const n = sh.getLastRow();
  if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, HEAD.length).getValues().map(function (r, i) {
    return { row: i + 2, email: str(r[0]).toLowerCase(), business: str(r[1]), phone: str(r[2]), plan: str(r[3]), start: str(r[4]),
             expiry: str(r[5]), status: str(r[6]) || 'Active', notes: str(r[7]), created: str(r[8]), lastSeen: str(r[9]), name: str(r[10]) };
  });
}
function view(c) {
  const t = day(), grace = addDays(c.expiry, GRACE_DAYS);
  const st = c.status === 'Blocked' ? 'blocked' : t <= c.expiry ? 'active' : t <= grace ? 'grace' : 'expired';
  return { email: c.email, business: c.business, phone: c.phone, plan: c.plan, start: c.start, expiry: c.expiry, graceEnd: grace,
           blocked: c.status === 'Blocked', status: st, notes: c.notes, created: c.created, lastSeen: c.lastSeen, name: c.name };
}
function write(sh, c) {
  const vals = [[c.email, c.business, c.phone, c.plan, c.start, c.expiry, c.status, c.notes, c.created, c.lastSeen, c.name]];
  if (c.row) sh.getRange(c.row, 1, 1, HEAD.length).setValues(vals);
  else sh.appendRow(vals[0]);
}

/* ---------- actions ---------- */
function check(email, req) {
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const sh = sheet();
    let c = rows(sh).filter(function (r) { return r.email === email; })[0];
    const t = day();
    if (!c) {
      c = { email: email, business: req.business || '', phone: '', plan: 'Demo', start: t, expiry: addDays(t, DEMO_DAYS - 1),
            status: 'Active', notes: '', created: t, lastSeen: t, name: req.name || '' };
    } else {
      c.lastSeen = t;
      if (req.business && !c.business) c.business = req.business;
      if (req.name && !c.name) c.name = req.name;
    }
    write(sh, c);
    return view(c);
  } finally { lock.releaseLock(); }
}
function list() {
  return rows(sheet()).map(view);
}
function save(x) {
  const email = String(x.email || '').trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('Enter a valid email');
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const sh = sheet(), t = day();
    let c = rows(sh).filter(function (r) { return r.email === email; })[0];
    if (!c) c = { email: email, business: '', phone: '', plan: 'Demo', start: t, expiry: addDays(t, DEMO_DAYS - 1), status: 'Active', notes: '', created: t, lastSeen: '', name: '' };
    if (x.business !== undefined) c.business = String(x.business);
    if (x.phone !== undefined) c.phone = String(x.phone);
    if (x.notes !== undefined) c.notes = String(x.notes);
    if (x.status === 'Active' || x.status === 'Blocked') c.status = x.status;
    if (x.extend && PLAN_DAYS[x.plan]) {
      const from = c.expiry && c.expiry >= t ? addDays(c.expiry, 1) : t;
      c.plan = x.plan; c.start = from; c.expiry = addDays(from, PLAN_DAYS[x.plan] - 1);
    } else {
      if (x.plan) c.plan = String(x.plan);
      if (x.expiry && /^\d{4}-\d{2}-\d{2}$/.test(x.expiry)) c.expiry = x.expiry;
    }
    write(sh, c);
    return { client: view(c) };
  } finally { lock.releaseLock(); }
}
