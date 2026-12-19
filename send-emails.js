/* Illuminate email sender. GitHub runs this every hour (see .github/workflows/emails.yml).
   It reads learners' email settings from Firestore and sends:
   - a streak reminder around 6 PM local time if they haven't practiced today
   - a weekly progress report on Sunday evening (to the learner, and to a parent who confirmed)
   - a one-time confirmation email when a learner adds a parent's address
   Needs three GitHub secrets: FIREBASE_SERVICE_ACCOUNT, MAIL_USER, MAIL_PASS.
   Set DRY_RUN=1 to print what would be sent without sending anything. */
const DAILY_FROM = 18, DAILY_TO = 22;      // send the streak reminder between 6 PM and 10 PM local time
const WEEKLY_FROM = 17, WEEKLY_TO = 22;    // weekly report on Sunday between 5 PM and 10 PM
const DEFAULT_SITE = 'https://illuminate.illuminatewithwatt.workers.dev/';
let MOVED_SITE = '';
try { const s = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'settings.json'), 'utf8')); if (/^https:\/\//.test(s.siteUrl || '')) MOVED_SITE = s.siteUrl; } catch (e) {}

function local(tz, now = new Date()) {
  let parts;
  try { parts = new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hour12: false, weekday: 'short' }).formatToParts(now); }
  catch (e) { return local('America/Los_Angeles', now); }
  const g = t => (parts.find(p => p.type === t) || {}).value;
  return { date: `${g('year')}-${g('month')}-${g('day')}`, hour: +g('hour') % 24, weekday: g('weekday') };
}
const daysBetween = (a, b) => Math.round((Date.parse(b + 'T12:00:00Z') - Date.parse(a + 'T12:00:00Z')) / 864e5);
function mondayOf(date) { const d = new Date(date + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return d.toISOString().slice(0, 10); }
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Decide what one learner should get right now. Pure function, so it can be tested. */
function plan(d, now, flags) {
  const out = [], L = local(d.tz || 'America/Los_Angeles', now), site = MOVED_SITE || ((d.site && /^https:\/\//.test(d.site)) ? d.site : DEFAULT_SITE);
  if (!d.email || flags.unsub) return { out, L, site };
  const practicedToday = d.lastDay === L.date;
  const recent = d.lastDay && daysBetween(d.lastDay, L.date) <= 7;
  if (d.daily && !practicedToday && recent && L.hour >= DAILY_FROM && L.hour < DAILY_TO && d.sentDaily !== L.date)
    out.push({ kind: 'daily', to: d.email });
  const weekXp = d.week === mondayOf(L.date) ? (d.weekXp || 0) : 0;
  if (L.weekday === 'Sun' && L.hour >= WEEKLY_FROM && L.hour < WEEKLY_TO && d.sentWeekly !== L.date) {
    if (d.weekly) out.push({ kind: 'weekly', to: d.email, weekXp });
    if (d.parentEmail && flags.pconfirmed && !flags.punsub) out.push({ kind: 'parent', to: d.parentEmail, weekXp });
  }
  if (d.parentEmail && !flags.pconfirmed && !flags.punsub && d.pAsked !== d.parentEmail) out.push({ kind: 'pconfirm', to: d.parentEmail });
  return { out, L, site };
}

function shell(title, body, unsubUrl, site) {
  return `<!doctype html><html><body style="margin:0;background:#eef3fc;font-family:Arial,Helvetica,sans-serif;color:#13203d">
<div style="max-width:560px;margin:0 auto;padding:28px 18px"><div style="font:700 18px Arial;color:#1d5bd8;margin-bottom:14px"><img src="${site}icon-192.png" width="28" height="28" alt="" style="vertical-align:middle;border-radius:8px;margin-right:6px">Illuminate</div>
<div style="background:#fff;border-radius:18px;padding:26px 24px;border:1px solid #dbe4f5"><h1 style="font:400 30px Georgia,serif;margin:0 0 12px">${title}</h1>${body}</div>
<p style="font-size:12px;color:#5b6b8c;line-height:1.5;margin-top:16px">You’re getting this because of your Illuminate email settings. <a href="${unsubUrl}" style="color:#1d5bd8">Unsubscribe</a> with one click.</p></div></body></html>`;
}
const button = (href, text) => `<p style="margin:22px 0 4px"><a href="${href}" style="background:#1d5bd8;color:#fff;text-decoration:none;font-weight:700;padding:13px 22px;border-radius:12px;display:inline-block">${text}</a></p>`;

function compose(m, d, site) {
  const name = esc(d.name || 'there'), un = `${site}?unsub=${d.token}`, pun = `${site}?unsub=${d.ptoken}`;
  if (m.kind === 'daily') return {
    subject: d.streak > 1 ? `Keep your ${d.streak}-day streak alive` : 'Five minutes with Watt today?',
    html: shell(d.streak > 1 ? `Your ${d.streak}-day streak is waiting` : 'Time for a quick lesson',
      `<p style="font-size:16px;line-height:1.6">Hi ${name}! You haven’t practiced yet today. One short lesson keeps your streak going${d.streak > 1 ? ` at <b>${d.streak} days</b>` : ''}.</p>${d.focus ? `<p style="font-size:15px;line-height:1.6;color:#3a4a6b">${esc(String(d.focus).slice(0, 160))}</p>` : ''}${button(site, 'Start a lesson')}`, un, site),
    text: `Hi ${d.name || 'there'}! You haven't practiced yet today. One short lesson keeps your streak going.${d.focus ? ' ' + String(d.focus).slice(0, 160) : ''} ${site}\n\nUnsubscribe: ${un}` };
  const stats = `<table style="width:100%;border-collapse:collapse;margin:14px 0;font-size:15px">
<tr><td style="padding:10px;border-bottom:1px solid #e3e9f5">XP this week</td><td style="padding:10px;border-bottom:1px solid #e3e9f5;text-align:right"><b>${m.weekXp || 0}</b></td></tr>
<tr><td style="padding:10px;border-bottom:1px solid #e3e9f5">Current streak</td><td style="padding:10px;border-bottom:1px solid #e3e9f5;text-align:right"><b>${d.streak || 0} day${d.streak === 1 ? '' : 's'}</b></td></tr>
<tr><td style="padding:10px">Lessons completed (all time)</td><td style="padding:10px;text-align:right"><b>${(d.lessons || 0).toLocaleString('en-US')}</b></td></tr></table>`;
  if (m.kind === 'weekly') return {
    subject: `Your Illuminate week: ${m.weekXp || 0} XP`,
    html: shell('Your week on Illuminate', `<p style="font-size:16px;line-height:1.6">Hi ${name}, here’s how your week went.</p>${stats}${button(site, 'Keep learning')}`, un, site),
    text: `Your week on Illuminate: ${m.weekXp || 0} XP, ${d.streak || 0}-day streak, ${d.lessons || 0} lessons. ${site}\n\nUnsubscribe: ${un}` };
  if (m.kind === 'parent') return {
    subject: `${d.name || 'Your learner'}’s week on Illuminate`,
    html: shell(`${name}’s week on Illuminate`, `<p style="font-size:16px;line-height:1.6">Here’s ${name}’s weekly progress report.</p>${stats}<p style="font-size:14px;color:#5b6b8c;line-height:1.5">For more detail, ask ${name} for a parent access code (Profile › Parent access) and add it under Classes › Parents in your own free Illuminate account.</p>`, pun, site),
    text: `${d.name || 'Your learner'}'s week on Illuminate: ${m.weekXp || 0} XP, ${d.streak || 0}-day streak, ${d.lessons || 0} lessons.\n\nUnsubscribe: ${pun}` };
  if (m.kind === 'pconfirm') return {
    subject: `${d.name || 'A learner'} would like to send you weekly Illuminate reports`,
    html: shell('Get weekly progress reports?', `<p style="font-size:16px;line-height:1.6">${name} uses Illuminate, a learning site for high school courses, and added this email address to receive a short weekly progress report on Sunday evenings.</p><p style="font-size:16px;line-height:1.6">Nothing will be sent unless you confirm.</p>${button(`${site}?pconfirm=${d.ptoken}`, 'Yes, send me weekly reports')}<p style="font-size:14px;color:#5b6b8c">Didn’t expect this? Just ignore this email.</p>`, pun, site),
    text: `${d.name || 'A learner'} added this address to get weekly Illuminate progress reports. Confirm: ${site}?pconfirm=${d.ptoken}\nIgnore this email if you didn't expect it.\n\nNever email me: ${pun}` };
}

async function main() {
  const DRY = !!process.env.DRY_RUN;
  const admin = require('firebase-admin');
  admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
  const db = admin.firestore();
  const nodemailer = require('nodemailer');
  const tx = DRY ? null : nodemailer.createTransport({ service: 'gmail', auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS } });
  const from = `"${process.env.MAIL_FROM_NAME || 'Illuminate'}" <${process.env.MAIL_USER}>`;
  const exists = async (col, id) => !!id && (await db.collection(col).doc(String(id)).get()).exists;
  const snap = await db.collection('mail').get(); let sent = 0, cap = +(process.env.MAX_PER_RUN || 400);
  for (const doc of snap.docs) {
    const d = doc.data();
    const flags = { unsub: await exists('unsub', d.token), punsub: await exists('unsub', d.ptoken), pconfirmed: await exists('pconfirm', d.ptoken) };
    if (flags.unsub && (d.daily || d.weekly)) await doc.ref.update({ daily: false, weekly: false });
    const { out, L, site } = plan(d, new Date(), flags);
    const upd = {};
    for (const m of out) {
      if (sent >= cap) break;
      const c = compose(m, d, site);
      if (DRY) console.log(`[dry run] ${m.kind} → ${m.to}: ${c.subject}`);
      else { try { await tx.sendMail({ from, to: m.to, subject: c.subject, html: c.html, text: c.text, headers: { 'List-Unsubscribe': `<${site}?unsub=${m.kind === 'parent' || m.kind === 'pconfirm' ? d.ptoken : d.token}>` } }); }
             catch (e) { console.log(`Could not send ${m.kind} to one learner: ${e.message}`); continue; } }
      sent++;
      if (m.kind === 'daily') upd.sentDaily = L.date;
      if (m.kind === 'weekly' || m.kind === 'parent') upd.sentWeekly = L.date;
      if (m.kind === 'pconfirm') upd.pAsked = d.parentEmail;
    }
    if (Object.keys(upd).length && !DRY) await doc.ref.update(upd);
  }
  console.log(`Checked ${snap.size} learner(s), sent ${sent} email(s).`);
}
module.exports = { plan, compose, local, mondayOf };
if (require.main === module) main().catch(e => { console.error(e.message); process.exit(1); });
