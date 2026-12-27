/* ---------- «أذكار الصباح والمساء»: one entry among the tools; inside, the two are apart, and the one of this hour comes first ---------- */
function viewAdhkarHub(){const h=dH(),pt=ptDay(),eve=h>=pt.maghrib||h<pt.fajr;
  const ids=eve?['adh_masa','adh_sabah']:['adh_sabah','adh_masa'];
  return `<section><p class="meta adk-n">${eve?'<span>وقت أذكار المساء الآن</span>':h<pt.dhuhr?'<span>وقت أذكار الصباح الآن</span>':'<span>أذكار الصباح بعد صلاة الفجر، وأذكار المساء بعد صلاة المغرب مباشرة.</span>'}</p>${toolsRows(ids)}</section>`}
VIEWS.adhkar=viewAdhkarHub;
