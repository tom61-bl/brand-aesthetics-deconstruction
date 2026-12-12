/**
 * Deep Module: Interactive Brand Anatomy Labs
 *
 * Interface:
 *   - initMaterialThemes(): Material You HCT seed switcher synced to CSS tokens
 *   - initMotionLab(): Spring vs Emphasized easing comparison with responsive rail travel
 *   - initAtlasFilter(): Cross-industry brand atlas category filter
 *   - initParameterMixer(): 6-knob aesthetic mixer + live SVG Blueprint X-Ray sync
 *   - initMorphLab(): 1 Object x 7 Brands morphing laboratory
 *   - initDiyBuilder(): 30-second DIY brand aesthetic recipe generator
 */

import { mountBlueprintXRay } from './blueprint-xray.js';

export function initMaterialThemes() {
  const m3Themes = {
    blue: {
      primary: '#0B57D0',
      container: '#D3E3FD',
      onContainer: '#041E49',
      s1: '#F0F4F9',
      s2: '#E9EEF6',
      s3: '#DDE3EA'
    },
    green: {
      primary: '#146C2E',
      container: '#C4EED0',
      onContainer: '#072711',
      s1: '#F1F6F1',
      s2: '#E6EFE7',
      s3: '#D5E3D8'
    },
    terracotta: {
      primary: '#B3261E',
      container: '#F9DEDC',
      onContainer: '#410E0B',
      s1: '#FBF2F1',
      s2: '#F6E7E5',
      s3: '#ECD7D4'
    },
    purple: {
      primary: '#6750A4',
      container: '#EADDFF',
      onContainer: '#21005D',
      s1: '#F7F2FA',
      s2: '#EFE8F6',
      s3: '#E4DAEE'
    }
  };

  const seedButtons = document.querySelectorAll('.seed-btn[data-theme]');
  seedButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = m3Themes[btn.dataset.theme];
      if (!t) return;
      const root = document.documentElement.style;
      root.setProperty('--m3-primary', t.primary);
      root.setProperty('--m3-container', t.container);
      root.setProperty('--m3-on-container', t.onContainer);
      root.setProperty('--m3-surface-1', t.s1);
      root.setProperty('--m3-surface-2', t.s2);
      root.setProperty('--m3-surface-3', t.s3);

      seedButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

export function initMotionLab() {
  const motionBtn = document.getElementById('motionBtn');
  const motionStage = document.getElementById('motionStage');
  if (!motionBtn || !motionStage) return;

  function syncTravel() {
    const rail = motionStage.querySelector('.motion-rail');
    if (!rail) return;
    const travel = Math.max(40, Math.round(rail.clientWidth - 78));
    motionStage.style.setProperty('--puck-travel', `${travel}px`);
  }

  syncTravel();
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(syncTravel);
    ro.observe(motionStage);
  }

  motionBtn.addEventListener('click', () => {
    syncTravel();
    motionStage.classList.toggle('motion-active');
  });
}

export function initAtlasFilter() {
  const filterPills = document.querySelectorAll('.filter-pill[data-filter]');
  const atlasCards = document.querySelectorAll('.atlas-card');
  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const target = pill.dataset.filter;
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      atlasCards.forEach((card) => {
        const match = target === 'all' || card.dataset.category === target;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });
}

