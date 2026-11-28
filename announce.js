/**
 * PowerTech Group – top announcement bar
 * Reads PTG.ANNOUNCEMENT from site-config.js. Must be loaded synchronously
 * right after <body> (after site-config.js) so the bar is in the first paint
 * and causes no layout shift. If PTG.ANNOUNCEMENT is empty, nothing renders.
 */
(function () {
  var a = window.PTG && PTG.ANNOUNCEMENT;
  if (!a || !a.text || !a.href) return;

  // Dismissal is remembered per announcement: a new text or link shows again.
  var KEY = 'ptgAnnouncementDismissed';
  var sig = a.href + '|' + a.text;
  try { if (localStorage.getItem(KEY) === sig) return; } catch (e) { /* storage blocked: just show it */ }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var label = a.label ? '<strong class="announce-label">' + esc(a.label) + ':</strong> ' : '';
  var bar = document.createElement('div');
  bar.className = 'announce-bar announce-' + (a.theme === 'red' ? 'red' : 'navy');
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Announcement');
  bar.innerHTML =
    '<a class="announce-link" href="' + esc(a.href) + '">' +
      '<span class="announce-full">' + label + esc(a.text) +
        ' <span class="announce-more">' + esc(a.linkText || 'Read more') + ' &rarr;</span></span>' +
      '<span class="announce-short">' + label + esc(a.short || a.text) + ' &rarr;</span>' +
    '</a>' +
    '<button type="button" class="announce-close" aria-label="Dismiss announcement">&#10005;</button>';

  var root = document.documentElement;
  document.body.insertBefore(bar, document.body.firstChild);
  root.classList.add('has-announce');

  // The fixed navbar sits under the bar and slides up as the bar scrolls away.
  function sync() {
    var off = Math.max(0, bar.offsetHeight - window.scrollY);
    root.style.setProperty('--announce-offset', off + 'px');
  }
  window.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
  document.addEventListener('DOMContentLoaded', sync);

  bar.querySelector('.announce-close').addEventListener('click', function () {
    try { localStorage.setItem(KEY, sig); } catch (e) { /* storage blocked: hide for this page view only */ }
    window.removeEventListener('scroll', sync);
    window.removeEventListener('resize', sync);
    bar.remove();
    root.classList.remove('has-announce');
    root.style.removeProperty('--announce-offset');
  });
})();
