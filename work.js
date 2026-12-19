// A2 preview shortcuts now point at the first related project group.
// Native fragment links and browser history handle the rest of the gallery.
const workAliases = new Map([
  ['#creative', '#creative-projects'], ['#strategy', '#professional-cases'],
  ['#interaction', '#creative-projects'], ['#all', '#projects']
]);
function resolveWorkLink() {
  const target = workAliases.get(location.hash);
  if (target) location.replace(target);
}
resolveWorkLink();
window.addEventListener('hashchange', resolveWorkLink);
