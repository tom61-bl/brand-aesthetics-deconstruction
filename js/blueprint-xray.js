/**
 * Deep Module: True On-Card Architectural SVG Blueprint X-Ray Engine
 *
 * Interface:
 *   - computeCornerGeometry(x, y, w, h, r): Pure G2 superellipse vs circular tangent math
 *   - evaluateConcentricity(rOuter, rInner, padding): Pure R_outer = R_inner + P math
 *   - mountBlueprintXRay(hostEl, getSpec): Live ResizeObserver + rAF SVG overlay over DOM specimen cards
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Pure geometry calculation comparing a standard compass circular corner arc
 * against a G2 continuous curvature superellipse (squircle) shoulder at top-right corner.
 */
export function computeCornerGeometry(x, y, w, h, radius) {
  const maxR = Math.max(0, Math.min(radius, w * 0.45, h * 0.45));
  if (maxR < 2) {
    return {
      r: maxR,
      hasCurve: false,
      circleArc: '',
      squircleArc: '',
      tangentTop: { x: x + w, y },
      tangentRight: { x: x + w, y }
    };
  }

  // Standard CSS circular arc: tangent starts abruptly at distance r from corner
  const cStartX = x + w - maxR;
  const cStartY = y;
  const cEndX = x + w;
  const cEndY = y + maxR;
  const circleArc = `M ${cStartX.toFixed(1)} ${cStartY.toFixed(1)} A ${maxR.toFixed(1)} ${maxR.toFixed(1)} 0 0 1 ${cEndX.toFixed(1)} ${cEndY.toFixed(1)}`;

  // G2 continuous squircle shoulder: curvature eases in at 1.52 * r before corner
  const shoulder = Math.min(maxR * 1.52, w * 0.48, h * 0.48);
  const sStartX = x + w - shoulder;
  const sStartY = y;
  const sEndX = x + w;
  const sEndY = y + shoulder;
  const cp1X = x + w - maxR * 0.64;
  const cp1Y = y;
  const cp2X = x + w;
  const cp2Y = y + maxR * 0.64;
  const squircleArc = `M ${sStartX.toFixed(1)} ${sStartY.toFixed(1)} C ${cp1X.toFixed(1)} ${cp1Y.toFixed(1)}, ${cp2X.toFixed(1)} ${cp2Y.toFixed(1)}, ${sEndX.toFixed(1)} ${sEndY.toFixed(1)}`;

  return {
    r: maxR,
    shoulder,
    hasCurve: true,
    circleArc,
    squircleArc,
    tangentTop: { x: cStartX, y: cStartY },
    tangentRight: { x: cEndX, y: cEndY },
    g2StartTop: { x: sStartX, y: sStartY },
    g2EndRight: { x: sEndX, y: sEndY }
  };
}

/**
 * Pure concentric nesting formula check: R_outer = R_inner + P
 */
