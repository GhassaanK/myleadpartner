/**
 * Runs before first paint so revealed content starts hidden instead of flashing.
 * Safety net: if the page script hasn't started after 6 seconds, the reveal effect is switched off
 * so all content shows. It only touches the <html> class, so React never sees a mismatch.
 */
export const revealBootScript = `(function(){try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('reveal-ready');setTimeout(function(){if(!window.__mlpMotion)d.classList.remove('reveal-ready')},6000)}}catch(e){}})();`;

/** First-load intro: runs before the page paints. Plays once per session, only when the visit starts on the homepage. See PageTransition. */
export const introBootScript = `(function(){try{var d=document.documentElement;window.addEventListener('mlp-calendly-ready',function(){window.__mlpCalReady=1});if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('mlp-intro')&&location.pathname==='/'){sessionStorage.setItem('mlp-intro','1');d.classList.add('pt-intro','pt-hold');setTimeout(function(){if(!window.__mlpPT)d.classList.remove('pt-intro','pt-hold')},6000)}}catch(e){}})();`;
