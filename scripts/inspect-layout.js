/* Read-only expression for a browser page evaluation or DevTools console.
 * Reports candidates, not accessibility conformance. No page mutation. */
(() => {
  const viewport = window.innerWidth;
  const describe = el => ({
    tag: el.tagName.toLowerCase(),
    id: el.id || null,
    classes: typeof el.className === 'string' ? el.className : null
  });
  const outside = [], smallText = [], compactTargets = [];
  const elements = [...document.body.querySelectorAll('*')];
  for (const el of elements) {
    const rect = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    if (!el.getClientRects().length || style.display === 'none' ||
        style.visibility === 'hidden' || style.visibility === 'collapse' ||
        Number(style.opacity) === 0 || rect.width <= 0 || rect.height <= 0) continue;
    if ((rect.right > viewport + 1 || rect.left < -1) && outside.length < 30)
      outside.push({...describe(el), left: Math.round(rect.left), right: Math.round(rect.right)});
    const ownText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    const size = parseFloat(style.fontSize);
    if (ownText && size < 12 && smallText.length < 30)
      smallText.push({...describe(el), fontSize: size});
    if (el.matches('button,a[href],input:not([type="hidden"]),select,textarea,summary,[role="button"],[role="tab"]') &&
        !el.matches(':disabled,[aria-disabled="true"]') && (rect.width < 44 || rect.height < 44) && compactTargets.length < 30)
      compactTargets.push({...describe(el), width: Math.round(rect.width), height: Math.round(rect.height)});
  }
  return {
    viewport: {width: viewport, height: window.innerHeight},
    documentWidth: document.documentElement.scrollWidth,
    noPageOverflow: document.documentElement.scrollWidth <= viewport,
    outsideViewportCandidates: outside,
    textBelow12pxCandidates: smallText,
    targetsBelow44pxCandidates: compactTargets,
    note: 'Candidates require manual review: clipping, inherited visibility, inline links and expanded hit areas are not resolved. Each list is capped at 30; no text or form values collected.'
  };
})()
