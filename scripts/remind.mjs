// Al-Murshid — sends phone reminders (morning adhkar, evening adhkar, nightly self-review).
// Runs every 15 minutes from GitHub Actions. Needs the secret FIREBASE_SA (service-account JSON).
import admin from 'firebase-admin';

admin.initializeApp({credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SA))});
const db = admin.firestore(), fcm = admin.messaging();

/* ---- prayer times (same method as the app: Fajr 19°, Isha 17°, Shafi'i Asr) ---- */
const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
const fix = (a, b) => { a = a - b * Math.floor(a / b); return a < 0 ? a + b : a; };
function sunPos(jd) {
  const D = jd - 2451545, g = fix(357.529 + 0.98560028 * D, 360), q = fix(280.459 + 0.98564736 * D, 360);
  const L = fix(q + 1.915 * Math.sin(rad(g)) + 0.02 * Math.sin(rad(2 * g)), 360), e = 23.439 - 0.00000036 * D;
  const RA = fix(deg(Math.atan2(Math.cos(rad(e)) * Math.sin(rad(L)), Math.cos(rad(L)))) / 15, 24);
  return {decl: deg(Math.asin(Math.sin(rad(e)) * Math.sin(rad(L)))), eqt: q / 15 - RA};
}
function prayerTimes(y, m, d, lat, lng, tz) {
  if (m <= 2) { y--; m += 12; }
  const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
  const jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5 - lng / (15 * 24);
  const noon = t => fix(12 - sunPos(jd + t).eqt, 24);
  const at = (angle, t, ccw) => { const s = sunPos(jd + t), n = noon(t);
    const T = deg(Math.acos((-Math.sin(rad(angle)) - Math.sin(rad(s.decl)) * Math.sin(rad(lat))) / (Math.cos(rad(s.decl)) * Math.cos(rad(lat))))) / 15;
    return n + (ccw ? -T : T); };
  const asrAngle = t => { const s = sunPos(jd + t); return -deg(Math.atan(1 / (1 + Math.tan(rad(Math.abs(lat - s.decl)))))); };
  const raw = {fajr: at(19, 5 / 24, 1), sunrise: at(0.833, 6 / 24, 1), dhuhr: noon(12 / 24), asr: at(asrAngle(13 / 24), 13 / 24, 0), maghrib: at(0.833, 18 / 24, 0), isha: at(17, 18 / 24, 0)};
  const night = 24 - (raw.maghrib - raw.sunrise);
  if (!isFinite(raw.fajr)) raw.fajr = raw.sunrise - night / 7;
  if (!isFinite(raw.isha)) raw.isha = raw.maghrib + night / 7;
  const out = {}; for (const k in raw) out[k] = fix(raw[k] + tz - lng / 15, 24);
  // Morocco (Ministry of Habous tables): Maghrib is 5 minutes after the computed sunset
  if (lat >= 20.5 && lat <= 36.2 && lng >= -17.6 && lng <= -0.9) { out.maghrib += 5 / 60; out.dhuhr += 5 / 60; out.asr += 0.5 / 60; }
  return out;
}
/* local date, hour and UTC offset of a time zone */
function local(tzName, now) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {timeZone: tzName, hourCycle: 'h23',
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit'})
    .formatToParts(now).map(x => [x.type, x.value]));
  const y = +p.year, m = +p.month, d = +p.day, h = +p.hour + p.minute / 60 + p.second / 3600;
  const off = Math.round((Date.UTC(y, m - 1, d, +p.hour, +p.minute, +p.second) - now.getTime()) / 6e4) / 60;
  return {y, m, d, h, off, date: `${p.year}-${p.month}-${p.day}`};
}

function localOff(offMin, now) {
  const t = new Date(now.getTime() + offMin * 6e4), y = t.getUTCFullYear(), m = t.getUTCMonth() + 1, d = t.getUTCDate();
  const h = t.getUTCHours() + t.getUTCMinutes() / 60 + t.getUTCSeconds() / 3600, p = n => String(n).padStart(2, '0');
  return {y, m, d, h, off: offMin / 60, date: `${y}-${p(m)}-${p(d)}`};
}