export function evaluateConcentricity(rOuter, rInner, padding) {
  const expectedInner = Math.max(0, rOuter - padding);
  const delta = Math.round(rInner - expectedInner);
  const isConcentric = Math.abs(delta) <= 2;
  const formula = isConcentric
    ? `R_out ${rOuter} = R_in ${rInner} + P ${padding}`
    : `R_out ${rOuter} ≠ R_in ${rInner} + P ${padding}`;
  return {
    rOuter,
    rInner,
    padding,
    expectedInner,
    delta,
    isConcentric,
    formula
  };
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function drawBadgeTag(x, y, text, tone = 'vermilion', align = 'left') {
  const charUnits = [...text].reduce((acc, ch) => acc + (ch.charCodeAt(0) > 127 ? 1.75 : 1), 0);
  const boxW = Math.round(charUnits * 6.3 + 14);
  const boxH = 18;
  const rx = align === 'right' ? x - boxW : align === 'center' ? x - boxW / 2 : x;
  const ry = y - boxH / 2;

  const palette = {
    vermilion: { fill: '#D63A2F', stroke: '#FFFFFF', text: '#FFFFFF' },
    cyan: { fill: '#0B6E99', stroke: '#FFFFFF', text: '#FFFFFF' },
    navy: { fill: '#0D2134', stroke: '#38BDF8', text: '#F0F9FF' },
    warn: { fill: '#991B1B', stroke: '#FCA5A5', text: '#FEF2F2' }
  }[tone] || { fill: '#D63A2F', stroke: '#FFFFFF', text: '#FFFFFF' };

  const tx = rx + boxW / 2;
  const ty = ry + 12.5;
  return `
    <g class="xray-tag">
      <rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${boxW}" height="${boxH}" rx="2"
            fill="${palette.fill}" stroke="${palette.stroke}" stroke-width="0.9" />
      <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle"
            font-family="JetBrains Mono, Noto Sans SC, monospace" font-size="9.5" font-weight="600"
            fill="${palette.text}">${escapeXml(text)}</text>
    </g>
  `;
}

/**
 * Builds the complete architectural SVG blueprint markup directly over a card's coordinates.
 */
function buildBlueprintMarkup(hostRect, cardRect, spec) {
  const W = Math.max(10, hostRect.width);
  const H = Math.max(10, hostRect.height);
  const cx = cardRect.left - hostRect.left;
  const cy = cardRect.top - hostRect.top;
  const cw = cardRect.width;
  const ch = cardRect.height;

  const rOuter = Number.isFinite(spec.rOuter) ? spec.rOuter : 24;
  const rInner = Number.isFinite(spec.rInner) ? spec.rInner : 12;
  const pad = Number.isFinite(spec.padding) ? spec.padding : 20;
  const curveType = spec.curveType || 'g2'; // 'g2' | 'circle' | 'sharp'

  const corner = computeCornerGeometry(cx, cy, cw, ch, rOuter);
  const concentric = evaluateConcentricity(rOuter, rInner, pad);

  const parts = [];

  // 1. Defs for blueprint dimension arrowheads
  const uid = spec.id || 'bp';
  parts.push(`
    <defs>
      <marker id="arr-v-${uid}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M 0 1 L 8 4 L 0 7 z" fill="#D63A2F" />
      </marker>
      <marker id="arr-c-${uid}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M 0 1 L 8 4 L 0 7 z" fill="#0B6E99" />
      </marker>
    </defs>
  `);

  // 2. Card Bounding Frame & Registration Crosses (+)
  parts.push(`
    <rect x="${cx.toFixed(1)}" y="${cy.toFixed(1)}" width="${cw.toFixed(1)}" height="${ch.toFixed(1)}"
          fill="none" stroke="#D63A2F" stroke-width="1.1" stroke-dasharray="4,3" opacity="0.88" />
  `);

  const regPts = [
    [cx, cy],
    [cx + cw, cy],
    [cx, cy + ch],
    [cx + cw, cy + ch]
  ];
  for (const [px, py] of regPts) {
    parts.push(`
      <line x1="${(px - 6).toFixed(1)}" y1="${py.toFixed(1)}" x2="${(px + 6).toFixed(1)}" y2="${py.toFixed(1)}" stroke="#D63A2F" stroke-width="1.1" />
      <line x1="${px.toFixed(1)}" y1="${(py - 6).toFixed(1)}" x2="${px.toFixed(1)}" y2="${(py + 6).toFixed(1)}" stroke="#D63A2F" stroke-width="1.1" />
    `);
  }

  // 3. Vermilion Engineering Rulers (Top Horizontal + Left Vertical)
  const rulerY = Math.max(10, cy - 11);
  parts.push(`<line x1="${cx.toFixed(1)}" y1="${rulerY.toFixed(1)}" x2="${(cx + cw).toFixed(1)}" y2="${rulerY.toFixed(1)}" stroke="#D63A2F" stroke-width="1" />`);
  for (let dx = 0; dx <= cw; dx += 20) {
    const isMajor = dx % 60 === 0;
    const tickH = isMajor ? 6 : 3.5;
    const tx = cx + dx;
    parts.push(`<line x1="${tx.toFixed(1)}" y1="${(rulerY - tickH).toFixed(1)}" x2="${tx.toFixed(1)}" y2="${rulerY.toFixed(1)}" stroke="#D63A2F" stroke-width="${isMajor ? 1.1 : 0.8}" />`);
    if (isMajor && dx + 26 < cw) {
      parts.push(`<text x="${(tx + 2).toFixed(1)}" y="${(rulerY - 7).toFixed(1)}" font-family="JetBrains Mono, monospace" font-size="8" fill="#D63A2F">${dx}</text>`);
    }
  }

  const rulerX = Math.max(8, cx - 10);
  parts.push(`<line x1="${rulerX.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${rulerX.toFixed(1)}" y2="${(cy + ch).toFixed(1)}" stroke="#D63A2F" stroke-width="1" />`);
  for (let dy = 0; dy <= ch; dy += 20) {
    const isMajor = dy % 60 === 0;
    const tickW = isMajor ? 6 : 3.5;
    const ty = cy + dy;
    parts.push(`<line x1="${(rulerX - tickW).toFixed(1)}" y1="${ty.toFixed(1)}" x2="${rulerX.toFixed(1)}" y2="${ty.toFixed(1)}" stroke="#D63A2F" stroke-width="${isMajor ? 1.1 : 0.8}" />`);
  }

  // 4. Top-Right Corner: G2 Continuous Curvature (Squircle) vs Compass Circular Tangent Deviation
  if (corner.hasCurve) {
    // Dashed Cyan Compass Circle Arc
    parts.push(`
      <path d="${corner.circleArc}" fill="none" stroke="#0B6E99" stroke-width="2" stroke-dasharray="3,2.5" />
      <circle cx="${corner.tangentTop.x.toFixed(1)}" cy="${corner.tangentTop.y.toFixed(1)}" r="3.2" fill="#0B6E99" stroke="#FFFFFF" stroke-width="1" />
      <circle cx="${corner.tangentRight.x.toFixed(1)}" cy="${corner.tangentRight.y.toFixed(1)}" r="3.2" fill="#0B6E99" stroke="#FFFFFF" stroke-width="1" />
    `);
    // Solid Vermilion G2 Squircle Continuous Curve
    parts.push(`
      <path d="${corner.squircleArc}" fill="none" stroke="#D63A2F" stroke-width="2.4" />
    `);
    if (curveType === 'g2') {
      parts.push(`<circle cx="${corner.g2StartTop.x.toFixed(1)}" cy="${corner.g2StartTop.y.toFixed(1)}" r="2.8" fill="#D63A2F" />`);
    }

    const curveLabel = spec.curveLabel || (
      curveType === 'g2'
        ? `G2 连续曲率 R=${rOuter}px`
        : curveType === 'circle'
          ? `圆规死圆角 R=${rOuter}px 切点断裂`
          : `几何折角 R=${rOuter}px`
    );
    const labelX = Math.min(W - 8, cx + cw - 4);
    const labelY = Math.max(14, cy + corner.r + 18);
    parts.push(drawBadgeTag(labelX, labelY, curveLabel, curveType === 'circle' && spec.isImpostor ? 'warn' : 'vermilion', 'right'));
  } else {
    const labelX = Math.min(W - 8, cx + cw - 4);
    parts.push(drawBadgeTag(labelX, cy + 20, spec.curveLabel || `机械锐角 R=${rOuter}px`, 'vermilion', 'right'));
  }

  // 5. Top-Left Corner: Concentric Padding Math (R_outer = R_inner + P)
  if (rOuter >= 6 && pad >= 8) {
    const originOutX = cx + Math.min(rOuter, 38);
    const originOutY = cy + Math.min(rOuter, 38);
    parts.push(`
      <circle cx="${originOutX.toFixed(1)}" cy="${originOutY.toFixed(1)}" r="3" fill="none" stroke="#0B6E99" stroke-width="1.2" />
      <line x1="${cx.toFixed(1)}" y1="${originOutY.toFixed(1)}" x2="${originOutX.toFixed(1)}" y2="${originOutY.toFixed(1)}" stroke="#0B6E99" stroke-width="1" stroke-dasharray="2,2" />
      <line x1="${originOutX.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${originOutX.toFixed(1)}" y2="${originOutY.toFixed(1)}" stroke="#0B6E99" stroke-width="1" stroke-dasharray="2,2" />
    `);

    if (!concentric.isConcentric) {
      // Eccentric offset center O2 shown shifted to visualize corner bulge!
      const shift = Math.max(-14, Math.min(14, concentric.delta * 0.8));
      const o2x = originOutX + shift;
      const o2y = originOutY + shift;
      parts.push(`
        <circle cx="${o2x.toFixed(1)}" cy="${o2y.toFixed(1)}" r="3" fill="#D63A2F" />
        <line x1="${originOutX.toFixed(1)}" y1="${originOutY.toFixed(1)}" x2="${o2x.toFixed(1)}" y2="${o2y.toFixed(1)}" stroke="#D63A2F" stroke-width="1.4" />
      `);
    }

    const mathText = spec.concentricLabel || concentric.formula;
    parts.push(drawBadgeTag(Math.max(8, cx + 6), cy + ch - 14, mathText, concentric.isConcentric ? 'cyan' : 'warn', 'left'));
  } else if (spec.concentricLabel) {
    parts.push(drawBadgeTag(Math.max(8, cx + 6), cy + ch - 14, spec.concentricLabel, 'cyan', 'left'));
  }

  // 6. Spacing Pixel Dimension Arrow (Left Inner Padding + Bottom/Top Width Dimension)
  const dimY = cy + ch * 0.52;
  if (pad >= 10) {
    const pEnd = cx + Math.min(pad, 42);
    parts.push(`
      <line x1="${(cx + 1.5).toFixed(1)}" y1="${dimY.toFixed(1)}" x2="${(pEnd - 1.5).toFixed(1)}" y2="${dimY.toFixed(1)}"
            stroke="#D63A2F" stroke-width="1.2" marker-start="url(#arr-v-${uid})" marker-end="url(#arr-v-${uid})" />
      ${drawBadgeTag(pEnd + 4, dimY, `P=${pad}px`, 'vermilion', 'left')}
    `);
  }

  // 7. Material Stack Leader Callout
  if (spec.materialLabel) {
    const anchorX = cx + cw * 0.62;
    const anchorY = cy + ch * 0.34;
    const elbowX = Math.min(W - 14, cx + cw - 10);
    const elbowY = Math.max(24, cy + ch * 0.66);
    parts.push(`
      <circle cx="${anchorX.toFixed(1)}" cy="${anchorY.toFixed(1)}" r="3" fill="#0D2134" stroke="#38BDF8" stroke-width="1.2" />
      <polyline points="${anchorX.toFixed(1)},${anchorY.toFixed(1)} ${(anchorX + 14).toFixed(1)},${elbowY.toFixed(1)} ${elbowX.toFixed(1)},${elbowY.toFixed(1)}"
                fill="none" stroke="#0B6E99" stroke-width="1.2" />
      ${drawBadgeTag(elbowX, elbowY, spec.materialLabel, 'navy', 'right')}
    `);
  }

  return parts.join('');
}

/**
 * Mounts a live architectural SVG Blueprint X-Ray overlay onto `hostEl`,
 * tracking the target specimen card (`[data-xray-card]` inside `hostEl`) across resizes.
 */
export function mountBlueprintXRay(hostEl, getSpec) {
  if (!hostEl) {
    return { setActive() {}, update() {}, isActive: () => false, destroy() {} };
  }

  hostEl.classList.add('xray-host');

  let svgEl = hostEl.querySelector(':scope > svg.xray-svg-layer');
  if (!svgEl) {
    svgEl = document.createElementNS(SVG_NS, 'svg');
    svgEl.setAttribute('class', 'xray-svg-layer');
    svgEl.setAttribute('aria-hidden', 'true');
    hostEl.appendChild(svgEl);
  }

  let active = hostEl.getAttribute('data-xray') === 'on';
  let rafId = 0;

  function renderNow() {
    rafId = 0;
    if (!active) return;
    const cardEl = hostEl.querySelector('[data-xray-card]') || hostEl.firstElementChild;
    if (!cardEl || cardEl === svgEl) return;

    const hostRect = hostEl.getBoundingClientRect();
    const cardRect = cardEl.getBoundingClientRect();
    if (hostRect.width < 10 || cardRect.width < 10) return;

    svgEl.setAttribute('viewBox', `0 0 ${Math.round(hostRect.width)} ${Math.round(hostRect.height)}`);
    const spec = typeof getSpec === 'function' ? getSpec(cardEl) : (getSpec || {});
    svgEl.innerHTML = buildBlueprintMarkup(hostRect, cardRect, spec);
  }

  function scheduleUpdate() {
    if (!active || rafId) return;
    rafId = requestAnimationFrame(renderNow);
  }

  function setActive(next) {
    active = Boolean(next);
    hostEl.setAttribute('data-xray', active ? 'on' : 'off');
    if (active) {
      renderNow();
    }
  }

  let ro = null;
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(() => scheduleUpdate());
    ro.observe(hostEl);
  }

  if (active) {
    scheduleUpdate();
  }

  return {
    setActive,
    update: renderNow,
    scheduleUpdate,
    isActive: () => active,
    destroy() {
      if (ro) ro.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    }
  };
}
