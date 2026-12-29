/* Loaded in <head> before the page is drawn, so the dark theme does not flash white */
if(localStorage.getItem('fr.theme') === 'dark') document.documentElement.dataset.theme = 'dark';
function toggleTheme(){
  const dark = document.documentElement.dataset.theme !== 'dark';
  if(dark) document.documentElement.dataset.theme = 'dark'; else delete document.documentElement.dataset.theme;
  localStorage.setItem('fr.theme', dark ? 'dark' : 'light');
  return dark;
}