const TXT = {
  sabah:    {ar: ['أذكار الصباح', 'حان وقت أذكار الصباح. أضئ هالتك لهذا اليوم ✦'], en: ['Morning adhkar', "It's time for the morning adhkar ✦"], fr: ['Adhkar du matin', "C'est l'heure des adhkar du matin ✦"], es: ['Adhkar de la mañana', 'Es la hora de los adhkar de la mañana ✦'], ru: ['Утренние азкары', 'Время утренних азкаров ✦']},
  masa:     {ar: ['أذكار المساء', 'حان وقت أذكار المساء ✦'], en: ['Evening adhkar', "It's time for the evening adhkar ✦"], fr: ['Adhkar du soir', "C'est l'heure des adhkar du soir ✦"], es: ['Adhkar de la tarde', 'Es la hora de los adhkar de la tarde ✦'], ru: ['Вечерние азкары', 'Время вечерних азкаров ✦']},
  hudur:    {ar: ['الحضور مع الله', '﴿وَهُوَ مَعَكُمْ أَيْنَمَا كُنتُمْ﴾ — توقّف لحظة واستحضر أن الله معك'], en: ['Presence with God', '“And He is with you wherever you are.” Pause and remember He is with you.'], fr: ['Présence avec Dieu', '« Et Il est avec vous où que vous soyez. » Arrêtez-vous un instant.'], es: ['Presencia con Dios', '«Y Él está con vosotros dondequiera que estéis.» Detente un momento.'], ru: ['Присутствие с Богом', '«Он с вами, где бы вы ни были». Остановитесь на миг.']},
  muhasaba: {ar: ['محاسبة اليوم', 'قبل النوم: سجّل يومك في التزكية، وحاسب نفسك.'], en: ['Daily self-review', 'Before sleep: log your day and review yourself.'], fr: ['Bilan du jour', 'Avant de dormir : enregistrez votre journée et faites votre bilan.'], es: ['Repaso del día', 'Antes de dormir: registra tu día y haz tu repaso.'], ru: ['Итог дня', 'Перед сном: отметьте день и подведите итог.']},
};
TXT.wird = {ar: ['ورد القرآن', 'لم تقرأ وردك من القرآن اليوم بعد. ولو ثمنًا واحدًا ✦'], en: ['Quran wird', "You haven't read your Quran wird today yet. Even one eighth ✦"], fr: ['Wird du Coran', "Vous n'avez pas encore lu votre wird du Coran aujourd'hui. Ne serait-ce qu'un huitième ✦"], es: ['Wird del Corán', 'Aún no has leído tu wird del Corán hoy. Aunque sea un octavo ✦'], ru: ['Вирд Корана', 'Вы ещё не прочитали сегодня свой вирд Корана. Хотя бы восьмую часть ✦'], ur: ['قرآن کا ورد', 'آج آپ نے ابھی قرآن کا ورد نہیں پڑھا۔ چاہے ایک ثمن ہی ✦']};
TXT.sabah.ur = ['صبح کے اذکار', 'صبح کے اذکار کا وقت ہو گیا ✦']; TXT.masa.ur = ['شام کے اذکار', 'شام کے اذکار کا وقت ہو گیا ✦'];
const TXT2 = {
  sabah: {ar: ['أذكار الصباح', 'لم تقرأ أذكار الصباح بعد. دقائق قليلة تحفظك يومك كله ✦'], en: ['Morning adhkar', "You haven't read the morning adhkar yet. A few minutes guard your whole day ✦"], fr: ['Adhkar du matin', "Vous n'avez pas encore lu les adhkar du matin. Quelques minutes protègent toute votre journée ✦"], es: ['Adhkar de la mañana', 'Aún no has leído los adhkar de la mañana. Unos minutos protegen todo tu día ✦'], ru: ['Утренние азкары', 'Вы ещё не прочитали утренние азкары. Несколько минут оберегают весь день ✦'], ur: ['صبح کے اذکار', 'آپ نے ابھی صبح کے اذکار نہیں پڑھے۔ چند منٹ پورے دن کی حفاظت ہیں ✦']},
  masa: {ar: ['أذكار المساء', 'لم تقرأ أذكار المساء بعد. لا يفوتك حصن ليلتك ✦'], en: ['Evening adhkar', "You haven't read the evening adhkar yet. Don't miss your night's protection ✦"], fr: ['Adhkar du soir', "Vous n'avez pas encore lu les adhkar du soir. Ne manquez pas la protection de votre nuit ✦"], es: ['Adhkar de la tarde', 'Aún no has leído los adhkar de la tarde. No pierdas la protección de tu noche ✦'], ru: ['Вечерние азкары', 'Вы ещё не прочитали вечерние азкары. Не упустите защиту на ночь ✦'], ur: ['شام کے اذکار', 'آپ نے ابھی شام کے اذکار نہیں پڑھے۔ رات کی حفاظت نہ چھوڑیں ✦']},
  wird: TXT.wird,
};
const URL_APP = 'https://dridrissihafdi-ship-it.github.io/almurshid/', URL_OLD = URL_APP;
/* the 200 questions (qa.json, published with the app): one after Fajr, one after Isha */
let QA = null;
for (const base of [URL_APP, URL_OLD]) { try { QA = await (await fetch(base + 'qa.json', {cache: 'no-store'})).json(); break; } catch (e) { console.warn('qa.json', base, e.message); } }
const QA_T = {ar: 'سؤال اليوم · الطريق إلى رضوان الله', en: 'Question of the day', fr: 'Question du jour', es: 'Pregunta del día', ru: 'Вопрос дня'};
const qaIdx = date => { const x = Date.parse(date + 'T00:00:00Z') / 864e5; const N = QA ? QA.qa.length : 200; return [(x * 2) % N, (x * 2 + 1) % N]; };

