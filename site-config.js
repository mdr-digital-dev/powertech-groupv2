/**
 * PowerTech Group – canonical URL constants
 * Single source of truth. HTML is already correct; this file is documentation.
 * Do NOT add runtime DOM rewriting here — it hides broken HTML.
 *
 * ANNOUNCEMENT drives the top announcement bar (rendered by announce.js).
 * To post a new announcement, change text/short/href. Set to null to hide the bar.
 * Changing text or href automatically re-shows it for visitors who dismissed the old one.
 */
var PTG = {
  LEAVE_REVIEW : 'https://g.page/r/CfpF4Kfs5e-NEBM/review',
  VIEW_ON_MAPS : 'https://www.google.com/maps/search/?api=1&query=Power+Tech+Group+of+Chicago+838+S+Arthur+Ave+Arlington+Heights+IL+60005',
  EMBED_URL    : 'https://maps.google.com/maps?q=838+S+Arthur+Ave,+Arlington+Heights,+IL+60005&t=m&z=15&ie=UTF8&iwloc=&output=embed',
  RATING       : 5.0,
  REVIEW_COUNT : 8,
  ANNOUNCEMENT : { label: 'New', text: 'PowerTech partners with Huntress for 24/7 log monitoring', short: '24/7 monitoring with Huntress', href: '/blog-huntress-24-7-log-monitoring-pci', theme: 'red' }
};
