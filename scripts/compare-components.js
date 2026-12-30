/* Read-only browser expression. Evaluate to obtain compareComponents, then call
 * it with selectors of the SAME semantic role. No text, values or URLs returned. */
(function compareComponents(selectors, tolerance = 1) {
  if (!Array.isArray(selectors) || selectors.length < 2 || selectors.length > 20)
    throw new TypeError('Provide 2–20 selectors for comparable components.');
  if (!Number.isFinite(tolerance) || tolerance < 0) throw new TypeError('Invalid tolerance.');
  const keys = ['fontFamily','fontSize','fontWeight','lineHeight','letterSpacing',
    'paddingTop','paddingRight','paddingBottom','paddingLeft','columnGap','rowGap'];
  const items = selectors.map(selector => {
    const matches = document.querySelectorAll(selector);
    if (matches.length !== 1) return {selector, status: 'ambiguous-or-missing', count: matches.length};
    const el = matches[0], style = getComputedStyle(el), box = el.getBoundingClientRect();
    if (!el.getClientRects().length || style.visibility !== 'visible' || Number(style.opacity) === 0)
      return {selector, status: 'not-visible'};
    const icon = el.querySelector('svg,img');
    const iconBox = icon?.getBoundingClientRect();
    return {selector, status: 'measured', width: box.width, height: box.height,
      iconWidth: iconBox?.width ?? null, iconHeight: iconBox?.height ?? null,
      styles: Object.fromEntries(keys.map(key => [key, style[key]]))};
  });
  const measured = items.filter(x => x.status === 'measured');
  const differences = [];
  if (measured.length === items.length) {
    const base = measured[0];
    for (const item of measured.slice(1)) {
      for (const key of ['height','iconWidth','iconHeight'])
        if ((base[key] === null) !== (item[key] === null) ||
            (base[key] !== null && Math.abs(base[key] - item[key]) > tolerance))
          differences.push({selector: item.selector, property: key, baseline: base[key], actual: item[key]});
      for (const key of keys) if (base.styles[key] !== item.styles[key])
        differences.push({selector: item.selector, property: key, baseline: base.styles[key], actual: item.styles[key]});
    }
  }
  return {items, differences, complete: measured.length === items.length,
    note: 'Differences require role and visual review. Width may vary with labels and is not compared. Visibility through ancestors, clipping and optical alignment are not resolved.'};
})