export function initParameterMixer() {
  const elRadius = document.getElementById('mixRadius');
  const elPad = document.getElementById('mixPad');
  const elTrack = document.getElementById('mixTrack');
  const mixerStage = document.getElementById('mixerStage');
  const mixerCard = document.getElementById('mixerCard');
  const mixerBadge = document.getElementById('mixerBadge');
  const mixerDot = document.getElementById('mixerDot');
  const mixerTitle = document.getElementById('mixerTitle');
  const mixerCta = document.getElementById('mixerCta');
  const tokenCode = document.getElementById('tokenCode');
  const mixerXrayBtn = document.getElementById('mixerXrayBtn');

  if (!elRadius || !mixerStage || !mixerCard) return;

  const mixerState = {
    radius: 24,
    pad: 24,
    track: -3,
    mat: 'glass',
    font: 'sans',
    accent: '#0071E3',
    ctaPill: false
  };

  const brandPresets = {
    apple: { radius: 24, pad: 24, track: -3, mat: 'glass', font: 'sans', accent: '#0071E3', ctaPill: false },
    google: { radius: 28, pad: 24, track: -1, mat: 'tonal', font: 'geo', accent: '#1A73E8', ctaPill: true },
    braun: { radius: 8, pad: 20, track: 0, mat: 'hairline', font: 'sans', accent: '#2F855A', ctaPill: true },
    muji: { radius: 2, pad: 26, track: 1, mat: 'hairline', font: 'sans', accent: '#7F0019', ctaPill: false },
    nothing: { radius: 16, pad: 22, track: 4, mat: 'dark', font: 'mono', accent: '#D71921', ctaPill: true },
    aesop: { radius: 0, pad: 30, track: 0, mat: 'hairline', font: 'serif', accent: '#5C3216', ctaPill: false },
    stripe: { radius: 12, pad: 24, track: -2, mat: 'dark', font: 'sans', accent: '#635BFF', ctaPill: false }
  };

  const fontMap = {
    sans: { css: "-apple-system, 'Inter', 'Noto Sans SC', sans-serif", label: '现代无衬线' },
    geo: { css: "'Plus Jakarta Sans', 'Noto Sans SC', sans-serif", label: '几何圆润' },
    serif: { css: "'Instrument Serif', Georgia, 'Noto Sans SC', serif", label: '人文衬线' },
    mono: { css: "'JetBrains Mono', monospace", label: '精密等宽' }
  };

  const matLabels = {
    glass: '毛玻璃透底',
    tonal: '色调色阶',
    hairline: '纯平线框',
    dark: '暗黑精密'
  };

  const mixerXRay = mountBlueprintXRay(mixerStage, () => {
    const innerR = mixerState.ctaPill ? 18 : Math.max(0, Math.round(mixerState.radius * 0.5));
    const curveType = mixerState.radius <= 4 ? 'sharp' : mixerState.mat === 'glass' ? 'g2' : 'circle';
    return {
      id: 'mixer-live',
      rOuter: mixerState.radius,
      rInner: innerR,
      padding: mixerState.pad,
      curveType,
      isImpostor: false,
      curveLabel:
        curveType === 'sharp'
          ? `锐利工业倒角 R=${mixerState.radius}px`
          : curveType === 'g2'
            ? `G2 连续曲率 R=${mixerState.radius}px`
            : `几何圆角 R=${mixerState.radius}px`,
      materialLabel: `${matLabels[mixerState.mat]} · ${mixerState.accent}`
    };
  });

  if (mixerXrayBtn) {
    mixerXrayBtn.addEventListener('click', () => {
      const next = mixerXrayBtn.getAttribute('aria-pressed') !== 'true';
      mixerXrayBtn.setAttribute('aria-pressed', String(next));
      const span = mixerXrayBtn.querySelector('span');
      if (span) span.textContent = next ? '关闭调音台蓝图' : '叠加实时蓝图 X-Ray';
      mixerXRay.setActive(next);
    });
  }

  let rafPending = false;
  function renderMixer() {
    rafPending = false;
    const s = mixerState;
    const trackEm = `${(s.track / 100).toFixed(2)}em`;
    const fontInfo = fontMap[s.font];

    const valRadius = document.getElementById('valRadius');
    const valPad = document.getElementById('valPad');
    const valTrack = document.getElementById('valTrack');
    const valMat = document.getElementById('valMat');
    const valFont = document.getElementById('valFont');
    const valAccent = document.getElementById('valAccent');

    if (valRadius) {
      valRadius.textContent = `${s.radius}px · ${s.radius <= 4 ? '锐利工业' : s.radius <= 16 ? '现代精密' : '温和圆润'}`;
    }
    if (valPad) {
      valPad.textContent = `${s.pad}px · ${s.pad <= 18 ? '紧凑工具' : s.pad <= 26 ? '均衡舒适' : '画廊留白'}`;
    }
    if (valTrack) valTrack.textContent = trackEm;
    if (valMat) valMat.textContent = matLabels[s.mat];
    if (valFont) valFont.textContent = fontInfo.label;
    if (valAccent) valAccent.textContent = s.accent;

    elRadius.value = s.radius;
    elPad.value = s.pad;
    elTrack.value = s.track;
    document.querySelectorAll('#segMat .seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.mat === s.mat));
    document.querySelectorAll('#segFont .seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.font === s.font));
    document.querySelectorAll('#mixAccentBar .seed-btn').forEach((b) => b.classList.toggle('active', b.dataset.color === s.accent));

    mixerCard.style.borderRadius = `${s.radius}px`;
    mixerCard.style.padding = `${s.pad}px`;
    mixerCard.style.fontFamily = fontInfo.css;
    mixerTitle.style.letterSpacing = trackEm;

    const btnRadius = s.ctaPill ? '999px' : `${Math.max(0, Math.round(s.radius * 0.5))}px`;
    mixerCta.style.borderRadius = btnRadius;
    mixerCta.style.background = s.accent;
    mixerCta.style.color = '#FFFFFF';
    mixerBadge.style.borderRadius = s.ctaPill ? '999px' : `${Math.max(2, Math.round(s.radius * 0.35))}px`;
    mixerDot.style.background = s.accent;

    let bgToken = '#FFFFFF';
    let borderToken = '1px solid #C8C4BC';
    let blurToken = 'none';

    if (s.mat === 'glass') {
      mixerStage.style.background = `radial-gradient(circle at 20% 20%, ${s.accent}33, transparent 50%), radial-gradient(circle at 80% 80%, #A855F733, transparent 50%), #ECEEF2`;
      mixerCard.style.background = 'rgba(255, 255, 255, 0.72)';
      mixerCard.style.backdropFilter = 'blur(24px) saturate(180%)';
      mixerCard.style.border = '1px solid rgba(255, 255, 255, 0.9)';
      mixerCard.style.boxShadow = '0 18px 40px rgba(0,0,0,0.08)';
      mixerCard.style.color = '#1D1D1F';
      mixerBadge.style.background = 'rgba(0,0,0,0.06)';
      mixerBadge.style.color = '#1D1D1F';
      bgToken = 'rgba(255,255,255,0.72)';
      borderToken = '1px solid rgba(255,255,255,0.9)';
      blurToken = 'blur(24px)';
    } else if (s.mat === 'tonal') {
      mixerStage.style.background = '#FFFFFF';
      mixerCard.style.background = `${s.accent}14`;
      mixerCard.style.backdropFilter = 'none';
      mixerCard.style.border = '1px solid transparent';
      mixerCard.style.boxShadow = 'none';
      mixerCard.style.color = '#1F1F1F';
      mixerBadge.style.background = `${s.accent}24`;
      mixerBadge.style.color = s.accent;
      bgToken = `color-mix(in srgb, ${s.accent} 8%, #fff)`;
      borderToken = 'none';
    } else if (s.mat === 'hairline') {
      mixerStage.style.background = s.accent === '#5C3216' ? '#F6F3EC' : s.accent === '#7F0019' ? '#F4EFE6' : '#EFECE4';
      mixerCard.style.background = '#FFFFFF';
      mixerCard.style.backdropFilter = 'none';
      mixerCard.style.border = '1px solid #C8C4BC';
      mixerCard.style.boxShadow = 'none';
      mixerCard.style.color = '#18181B';
      mixerBadge.style.background = 'transparent';
      mixerBadge.style.border = '1px solid #D4D4D8';
      mixerBadge.style.color = '#18181B';
      bgToken = '#FFFFFF';
      borderToken = '1px solid #C8C4BC';
    } else {
      mixerStage.style.background =
        s.accent === '#635BFF' ? 'linear-gradient(135deg, #0A2540 0%, #1E1B4B 100%)' : '#0D0E11';
      mixerCard.style.background = '#17191E';
      mixerCard.style.backdropFilter = 'none';
      mixerCard.style.border = '1px solid #2E323D';
      mixerCard.style.boxShadow = 'none';
      mixerCard.style.color = '#F4F5F7';
      mixerBadge.style.background = 'rgba(255,255,255,0.08)';
      mixerBadge.style.border = 'none';
      mixerBadge.style.color = '#E5E7EB';
      bgToken = '#17191E';
      borderToken = '1px solid #2E323D';
    }
    if (s.mat !== 'hairline') mixerBadge.style.border = 'none';

    if (tokenCode) {
      tokenCode.textContent = `:root {
  --brand-radius: ${s.radius}px;
  --brand-padding: ${s.pad}px;
  --brand-tracking: ${trackEm};
  --brand-surface: ${bgToken};
  --brand-border: ${borderToken};
  --brand-blur: ${blurToken};
  --brand-accent: ${s.accent};
}`;
    }

    if (mixerXRay.isActive()) {
      mixerXRay.scheduleUpdate();
    }
  }

  function scheduleMixer() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(renderMixer);
  }

  elRadius.addEventListener('input', (e) => {
    mixerState.radius = Number(e.target.value);
    mixerState.ctaPill = mixerState.radius >= 26;
    scheduleMixer();
  });
  elPad.addEventListener('input', (e) => {
    mixerState.pad = Number(e.target.value);
    scheduleMixer();
  });
  elTrack.addEventListener('input', (e) => {
    mixerState.track = Number(e.target.value);
    scheduleMixer();
  });

  document.querySelectorAll('#segMat .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      mixerState.mat = btn.dataset.mat;
      scheduleMixer();
    });
  });
  document.querySelectorAll('#segFont .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      mixerState.font = btn.dataset.font;
      scheduleMixer();
    });
  });
  document.querySelectorAll('#mixAccentBar .seed-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      mixerState.accent = btn.dataset.color;
      scheduleMixer();
    });
  });
  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.preset-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      Object.assign(mixerState, brandPresets[btn.dataset.preset]);
      scheduleMixer();
    });
  });

  const copyBtn = document.getElementById('copyTokensBtn');
  if (copyBtn && tokenCode) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard?.writeText(tokenCode.textContent).catch(() => {});
      copyBtn.textContent = '已复制 ✓';
      setTimeout(() => {
        copyBtn.textContent = '复制 CSS Tokens';
      }, 1400);
    });
  }

  renderMixer();
}