const now = new Date();
/* Firestore sometimes answers slowly or drops a request: try again before giving up */
async function retry(fn, label, tries = 4) {
  for (let i = 1; ; i++) {
    try { return await fn(); }
    catch (e) { if (i >= tries) throw e; console.warn(`${label}: attempt ${i} failed (${e.code || e.message}), retrying`); await new Promise(r => setTimeout(r, 4000 * i)); }
  }
}
const snap = await retry(() => db.collection('push').get(), 'read users');
let sent = 0, removed = 0;
for (const doc of snap.docs) {
  const u = doc.data();
  if (!u.token || !u.tz || !isFinite(u.lat) || !isFinite(u.lng)) continue;
  // the phone's own UTC offset wins: servers can carry outdated time-zone rules (Morocco moved to GMT)
  let L; try { L = Number.isFinite(u.off) ? localOff(u.off, now) : local(u.tz, now); } catch (e) { continue; }
  const pt = prayerTimes(L.y, L.m, L.d, u.lat, u.lng, L.off);
  const [bh, bm] = String(u.bed || '22:00').split(':').map(Number);
  const bed = (bh || 0) + (bm || 0) / 60;
  // the minutes after (or before) the prayer are the user's choice in the app (offs); the defaults are the old fixed ones
  const offs = u.offs || {}, om = (k, d) => (Number.isFinite(offs[k]) ? offs[k] : d) / 60;
  const sA = pt.fajr + om('sabah', 20), mA = pt.maghrib + om('masa', -15), wA = pt.isha + om('wird', 30);
  const win = {                                   // [from, to) in local hours
    sabah:    [sA, sA + 2.7],
    masa:     [mA, mA + 3.2],
    wird:     [wA, Math.min(wA + 3, 24)],
    muhasaba: [bed, bed + 2],
  };
  const on = u.on || {}, last = u.lastSent || {}, upd = {};
  const done = u.done && u.done.d === L.date ? u.done : {};
  for (const k of ['sabah', 'masa', 'wird', 'muhasaba']) {
    if (on[k] === false || last[k] === L.date) continue;
    if (k === 'wird' && (on.wird !== true || done.wird)) continue;   // the Quran reminder is off unless chosen, and silent once the wird is read
    const [a, b] = win[k];
    if (!(L.h >= a && L.h < b)) continue;
    const [title, body] = (TXT[k][u.lang] || TXT[k].ar);
    try {
      await fcm.send({token: u.token, data: {title, body, tag: 'murshid-' + k, url: URL_APP + (k === 'muhasaba' ? '#muhasaba' : '')},
        webpush: {headers: {TTL: '7200', Urgency: 'high'}}});
      upd['lastSent.' + k] = L.date; sent++;
    } catch (e) {
      const c = e.errorInfo && e.errorInfo.code || e.code || '';
      if (/registration-token-not-registered|invalid-registration-token|invalid-argument/.test(c)) {
        await doc.ref.update({token: admin.firestore.FieldValue.delete()}); removed++; break;
      }
      console.warn(doc.id, k, c);
    }
  }
  // a second reminder, an hour after the first, only if the deed is still not done (the app sends what is done today)
  if (u.again === true && u.token) {
    for (const k of ['sabah', 'masa', 'wird']) {
      const k2 = k + '2';
      if ((k === 'wird' ? on.wird !== true : on[k] === false) || last[k] !== L.date || last[k2] === L.date || done[k]) continue;
      const [a, b] = win[k];
      if (!(L.h >= a + 1 && L.h < b)) continue;
      const [title, body] = (TXT2[k][u.lang] || TXT2[k].ar);
      try {
        await fcm.send({token: u.token, data: {title, body, tag: 'murshid-' + k, url: URL_APP + (k === 'wird' ? '#quran' : '')}, webpush: {headers: {TTL: '3600', Urgency: 'high'}}});
        upd['lastSent.' + k2] = L.date; sent++;
      } catch (e) { console.warn(doc.id, k2, e.errorInfo && e.errorInfo.code || e.code || ''); }
    }
  }
  // question & answer: 15 min after Fajr and 30 min after Isha (on unless turned off)
  if (QA && on.qa !== false && u.token) {
    const [iM, iE] = qaIdx(L.date);
    for (const [k, a, b, n] of [['qa1', pt.fajr + 15 / 60, pt.fajr + 2, iM], ['qa2', pt.isha + 30 / 60, Math.min(pt.isha + 2.5, 24), iE]]) {
      if (last[k] === L.date || !(L.h >= a && L.h < b)) continue;
      const item = QA.qa[n]; if (!item) continue;
      try {
        await fcm.send({token: u.token, data: {title: QA_T[u.lang] || QA_T.ar, body: (QA.tr && QA.tr[u.lang] && QA.tr[u.lang].qa[n] || [item[1]])[0], tag: 'murshid-' + k, url: URL_APP + '#qa=' + n},
          webpush: {headers: {TTL: '7200', Urgency: 'high'}}});
        upd['lastSent.' + k] = L.date; sent++;
      } catch (e) { console.warn(doc.id, k, e.errorInfo && e.errorInfo.code || e.code || ''); }
    }
  }
  // scheduled retreats (khalwa / i'tikaf): start, each programme item on time, end
  if (Array.isArray(u.kh) && u.kh.length && u.token) {
    const nowL = Date.UTC(L.y, L.m - 1, L.d) + L.h * 3600e3;          // "local time" on a UTC scale
    const P = v => { const [d, t] = String(v || '').split('T'), [y, m, dd] = d.split('-').map(Number), [h, mi] = (t || '0:0').split(':').map(Number); return Date.UTC(y, m - 1, dd, h || 0, mi || 0); };
    const sentKh = new Set(u.khSent || []), add = [];
    const KT = {ar: ['خلوة', 'اعتكاف'], en: ['Retreat', 'I‘tikaf'], fr: ['Retraite', 'I‘tikaf'], es: ['Retiro', 'I‘tikaf'], ru: ['Уединение', 'Итикаф']};
    const KS = {ar: ['بدأت الآن. اقطع عنك كل شاغل، واستحضر أن الله يراك.', 'انتهت. تقبّل الله منك، وسجّل إتمامها في التطبيق.'], en: ['It begins now. Leave every distraction.', 'It has ended. May God accept it.'], fr: ['Elle commence. Laissez toute distraction.', 'Elle est terminée. Que Dieu l’accepte.'], es: ['Empieza ahora. Deja toda distracción.', 'Ha terminado. Que Dios lo acepte.'], ru: ['Начинается. Оставьте всё отвлекающее.', 'Завершено. Да примет Бог.']};
    for (const r of u.kh) {
      const st = P(r.s), en = P(r.e); if (!(en > st)) continue;
      const nm = (KT[u.lang] || KT.ar)[r.type === 'itikaf' ? 1 : 0], ms = KS[u.lang] || KS.ar;
      const ev = [{at: st, key: r.id + ':s', body: ms[0]}, {at: en, key: r.id + ':e', body: ms[1]}];
      const d0 = Date.UTC(new Date(st).getUTCFullYear(), new Date(st).getUTCMonth(), new Date(st).getUTCDate()), nd = Math.ceil((en - d0) / 864e5);
      (r.p || []).forEach((p, i) => { const [h, mi] = String(p.t || '').split(':').map(Number); if (!isFinite(h)) return;
        const days = +p.d ? [+p.d - 1] : Array.from({length: nd}, (_, k) => k);
        for (const k of days) { const at = d0 + k * 864e5 + (h * 60 + (mi || 0)) * 6e4; if (at >= st && at <= en) ev.push({at, key: r.id + ':' + i + ':' + k, body: p.x}); } });
      for (const e of ev) {
        if (nowL < e.at || nowL >= e.at + 15 * 6e4 || sentKh.has(e.key)) continue;
        const hh = new Date(e.at), tm = String(hh.getUTCHours()).padStart(2, '0') + ':' + String(hh.getUTCMinutes()).padStart(2, '0');
        try {
          await fcm.send({token: u.token, data: {title: nm + ' · ' + tm, body: String(e.body || '').slice(0, 180), tag: 'murshid-kh-' + e.key, url: URL_APP + '#khalwa'},
            webpush: {headers: {TTL: '900', Urgency: 'high'}}});
          add.push(e.key); sent++;
        } catch (x) { console.warn(doc.id, 'khalwa', x.errorInfo && x.errorInfo.code || x.code || ''); }
      }
    }
    if (add.length) upd.khSent = admin.firestore.FieldValue.arrayUnion(...add);
  }
  // "prepare for the meeting": about 10 minutes before each of the five prayers (only if turned on)
  if (on.khushu === true && u.token) {
    const PN = {ar: {fajr: 'الصبح', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء'}, en: {fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha'},
      fr: {fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha'}, es: {fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha'}, ru: {fajr: 'Фаджр', dhuhr: 'Зухр', asr: 'Аср', maghrib: 'Магриб', isha: 'Иша'}};
    const KT = {ar: ['تهيّأ للقاء', n => `اقترب وقت صلاة ${n}. توضّأ بحضور، وضع همومك جانبًا، فأنت مقبل على الله.`],
      en: ['Prepare for the meeting', n => `${n} is near. Make wudu with presence and set your worries aside: you are turning to Allah.`],
      fr: ['Se préparer à la rencontre', n => `La prière de ${n} approche. Faites vos ablutions avec présence et posez vos soucis : vous allez vers Dieu.`],
      es: ['Prepárate para el encuentro', n => `Se acerca la oración de ${n}. Haz la ablución con presencia y deja tus preocupaciones: vas hacia Dios.`],
      ru: ['Подготовиться к встрече', n => `Приближается молитва ${n}. Совершите омовение с присутствием сердца и отложите заботы: вы идёте к Богу.`]};
    const T = KT[u.lang] || KT.ar, N = PN[u.lang] || PN.ar;
    for (const k of ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha']) {
      const key = 'kh_' + k;
      if (last[key] === L.date || !(L.h >= pt[k] - 14 / 60 && L.h < pt[k] - 1 / 60)) continue;
      try {
        await fcm.send({token: u.token, data: {title: T[0], body: T[1](N[k]), tag: 'murshid-khushu', url: URL_APP + '#khushu'},
          webpush: {headers: {TTL: '900', Urgency: 'high'}}});
        upd['lastSent.' + key] = L.date; sent++;
      } catch (e) { console.warn(doc.id, 'khushu', e.errorInfo && e.errorInfo.code || e.code || ''); }
    }
  }
  // Ramadan (its days come from the app, after the seeker's own start-of-month setting): suhoor, the du'a before iftar, the odd nights, zakat al-fitr
  if (on.ramadan !== false && u.token && u.rmd && u.rmd.s && L.date >= u.rmd.s && L.date <= u.rmd.e) {
    const n = Math.round((Date.parse(L.date) - Date.parse(u.rmd.s)) / 864e5) + 1;
    const RT = {
      ar: {s: ['السحور', 'اقترب الفجر. تسحّروا فإن في السحور بركة، وجدّد نية صومك.'], i: ['الدعاء قبل الإفطار', 'دقائق على المغرب. للصائم عند فطره دعوة ما تُردّ، فادعُ الله.'], o: k => ['ليلة ' + k + ' من ليالي الوتر', 'الليلة تُتحرّى فيها ليلة القدر. أحيِها بالصلاة والقرآن والذكر، وقل: اللهم إنك عفو تحب العفو فاعف عني.'], z: ['زكاة الفطر', 'اقترب العيد. أخرج زكاة الفطر عنك وعمن تنفق عليهم قبل صلاة العيد.']},
      en: {s: ['Suhoor', 'Fajr is near. Take suhoor, for there is blessing in it, and renew your intention to fast.'], i: ['Du‘a before iftar', 'Maghrib is minutes away. The fasting person has a du‘a that is not rejected at iftar.'], o: k => ['Night ' + k + ', an odd night', 'Seek Laylat al-Qadr tonight with prayer, Quran and dhikr, and say: O Allah, You are Pardoning and love to pardon, so pardon me.'], z: ['Zakat al-Fitr', 'Eid is near. Give zakat al-fitr for yourself and your dependants before the Eid prayer.']},
      fr: {s: ['Suhour', 'L’aube approche. Prenez le suhour, il contient une bénédiction, et renouvelez l’intention de jeûner.'], i: ['Invocation avant l’iftar', 'Le Maghrib est dans quelques minutes. Le jeûneur a, à la rupture, une invocation qui n’est pas rejetée.'], o: k => ['Nuit ' + k + ', une nuit impaire', 'Recherchez cette nuit Laylat al-Qadr par la prière, le Coran et le dhikr, et dites : Ô Allah, Tu es Celui qui pardonne et Tu aimes le pardon, alors pardonne-moi.'], z: ['Zakat al-Fitr', 'L’Aïd approche. Versez la zakat al-fitr pour vous et ceux à votre charge avant la prière de l’Aïd.']},
      es: {s: ['Suhur', 'Se acerca el alba. Toma el suhur, que en él hay bendición, y renueva tu intención de ayunar.'], i: ['Súplica antes del iftar', 'Faltan minutos para el Maghrib. El que ayuna tiene al romper el ayuno una súplica que no se rechaza.'], o: k => ['Noche ' + k + ', una noche impar', 'Busca esta noche Laylat al-Qadr con oración, Corán y dhikr, y di: Oh Allah, Tú eres Perdonador y amas el perdón, perdóname.'], z: ['Zakat al-Fitr', 'Se acerca el Eid. Entrega la zakat al-fitr por ti y por quienes mantienes antes de la oración del Eid.']},
      ru: {s: ['Сухур', 'Приближается рассвет. Примите сухур, в нём благодать, и обновите намерение поста.'], i: ['Дуа перед ифтаром', 'До магриба несколько минут. У постящегося при разговении есть мольба, которая не отвергается.'], o: k => ['Ночь ' + k + ', нечётная ночь', 'Ищите этой ночью Ляйлят аль-Кадр молитвой, Кораном и зикром, говоря: О Аллах, Ты Прощающий и любишь прощать, прости меня.'], z: ['Закят аль-фитр', 'Приближается праздник. Выплатите закят аль-фитр за себя и иждивенцев до праздничной молитвы.']},
      ur: {s: ['سحری', 'فجر قریب ہے۔ سحری کرو کہ اس میں برکت ہے، اور روزے کی نیت تازہ کرو۔'], i: ['افطار سے پہلے دعا', 'مغرب میں چند منٹ باقی ہیں۔ روزہ دار کی افطار کے وقت کی دعا رد نہیں ہوتی۔'], o: k => ['طاق رات ' + k, 'آج رات لیلۃ القدر تلاش کرو: نماز، قرآن اور ذکر سے، اور کہو: اے اللہ! تو معاف کرنے والا ہے، معافی کو پسند کرتا ہے، مجھے معاف فرما۔'], z: ['صدقۂ فطر', 'عید قریب ہے۔ عید کی نماز سے پہلے اپنا اور اپنے زیرِ کفالت افراد کا صدقۂ فطر ادا کرو۔']}};
    const T = RT[u.lang] || RT.ar;
    const ev = [['rm_s', pt.fajr - 50 / 60, pt.fajr - 25 / 60, T.s, '#ramadan'], ['rm_i', pt.maghrib - 12 / 60, pt.maghrib - 1 / 60, T.i, '#ramadan']];
    if ([20, 22, 24, 26, 28].includes(n)) ev.push(['rm_o', pt.isha + 20 / 60, Math.min(pt.isha + 2.5, 24), T.o(n + 1), '#ramadan']);
    if (n >= 28 && last.rm_z !== u.rmd.s) ev.push(['rm_z', pt.asr, pt.maghrib - 20 / 60, T.z, '#ramadan', u.rmd.s]);
    for (const [k, a, b, [title, body], hash, val] of ev) {
      if ((val ? last[k] === val : last[k] === L.date) || !(L.h >= a && L.h < b)) continue;
      try {
        await fcm.send({token: u.token, data: {title, body, tag: 'murshid-' + k, url: URL_APP + hash}, webpush: {headers: {TTL: '1800', Urgency: 'high'}}});
        upd['lastSent.' + k] = val || L.date; sent++;
      } catch (e) { console.warn(doc.id, k, e.errorInfo && e.errorInfo.code || e.code || ''); }
    }
  }
  // hourly reminder of God's presence: on the hour, between the user's chosen hours (only if turned on)
  if (on.hudur === true) {
    const hh = v => { const [x, y] = String(v || '').split(':').map(Number); return isFinite(x) ? x + (y || 0) / 60 : NaN; };
    const H = Math.floor(L.h), mins = (L.h - H) * 60, key = L.date + ' ' + H;
    const from = isFinite(hh(u.hFrom)) ? hh(u.hFrom) : pt.fajr + 0.5, to = isFinite(hh(u.hTo)) ? hh(u.hTo) : bed;
    // inclusive of both ends; a range like 22:00 → 02:00 crosses midnight
    const awake = to >= from ? (H >= from && H <= to) : (H >= from || H <= to);
    if (mins < 15 && awake && last.hudur !== key && u.token) {
      const [title, body] = (TXT.hudur[u.lang] || TXT.hudur.ar);
      try {
        await fcm.send({token: u.token, data: {title, body, tag: 'murshid-hudur', url: URL_APP + '#hudur', image: URL_APP + 'maiya-wide.jpg'},
          webpush: {headers: {TTL: '900', Urgency: 'high'}}});
        upd['lastSent.hudur'] = key; sent++;
      } catch (e) { console.warn(doc.id, 'hudur', e.errorInfo && e.errorInfo.code || e.code || ''); }
    }
  }
  if (Object.keys(upd).length) await doc.ref.update(upd);
}
/* new letters in the mailbox (mail/{id}): a notification to the one it was written to, or to everyone for a letter to all */
try {
  const ms = await retry(() => db.collection('mail').where('pushed', '==', false).limit(200).get(), 'read mail');
  if (!ms.empty) {
    const tok = {}; snap.docs.forEach(d => { const u = d.data(); if (u.token) tok[d.id] = u; });
    const MT = {ar: ['رسالة من الإدارة', 'رسالة من مرشدك', 'رسالة جديدة'], en: ['A letter from the administration', 'A letter from your guide', 'A new letter'],
      fr: ['Un message de l’administration', 'Un message de votre guide', 'Un nouveau message'], es: ['Un mensaje de la administración', 'Un mensaje de tu guía', 'Un mensaje nuevo'],
      ru: ['Письмо от администрации', 'Письмо от вашего наставника', 'Новое письмо'], ur: ['انتظامیہ کا پیغام', 'آپ کے مرشد کا پیغام', 'نیا پیغام']};
    let n = 0;
    for (const m of ms.docs) {
      const x = m.data();
      await m.ref.update({pushed: true});                   // mark first, so a slow run never sends twice
      let to = x.to === 'all' ? Object.keys(tok) : tok[x.to] ? [x.to] : [];
      if (String(x.to).startsWith('g:')) {            // a guide's letter to all his seekers
        const ls = await db.collection('links').where('m', '==', String(x.to).slice(2)).get();
        to = ls.docs.map(d => d.id).filter(id => tok[id]);
      }
      for (const uid of to) {
        const u = tok[uid], T = MT[u.lang] || MT.ar, title = x.fr === 'a' ? T[0] : x.fr === 'm' ? T[1] : T[2] + (x.fn ? ' · ' + x.fn : '');
        try { await fcm.send({token: u.token, data: {title, body: String(x.text || '').slice(0, 160), tag: 'murshid-mail', url: URL_APP + '#/mail'},
          webpush: {headers: {TTL: '86400', Urgency: 'high'}}}); n++; } catch (e) {}
      }
    }
    console.log(`mail: ${ms.size} letters, ${n} notifications`);
  }
} catch (e) { console.warn('mail push', e.message); }
/* Friday morning: each guide gets one notification with the report of his seekers' week */
try {
  const now = new Date(), parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {timeZone: 'Africa/Casablanca', weekday: 'short', hour: '2-digit', hour12: false, year: 'numeric', month: '2-digit', day: '2-digit'}).formatToParts(now).map(p => [p.type, p.value]));
  const day = `${parts.year}-${parts.month}-${parts.day}`, hour = +parts.hour;
  if (parts.weekday === 'Fri' && hour >= 9) {
    const metaRef = db.collection('meta').doc('weekly'), meta = await metaRef.get();
    if (!meta.exists || meta.data().d !== day) {
      await metaRef.set({d: day});                     // once per Friday, even if a later run comes back here
      const tok = {}; snap.docs.forEach(d => { const u = d.data(); if (u.token) tok[d.id] = u; });
      const gs = await db.collection('murshids').get();
      const WT = {ar: ['تقرير الأسبوع', n => `${n[0]} سالك · ${n[1]} يحتاجون كلمة منك`], en: ['The report of the week', n => `${n[0]} seekers · ${n[1]} need a word from you`],
        fr: ['Le rapport de la semaine', n => `${n[0]} cheminants · ${n[1]} ont besoin d’un mot de vous`], es: ['El informe de la semana', n => `${n[0]} caminantes · ${n[1]} necesitan una palabra tuya`],
        ru: ['Отчёт недели', n => `Учеников: ${n[0]} · ждут вашего слова: ${n[1]}`], ur: ['ہفتے کی رپورٹ', n => `${n[0]} سالک · ${n[1]} کو آپ کی بات کی ضرورت ہے`]};
      let sent = 0;
      for (const g of gs.docs) {
        if (g.data().on === false || !tok[g.id]) continue;
        const ls = await db.collection('links').where('m', '==', g.id).get();
        if (ls.empty) continue;
        let need = 0;
        for (const l of ls.docs) {
          const st = await db.collection('state').doc(l.id).get(), s = st.exists ? st.data().s : null;
          const ago = st.exists && st.data().at ? (Date.now() - st.data().at.toMillis()) / 864e5 : 99;
          const d7 = (s && s.d7) || [], act = d7.filter(d => d[1] > 0 || d[2]).length, pr = d7.reduce((n, d) => n + d[1], 0);
          if (!s || ago >= 3 || act < 3 || pr < 18) need++;
        }
        const u = tok[g.id], T = WT[u.lang] || WT.ar;
        try { await fcm.send({token: u.token, data: {title: T[0], body: T[1]([ls.size, need]), tag: 'murshid-week', url: URL_APP + '#/mrsd'}, webpush: {headers: {TTL: '43200', Urgency: 'normal'}}}); sent++; } catch (e) {}
      }
      console.log(`weekly report: ${sent} guides notified`);
    }
  }
} catch (e) { console.warn('weekly report', e.message); }
/* a message the admin wrote in the app ("إشعار على هواتف المستعملين"): sent once to everyone with reminders on */
try {
  const main = (await db.doc('content/main').get()).data() || {}, P = main.push;
  const stRef = db.doc('content/pushState'), st = (await stRef.get()).data() || {};
  if (P && P.id && P.title && P.text && st.lastId !== P.id && Date.now() - (P.at || 0) < 24 * 3600e3) {
    await stRef.set({lastId: P.id, at: Date.now()});            // mark first, so a slow run never sends twice
    let n = 0;
    for (const doc of snap.docs) {
      const u = doc.data(); if (!u.token) continue;
      try { await fcm.send({token: u.token, data: {title: P.title, body: P.text, tag: 'murshid-admin-' + P.id, url: URL_APP},
        webpush: {headers: {TTL: '86400', Urgency: 'high'}}}); n++; } catch (e) {}
    }
    console.log(`admin message "${P.title}" sent to ${n}`);
  }
} catch (e) { console.warn('admin push', e.message); }
console.log(`users: ${snap.size} · sent: ${sent} · removed tokens: ${removed}`);
