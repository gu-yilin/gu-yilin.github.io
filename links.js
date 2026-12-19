// Keep the published portfolio's project links and each practice destination.
(() => {
  const ids = ['avatar-creator','window-of-the-mind','ingreed','cube','warroom-vr','ai-worldcafe','visual-odyssey','workshop-design','executive-facilitation'];
  const query = new URLSearchParams(location.search);
  const project = query.get('project'), section = query.get('section');
  const workHashes = ['#professional-cases','#creative-projects','#product-design','#presentation-insights','#interaction','#creative','#strategy','#all'];
  if (ids.includes(project)) location.replace(project + '.html');
  else if (['cv','contact'].includes(section)) location.replace(section + '.html');
  else if (workHashes.includes(location.hash)) location.replace('work.html' + location.hash);
  else if (['work','projects'].includes(section) || location.hash === '#projects') location.replace('work.html');
})();