export function initMorphLab() {
  const morphGrid = document.getElementById('morphGrid');
  if (!morphGrid) return;

  const morphData = {
    icon: [
      {
        brand: 'Apple',
        cue: 'G2 连续曲率底壳 + 光学渐变镜头 + 镜面高光点',
        bg: 'linear-gradient(145deg, #EEF2F7, #E2E8F0)',
        html: `<svg width="74" height="74" viewBox="0 0 74 74"><defs><linearGradient id="ap-ic" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F8FAFC"/><stop offset="100%" stop-color="#CBD5E1"/></linearGradient></defs><path d="M37,4 C59,4 70,15 70,37 C70,59 59,70 37,70 C15,70 4,59 4,37 C4,15 15,4 37,4 Z" fill="url(#ap-ic)" stroke="#FFFFFF" stroke-width="1.5"/><rect x="18" y="25" width="38" height="27" rx="6" fill="#1D1D1F"/><path d="M29,25 L32,20 L42,20 L45,25 Z" fill="#1D1D1F"/><circle cx="37" cy="38.5" r="9.5" fill="#0F172A" stroke="#60A5FA" stroke-width="1.8"/><circle cx="34" cy="35.5" r="2.2" fill="#93C5FD"/><circle cx="49" cy="30" r="2" fill="#FF9F0A"/></svg>`
      },
      {
        brand: 'Google',
        cue: '浅蓝圆形色调底座 + 24dp 几何廓形 + 四原色快门点',
        bg: '#FFFFFF',
        html: `<svg width="74" height="74" viewBox="0 0 74 74"><circle cx="37" cy="37" r="33" fill="#E8F0FE"/><rect x="18" y="25" width="38" height="27" rx="7" fill="#1A73E8"/><path d="M29,25 L32,20 L42,20 L45,25 Z" fill="#4285F4"/><circle cx="37" cy="38.5" r="8.5" fill="#FFFFFF"/><circle cx="37" cy="38.5" r="5" fill="#34A853"/><circle cx="48" cy="31" r="2.5" fill="#FBBC04"/></svg>`
      },
      {
        brand: 'Braun 博朗',
        cue: '德式炭灰矩形机身 + 同心圆镜头 + 红色功能快门',
        bg: '#ECECEC',
        html: `<svg width="74" height="74" viewBox="0 0 74 74"><rect x="10" y="20" width="54" height="36" rx="4" fill="#2A2C30"/><rect x="18" y="15" width="10" height="5" rx="1.5" fill="#C53030"/><circle cx="41" cy="38" r="13" fill="#18191C" stroke="#9CA3AF" stroke-width="2"/><circle cx="41" cy="38" r="5" fill="#374151"/><circle cx="20" cy="29" r="3" fill="#D99B26"/></svg>`
      },
      {
        brand: 'MUJI 无印良品',
        cue: '未漂白牛皮纸底 + 1.4px 单色细线稿 + 零装饰克制',
        bg: '#F4EFE6',
        html: `<svg width="74" height="74" viewBox="0 0 74 74"><rect x="12" y="22" width="50" height="33" rx="3" fill="#FFFFFF" stroke="#5C4B37" stroke-width="1.4"/><path d="M28,22 L31,17 L43,17 L46,22" fill="#FFFFFF" stroke="#5C4B37" stroke-width="1.4"/><circle cx="37" cy="38.5" r="9.5" fill="none" stroke="#5C4B37" stroke-width="1.4"/><circle cx="53" cy="29" r="2.2" fill="#7F0019"/></svg>`
      },
      {
        brand: 'Nothing',
        cue: '纯黑底 + 白色点阵虚线廓形 + 唯一红色锚点',
        bg: '#121316',
        html: `<svg width="74" height="74" viewBox="0 0 74 74"><rect x="13" y="23" width="48" height="30" rx="6" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-dasharray="3,3"/><circle cx="37" cy="38" r="9" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="2.5,2.5"/><circle cx="37" cy="38" r="3" fill="#FFFFFF"/><circle cx="52" cy="29" r="3" fill="#D71921"/></svg>`
      },
      {
        brand: 'Aesop 伊索',
        cue: '拒绝图标化，直接用琥珀纸卡 + 衬线编号替代图形',
        bg: '#F6F3EC',
        html: `<div style="width:76px;height:76px;background:#F4EFE4;border:1px solid #272420;display:flex;flex-direction:column;justify-content:space-between;padding:8px;font-family:'Instrument Serif',Georgia,serif;color:#1F1D1B;"><span style="font-size:13px;border-bottom:1px solid #272420;padding-bottom:3px;">Optic.</span><span style="font-family:var(--font-mono);font-size:8px;color:#5C3216;">35mm · f/1.8</span></div>`
      },
      {
        brand: 'Stripe',
        cue: '深靛蓝底 + 极光渐变镜头 + 电光紫 1.4px 细描边',
        bg: '#0A2540',
        html: `<svg width="74" height="74" viewBox="0 0 74 74"><defs><linearGradient id="st-ic" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#635BFF"/><stop offset="55%" stop-color="#00D4FF"/><stop offset="100%" stop-color="#FF7A59"/></linearGradient></defs><rect x="11" y="21" width="52" height="34" rx="8" fill="#172B4D" stroke="#635BFF" stroke-width="1.4"/><circle cx="37" cy="38" r="10.5" fill="url(#st-ic)"/><circle cx="37" cy="38" r="4.5" fill="#0A2540"/><rect x="49" y="26" width="8" height="3" rx="1.5" fill="#00D4FF"/></svg>`
      }
    ],
    button: [
      {
        brand: 'Apple',
        cue: '12px 圆角 + 纯粹系统蓝 + 零多余描边',
        bg: '#F5F5F7',
        html: `<button type="button" style="background:#0071E3;color:#fff;border:none;border-radius:12px;padding:11px 22px;font-size:14px;font-weight:500;letter-spacing:-0.01em;cursor:pointer;">立即开始</button>`
      },
      {
        brand: 'Google',
        cue: '999px 全圆角胶囊 + 几何圆润字腔',
        bg: '#FFFFFF',
        html: `<button type="button" style="background:#0B57D0;color:#fff;border:none;border-radius:999px;padding:11px 24px;font-family:var(--font-geo);font-size:13.5px;font-weight:600;cursor:pointer;">立即开始</button>`
      },
      {
        brand: 'Braun 博朗',
        cue: '哑光炭灰工业键 + 左侧绿色功能状态圆点',
        bg: '#ECECEC',
        html: `<button type="button" style="background:#2A2C30;color:#F4F5F7;border:none;border-radius:6px;padding:10px 18px;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:8px;cursor:pointer;"><span style="width:9px;height:9px;border-radius:50%;background:#2F855A;"></span>START</button>`
      },
      {
        brand: 'MUJI 无印良品',
        cue: '2px 方正吊牌轮廓 + 赭红印章底色',
        bg: '#F4EFE6',
        html: `<button type="button" style="background:#7F0019;color:#fff;border:none;border-radius:2px;padding:10px 24px;font-size:13px;font-weight:500;letter-spacing:0.12em;cursor:pointer;">立即开始</button>`
      },
      {
        brand: 'Nothing',
        cue: '黑底白框胶囊 + 等宽大写 + 右侧小红点',
        bg: '#121316',
        html: `<button type="button" style="background:transparent;color:#fff;border:1.5px solid #fff;border-radius:999px;padding:10px 20px;font-family:var(--font-mono);font-size:12px;letter-spacing:0.1em;display:inline-flex;align-items:center;gap:8px;cursor:pointer;">START<span style="width:7px;height:7px;border-radius:50%;background:#D71921;"></span></button>`
      },
      {
        brand: 'Aesop 伊索',
        cue: '0px 纯平框线 + 人文衬线字体，克制如精装目录',
        bg: '#F6F3EC',
        html: `<button type="button" style="background:#272420;color:#F4EFE4;border:1px solid #272420;border-radius:0;padding:11px 22px;font-family:'Instrument Serif',Georgia,serif;font-size:16px;letter-spacing:0.04em;cursor:pointer;">Commence &nbsp;›</button>`
      },
      {
        brand: 'Stripe',
        cue: '电光紫胶囊 + 精密微距箭头',
        bg: '#0A2540',
        html: `<button type="button" style="background:#635BFF;color:#fff;border:none;border-radius:999px;padding:10px 22px;font-size:13.5px;font-weight:600;box-shadow:0 6px 20px rgba(99,91,255,0.45);cursor:pointer;">Start now ›</button>`
      }
    ],
    timer: [
      {
        brand: 'Apple',
        cue: '毛玻璃透底卡 + 负字距大数字',
        bg: 'linear-gradient(135deg, #DBEAFE, #EDE9FE)',
        html: `<div style="background:rgba(255,255,255,0.78);backdrop-filter:blur(16px);border:1px solid #fff;border-radius:20px;padding:14px 20px;text-align:center;box-shadow:0 10px 24px rgba(0,0,0,0.06);"><div style="font-size:10px;color:#6E6E73;margin-bottom:2px;">专注倒计时</div><div style="font-size:28px;font-weight:600;letter-spacing:-0.04em;color:#1D1D1F;line-height:1.1;">25:00</div></div>`
      },
      {
        brand: 'Google',
        cue: '浅蓝 Tonal 容器 + 几何数字 + 胶囊徽章',
        bg: '#FFFFFF',
        html: `<div style="background:#E8F0FE;border-radius:24px;padding:14px 22px;text-align:center;font-family:var(--font-geo);"><div style="display:inline-block;background:#D3E3FD;color:#041E49;font-size:10px;font-weight:600;padding:2px 10px;border-radius:999px;margin-bottom:4px;">Focus</div><div style="font-size:26px;font-weight:700;color:#0B57D0;line-height:1.1;">25:00</div></div>`
      },
      {
        brand: 'Braun 博朗',
        cue: '哑黑外壳 + 灰绿 LCD 视窗 + 绿黄状态圆点',
        bg: '#ECECEC',
        html: `<div style="background:#2A2C30;border-radius:8px;padding:12px 18px;text-align:center;"><div style="background:#8C9B85;color:#1F291E;font-family:var(--font-mono);font-size:22px;font-weight:700;padding:4px 10px;border-radius:3px;">25:00</div><div style="margin-top:6px;display:flex;justify-content:center;gap:6px;"><span style="width:7px;height:7px;border-radius:50%;background:#2F855A;"></span><span style="width:7px;height:7px;border-radius:50%;background:#D99B26;"></span></div></div>`
      },
      {
        brand: 'MUJI 无印良品',
        cue: '纯白厨房计时器：极细边框 + 中性黑字 + 零阴影',
        bg: '#F4EFE6',
        html: `<div style="background:#FFFFFF;border:1px solid #C8BFA8;border-radius:4px;padding:14px 22px;text-align:center;"><div style="font-size:10px;color:#7F0019;letter-spacing:0.1em;margin-bottom:4px;">TIMER</div><div style="font-size:26px;font-weight:400;color:#2E2A25;font-family:var(--font-sans);line-height:1;">25:00</div></div>`
      },
      {
        brand: 'Nothing',
        cue: '纯黑表盘 + 虚线边框 + 等宽数字 + 红点',
        bg: '#121316',
        html: `<div style="border:1.5px dashed #52525B;border-radius:16px;padding:14px 20px;text-align:center;position:relative;"><span style="position:absolute;top:8px;right:8px;width:6px;height:6px;border-radius:50%;background:#D71921;"></span><div style="font-family:var(--font-mono);font-size:25px;letter-spacing:2px;color:#FFFFFF;">25:00</div><div style="font-family:var(--font-mono);font-size:9px;color:#9CA3AF;margin-top:2px;">FOCUS // ON</div></div>`
      },
      {
        brand: 'Aesop 伊索',
        cue: '奶油纸面 + 极细黑线分割 + 衬线排版',
        bg: '#F6F3EC',
        html: `<div style="background:#F4EFE4;border:1px solid #272420;padding:12px 18px;text-align:left;min-width:128px;"><div style="font-family:'Instrument Serif',Georgia,serif;font-size:12px;border-bottom:1px solid #272420;padding-bottom:3px;color:#1F1D1B;">Interval</div><div style="font-family:'Instrument Serif',Georgia,serif;font-size:28px;color:#5C3216;line-height:1.15;margin-top:4px;">25:00</div></div>`
      },
      {
        brand: 'Stripe',
        cue: '深蓝底 + 电光紫细框 + 毫秒级数据芯片感',
        bg: '#0A2540',
        html: `<div style="background:#112E4D;border:1px solid #635BFF;border-radius:10px;padding:12px 18px;text-align:left;"><div style="font-family:var(--font-mono);font-size:9px;color:#00D4FF;margin-bottom:2px;">SESSION · ACTIVE</div><div style="font-family:var(--font-mono);font-size:24px;font-weight:700;color:#FFFFFF;line-height:1.1;">25:00</div></div>`
      }
    ]
  };

  function renderMorph(mode) {
    const items = morphData[mode] || morphData.icon;
    const cardsHtml = items
      .map(
        (item) => `
      <article class="morph-card">
        <div class="morph-stage" style="background: ${item.bg};">${item.html}</div>
        <div class="morph-meta">
          <div class="morph-brand">${item.brand}</div>
          <div class="morph-cue">${item.cue}</div>
        </div>
      </article>
    `
      )
      .join('');

    const bridgeCard = `
      <article class="morph-card" style="border-style: dashed; background: var(--paper-vellum);">
        <div class="morph-stage" style="background: transparent; border-bottom-style: dashed;">
          <a href="#diy-framework" class="btn-draft-ghost">去下方自建你的美学 ↓</a>
        </div>
        <div class="morph-meta">
          <div class="morph-brand">你的品牌（第 8 种）</div>
          <div class="morph-cue">拿同一组基础物件压测你的设计语言：遮住 Logo 后能否立刻被认出？</div>
        </div>
      </article>
    `;

    morphGrid.innerHTML = cardsHtml + bridgeCard;
  }

  document.querySelectorAll('.morph-tabs .filter-pill').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.morph-tabs .filter-pill').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderMorph(tab.dataset.morph);
    });
  });

  renderMorph('icon');
}

export function initDiyBuilder() {
  const res = document.getElementById('builderResult');
  if (!res) return;

  const diyState = { mood: 'editorial', shape: 'sharp', accent: '#D63A2F' };
  const moodConfigs = {
    editorial: {
      name: '精装画册 / 美术馆风',
      bg: '#FAF9F6',
      ink: '#18181B',
      border: '#D4D0C8',
      font: "'Instrument Serif', Georgia, 'Noto Sans SC', serif",
      ban: '禁止大面积渐变与重阴影，用大幅留白与衬线字阶建立呼吸感。'
    },
    lab: {
      name: '精密实验室 / 仪表风',
      bg: '#F4F5F7',
      ink: '#111827',
      border: '#CBD5E1',
      font: "'Inter', 'Noto Sans SC', sans-serif",
      ban: '禁止装饰性插图，数字与状态统一采用等宽字体和 4px 栅格。'
    },
    warm: {
      name: '手作纸张 / 温暖日常风',
      bg: '#F5EFE6',
      ink: '#2C241E',
      border: '#D8CBB8',
      font: "'Plus Jakarta Sans', 'Noto Sans SC', sans-serif",
      ban: '禁止冷灰与纯黑，用暖白与低饱和色阶保持柔和耐看。'
    },
    cyber: {
      name: '暗夜终端 / 极客工具风',
      bg: '#111216',
      ink: '#F4F5F7',
      border: '#2D303A',
      font: "'JetBrains Mono', 'Noto Sans SC', monospace",
      ban: '禁止柔和彩色大背景，用深色底配 1px 锐利线框和单一高亮色聚焦。'
    }
  };

  const shapeConfigs = {
    sharp: { r: '2px', btnR: '2px', rule: '锁定 0–4px 锐利折角，传递建筑秩序与工具精度。' },
    balanced: { r: '14px', btnR: '10px', rule: '锁定 12–16px 现代圆角，平衡信息密度与友好度。' },
    pill: { r: '24px', btnR: '999px', rule: '24px 大圆角容器配全圆角胶囊操作，强化触控亲和。' }
  };

  function renderBuilder() {
    const m = moodConfigs[diyState.mood];
    const sh = shapeConfigs[diyState.shape];
    const cta = document.getElementById('builderCta');
    const ghost = document.getElementById('builderGhost');
    const title = document.getElementById('builderTitle');
    const dot = document.getElementById('builderDot');
    const rules = document.getElementById('builderRules');

    res.style.background = m.bg;
    res.style.color = m.ink;
    res.style.borderColor = m.border;
    res.style.borderRadius = sh.r;

    if (title) {
      title.style.fontFamily = m.font;
      title.textContent = m.name;
    }
    if (dot) dot.style.background = diyState.accent;
    if (cta) {
      cta.style.background = diyState.accent;
      cta.style.color = '#FFFFFF';
      cta.style.borderRadius = sh.btnR;
    }
    if (ghost) {
      ghost.style.color = m.ink;
      ghost.style.border = `1px solid ${m.border}`;
      ghost.style.borderRadius = sh.btnR;
    }
    if (rules) {
      rules.innerHTML = `
        <li><strong>美学禁区：</strong>${m.ban}</li>
        <li><strong>骨骼规则：</strong>${sh.rule}</li>
        <li><strong>色彩纪律：</strong>85% 画面保持 <code>${m.bg}</code> 中性基底，仅在核心操作点亮 <code>${diyState.accent}</code>。</li>
      `;
    }
  }

  document.querySelectorAll('.builder-pills').forEach((group) => {
    const key = group.dataset.group;
    group.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        diyState[key] = btn.dataset.val;
        renderBuilder();
      });
    });
  });

  renderBuilder();
}

/**
 * Zine Action Archive persisted in localStorage
 */
export function initActionArchive() {
  const listEl = document.getElementById('actionArchiveList');
  if (!listEl) return;

  const STORAGE_KEY = 'visual_atlas_04_action_archive';
  const countEl = document.getElementById('archiveCount');
  const barEl = document.getElementById('archiveBarFill');
  const stampEl = document.getElementById('archiveStamp');
  const resetBtn = document.getElementById('archiveResetBtn');

  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
  } catch {
    saved = {};
  }

  const checkboxes = [...listEl.querySelectorAll('input[type="checkbox"][data-task]')];

  function syncUI() {
    let done = 0;
    checkboxes.forEach((cb) => {
      const id = cb.dataset.task;
      const checked = Boolean(saved[id]);
      cb.checked = checked;
      cb.closest('.archive-item')?.classList.toggle('is-checked', checked);
      if (checked) done += 1;
    });
    const total = checkboxes.length || 1;
    const pct = Math.round((done / total) * 100);
    if (countEl) countEl.textContent = `${done} / ${total} 已归档`;
    if (barEl) barEl.style.width = `${pct}%`;
    if (stampEl) stampEl.hidden = done < total;
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  checkboxes.forEach((cb) => {
    cb.addEventListener('change', () => {
      saved[cb.dataset.task] = cb.checked;
      persist();
      syncUI();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      saved = {};
      persist();
      syncUI();
    });
  }

  syncUI();
}

