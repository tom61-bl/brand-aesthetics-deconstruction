/**
 * Deep Module: Interactive Blind A/B Pixel-Eye Quiz & Dual Blueprint Deck
 *
 * Interface:
 *   - initBlindLab(options): Mounts the 5-round blind test, auto-revealing
 *     True On-Card SVG Blueprint X-Ray proofs, score/rank calculation,
 *     Canvas PNG scorecard export, and Apple vs Google free-inspection deck.
 */

import { mountBlueprintXRay } from './blueprint-xray.js';

const QUIZ_ROUNDS = [
  {
    id: 'apple',
    brand: 'Apple',
    prompt: '样本 A vs 样本 B：谁是真 Apple 光学界面？',
    hint: '盯紧圆角转折处的曲率、外框与内按钮的同心关系，以及玻璃底层的通透高光。',
    stageClass: 'stage-neutral-light',
    verdict: '真 Apple 严格遵守同心圆角公式 R_out 26 = R_in 12 + P 14，并用毛玻璃透底配 1px 高光描边；冒牌货用死板圆规角、错位内圆角和厚重黑影露馅。',
    authentic: {
      badgeReveal: '真 · Apple（光学物理范式）',
      xraySpec: {
        id: 'q-apple-real',
        rOuter: 26,
        rInner: 12,
        padding: 14,
        curveType: 'g2',
        isImpostor: false,
        curveLabel: 'G2 连续曲率 R=26px',
        concentricLabel: 'R_out 26 = R_in 12 + P 14',
        materialLabel: 'blur(28px) + 1px 高光描边'
      },
      readout: [
        ['圆角曲率', 'G2 连续曲率，直线到圆弧零折痕', 'good'],
        ['同心数学', '外 26px = 内 12px + 边距 14px', 'good'],
        ['材质层级', '毛玻璃透底 + 1px 顶部高光内描边', 'good']
      ],
      html: `
        <div class="quiz-specimen-card card-apple" data-xray-card>
          <div class="card-apple-top">
            <div class="card-apple-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4M3 12h18"/>
              </svg>
            </div>
            <div class="card-apple-temp">22°</div>
          </div>
          <h3 class="card-apple-title">客厅空调</h3>
          <p class="card-apple-sub">湿度 48% · 自动恒温运行中</p>
          <div class="card-apple-slider"><div class="card-apple-slider-fill"></div></div>
          <button class="card-apple-btn" type="button" tabindex="-1">设为睡眠模式</button>
        </div>
      `
    },
    impostor: {
      badgeReveal: '假 · 仿制样本（偏心圆角 + 重阴影）',
      xraySpec: {
        id: 'q-apple-fake',
        rOuter: 24,
        rInner: 22,
        padding: 16,
        curveType: 'circle',
        isImpostor: true,
        curveLabel: '圆规死圆角 R=24px 切点突兀',
        concentricLabel: 'R_out 24 ≠ R_in 22 + P 16',
        materialLabel: '不透明白底 + 22% 重黑阴影'
      },
      readout: [
        ['圆角曲率', '标准圆规弧，切点生硬折断', 'bad'],
        ['同心数学', '外 24px 配内 22px，四角严重鼓包', 'bad'],
        ['材质层级', '实底灰框配重阴影，毫无光学通透感', 'bad']
      ],
      html: `
        <div class="quiz-specimen-card card-apple-fake" data-xray-card>
          <div class="card-apple-top">
            <div class="card-apple-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4M3 12h18"/>
              </svg>
            </div>
            <div class="card-apple-temp">22°</div>
          </div>
          <h3 class="card-apple-title">客厅空调</h3>
          <p class="card-apple-sub">湿度 48% · 自动恒温运行中</p>
          <div class="card-apple-slider"><div class="card-apple-slider-fill"></div></div>
          <button class="card-apple-btn" type="button" tabindex="-1">设为睡眠模式</button>
        </div>
      `
    }
  },
  {
    id: 'linear',
    brand: 'Linear',
    prompt: '样本 A vs 样本 B：谁是真 Linear 精密暗黑界面？',
    hint: '别被深色背景骗了。观察描边光感、圆角克制度，以及霓虹外发光到底该不该出现。',
    stageClass: 'stage-dark-desk',
    verdict: '真 Linear 靠 1px 顶部微光描边（rgba 8% 白）与 10px 紧凑圆角建立冷峻效率；冒牌货靠 2px 霓虹紫边框和 26px 泛光营造廉价赛博感。',
    authentic: {
      badgeReveal: '真 · Linear（冷峻精密暗黑）',
      xraySpec: {
        id: 'q-linear-real',
        rOuter: 10,
        rInner: 4,
        padding: 16,
        curveType: 'g2',
        isImpostor: false,
        curveLabel: '精密小圆角 R=10px',
        concentricLabel: '1px 顶光 + 8% 白微边框',
        materialLabel: '#15161B 深空灰 · 零霓虹泛光'
      },
      readout: [
        ['描边精度', '1px rgba(255,255,255,0.08) + 顶部微高光', 'good'],
        ['几何克制', '10px 紧凑容器配 4px 标签圆角', 'good'],
        ['字阶对比', '纯白主标题 + 冷灰元数据，零炫光干扰', 'good']
      ],
      html: `
        <div class="quiz-specimen-card card-linear-real" data-xray-card>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-family:var(--font-mono);font-size:11px;color:#8A8F98;">
            <span>ENG-402</span>
            <span style="padding:2px 6px;border-radius:4px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.08);color:#D0D6E0;">In Progress</span>
          </div>
          <div style="font-size:15px;font-weight:600;letter-spacing:-0.02em;color:#F7F8F8;margin-bottom:6px;">重构 OKLCH 语义令牌管线</div>
          <div style="font-size:12.5px;color:#8A8F98;margin-bottom:14px;">消除暗黑模式下对比度漂移，同步导出 CSS 变量。</div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid rgba(255,255,255,0.06);font-size:11.5px;color:#9BA1A6;">
            <span>Cycle 14 · P1</span>
            <span style="font-family:var(--font-mono);color:#5E6AD2;">⌘K</span>
          </div>
        </div>
      `
    },
    impostor: {
      badgeReveal: '假 · 仿制样本（霓虹泛光 + 臃肿圆角）',
      xraySpec: {
        id: 'q-linear-fake',
        rOuter: 20,
        rInner: 14,
        padding: 20,
        curveType: 'circle',
        isImpostor: true,
        curveLabel: '臃肿大圆角 R=20px',
        concentricLabel: '2px 荧光紫边框 + 26px 泛光',
        materialLabel: '失控发光阴影破坏文字信噪比'
      },
      readout: [
        ['描边精度', '2px 刺眼荧光紫 + 大范围阴影泛光', 'bad'],
        ['几何克制', '20px 臃肿圆角，失去效率工具锐度', 'bad'],
        ['视觉噪音', '边框比正文更抢眼，典型的 AI 暗黑模板', 'bad']
      ],
      html: `
        <div class="quiz-specimen-card card-linear-fake" data-xray-card>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-family:var(--font-mono);font-size:11px;color:#C4B5FD;">
            <span>ENG-402</span>
            <span style="padding:3px 9px;border-radius:999px;background:#7C3AED;color:#FFFFFF;">In Progress</span>
          </div>
          <div style="font-size:16px;font-weight:700;color:#FFFFFF;margin-bottom:6px;">重构 OKLCH 语义令牌管线</div>
          <div style="font-size:12.5px;color:#D1D5DB;margin-bottom:14px;">消除暗黑模式下对比度漂移，同步导出 CSS 变量。</div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid rgba(139,92,246,0.35);font-size:11.5px;color:#E5E7EB;">
            <span>Cycle 14 · P1</span>
            <span style="font-family:var(--font-mono);color:#A78BFA;">⌘K</span>
          </div>
        </div>
      `
    }
  },
  {
    id: 'braun',
    brand: 'Braun 博朗',
    prompt: '样本 A vs 样本 B：谁是真 Braun 德意志功能主义？',
    hint: 'Dieter Rams 坚持“色彩只用于编码功能”。看看谁用哑光灰与语义点，谁在堆砌金属渐变。',
    stageClass: 'stage-braun-studio',
    verdict: '真 Braun 以纯哑光炭灰托底，仅用绿/黄/红三个语义圆点区分开关与警示；冒牌货用廉价金属拉丝渐变和拟物高光边框破坏了克制感。',
    authentic: {
      badgeReveal: '真 · Braun（少，但更好）',
      xraySpec: {
        id: 'q-braun-real',
        rOuter: 8,
        rInner: 3,
        padding: 18,
        curveType: 'sharp',
        isImpostor: false,
        curveLabel: '德式工业倒角 R=8px',
        concentricLabel: 'R_out 8 · 严格功能分区栅格',
        materialLabel: '哑光炭灰 #26282B + 语义色点'
      },
      readout: [
        ['色彩纪律', '92% 哑光炭灰，绿/黄/红严格对应功能状态', 'good'],
        ['表面工艺', '纯哑光无装饰反光，字标清晰易读', 'good'],
        ['几何秩序', '8px 工业倒角 + 3px LCD 窗口，比例严谨', 'good']
      ],
      html: `
        <div class="quiz-specimen-card card-braun-real" data-xray-card>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span style="font-size:11px;letter-spacing:0.12em;color:#9CA3AF;font-weight:600;">ET-66 MODULE</span>
            <span style="display:inline-flex;gap:6px;">
              <span style="width:8px;height:8px;border-radius:50%;background:#2F855A;"></span>
              <span style="width:8px;height:8px;border-radius:50%;background:#D99B26;"></span>
              <span style="width:8px;height:8px;border-radius:50%;background:#C53030;"></span>
            </span>
          </div>
          <div style="background:#8E9C86;color:#1D261C;font-family:var(--font-mono);font-size:26px;font-weight:700;padding:10px 14px;border-radius:3px;text-align:right;margin-bottom:14px;letter-spacing:0.04em;">04:28.5</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;text-align:center;font-family:var(--font-mono);font-size:11px;">
            <div style="background:#3A3D42;padding:8px 0;border-radius:4px;">7</div>
            <div style="background:#3A3D42;padding:8px 0;border-radius:4px;">8</div>
            <div style="background:#3A3D42;padding:8px 0;border-radius:4px;">9</div>
            <div style="background:#D99B26;color:#1A1B1E;font-weight:700;padding:8px 0;border-radius:4px;">=</div>
          </div>
        </div>
      `
    },
    impostor: {
      badgeReveal: '假 · 仿制样本（金属拉丝 + 装饰高光）',
      xraySpec: {
        id: 'q-braun-fake',
        rOuter: 18,
        rInner: 14,
        padding: 18,
        curveType: 'circle',
        isImpostor: true,
        curveLabel: '臃肿塑料圆角 R=18px',
        concentricLabel: 'R_out 18 ≠ R_in 14 + P 18',
        materialLabel: '160° 金属高光渐变 + 亮银粗框'
      },
      readout: [
        ['表面工艺', '伪金属拉丝渐变 + 亮银色 2px 粗边框', 'bad'],
        ['几何秩序', '18px 塑料大圆角，失去工具仪表感', 'bad'],
        ['色彩纪律', '按钮盲目加渐变阴影，违背功能主义', 'bad']
      ],
      html: `
        <div class="quiz-specimen-card card-braun-fake" data-xray-card>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span style="font-size:12px;letter-spacing:0.06em;color:#F3F4F6;font-weight:700;">ET-66 MODULE</span>
            <span style="font-size:11px;padding:2px 8px;border-radius:999px;background:rgba(255,255,255,0.2);">PRO</span>
          </div>
          <div style="background:linear-gradient(180deg,#1F2937,#0F172A);color:#38BDF8;font-family:var(--font-mono);font-size:26px;font-weight:700;padding:10px 14px;border-radius:14px;text-align:right;margin-bottom:14px;border:1px solid #38BDF8;">04:28.5</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;text-align:center;font-family:var(--font-mono);font-size:11px;">
            <div style="background:linear-gradient(180deg,#6B7280,#374151);padding:8px 0;border-radius:999px;">7</div>
            <div style="background:linear-gradient(180deg,#6B7280,#374151);padding:8px 0;border-radius:999px;">8</div>
            <div style="background:linear-gradient(180deg,#6B7280,#374151);padding:8px 0;border-radius:999px;">9</div>
            <div style="background:linear-gradient(135deg,#F59E0B,#EF4444);color:#FFF;font-weight:700;padding:8px 0;border-radius:999px;">=</div>
          </div>
        </div>
      `
    }
  },
  {
    id: 'te',
    brand: 'Teenage Engineering',
    prompt: '样本 A vs 样本 B：谁是真 Teenage Engineering 合成器美学？',
    hint: '寻找工业灰底、3px 机械锐角、等宽丝印字符，以及像实心塑料旋钮一样的单点工业橙。',
    stageClass: 'stage-te-bench',
    verdict: '真 Teenage Engineering 用 3px 精密机壳倒角、等宽丝印网格和克制的工业橙 #FF4F00 致敬精密仪器；冒牌货用 22px 软圆角与彩色扩散阴影把精密玩具做成了儿童弹窗。',
    authentic: {
      badgeReveal: '真 · Teenage Engineering（精密工业玩具）',
      xraySpec: {
        id: 'q-te-real',
        rOuter: 3,
        rInner: 2,
        padding: 14,
        curveType: 'sharp',
        isImpostor: false,
        curveLabel: 'CNC 机械锐角 R=3px',
        concentricLabel: '1px 细格线 + 工业等宽丝印',
        materialLabel: '#E2E1DC 阳极铝灰 + #FF4F00'
      },
      readout: [
        ['轮廓锐度', '3px 阳极氧化机壳锐角，零软萌感', 'good'],
        ['排印系统', '纯等宽丝印刻度，数字与标尺严格对齐', 'good'],
        ['色彩锚点', '大面积工业浅灰 + 单一高饱和工业橙', 'good']
      ],
      html: `
        <div class="quiz-specimen-card card-te-real" data-xray-card>
          <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #B5B3AB;padding-bottom:8px;margin-bottom:12px;font-size:10px;letter-spacing:0.08em;">
            <span>OP-FIELD // SYNTH</span>
            <span style="color:#FF4F00;font-weight:700;">● REC</span>
          </div>
          <div style="background:#171717;color:#F4F4F0;padding:12px;border-radius:2px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:flex-end;">
            <div>
              <div style="font-size:9px;color:#9CA3AF;">BPM</div>
              <div style="font-size:24px;font-weight:700;line-height:1;">124.0</div>
            </div>
            <div style="display:flex;gap:3px;align-items:flex-end;height:28px;">
              <span style="width:4px;height:14px;background:#FF4F00;"></span>
              <span style="width:4px;height:24px;background:#FF4F00;"></span>
              <span style="width:4px;height:18px;background:#F4F4F0;"></span>
              <span style="width:4px;height:28px;background:#38BDF8;"></span>
              <span style="width:4px;height:12px;background:#F4F4F0;"></span>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;">
            <div style="height:26px;border-radius:50%;background:#FFFFFF;border:1px solid #9A9890;margin:0 auto;width:26px;"></div>
            <div style="height:26px;border-radius:50%;background:#FF4F00;border:1px solid #C23B00;margin:0 auto;width:26px;"></div>
            <div style="height:26px;border-radius:50%;background:#3B82F6;border:1px solid #1D4ED8;margin:0 auto;width:26px;"></div>
            <div style="height:26px;border-radius:50%;background:#262626;border:1px solid #171717;margin:0 auto;width:26px;"></div>
          </div>
        </div>
      `
    },
    impostor: {
      badgeReveal: '假 · 仿制样本（软圆角 + 彩色扩散投影）',
      xraySpec: {
        id: 'q-te-fake',
        rOuter: 22,
        rInner: 18,
        padding: 18,
        curveType: 'circle',
        isImpostor: true,
        curveLabel: '软萌大圆角 R=22px',
        concentricLabel: 'R_out 22 ≠ R_in 18 + P 18',
        materialLabel: '28px 橙色扩散投影 + 圆体字'
      },
      readout: [
        ['轮廓锐度', '22px 软萌大圆角，完全丢失合成器机壳感', 'bad'],
        ['排印系统', '几何圆润字体替代精密等宽丝印', 'bad'],
        ['光影错误', '滥用橙色彩色扩散阴影，破坏工业冷静感', 'bad']
      ],
      html: `
        <div class="quiz-specimen-card card-te-fake" data-xray-card>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;font-size:12px;font-weight:700;">
            <span>OP-Field Synth</span>
            <span style="background:#FF4F00;color:#FFF;padding:2px 10px;border-radius:999px;font-size:10px;">REC</span>
          </div>
          <div style="background:linear-gradient(135deg,#FF4F00,#FB923C);color:#FFF;padding:14px;border-radius:18px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div style="font-size:10px;opacity:0.85;">Tempo</div>
              <div style="font-size:24px;font-weight:700;line-height:1;">124.0</div>
            </div>
            <span style="font-size:12px;background:rgba(255,255,255,0.25);padding:4px 10px;border-radius:999px;">Playing</span>
          </div>
          <div style="display:flex;justify-content:space-between;gap:8px;">
            <button type="button" tabindex="-1" style="flex:1;border:none;border-radius:999px;padding:8px;background:#111827;color:#FFF;font-size:12px;font-weight:600;">Play</button>
            <button type="button" tabindex="-1" style="flex:1;border:none;border-radius:999px;padding:8px;background:#FF4F00;color:#FFF;font-size:12px;font-weight:600;">Record</button>
          </div>
        </div>
      `
    }
  },
  {
    id: 'stripe',
    brand: 'Stripe',
    prompt: '样本 A vs 样本 B：谁是真 Stripe 金融级精密支付卡？',
    hint: 'Stripe 的极光渐变永远在画布外围，核心支付表单保持白底、极细边框和金融级清晰度。',
    stageClass: 'stage-stripe-slate',
    verdict: '真 Stripe 把极光渐变留给外层视觉锚点，表单本体始终是 10px 锐利白卡配双层微影与深靛蓝字体；冒牌货把整张支付表单泡在紫粉渐变里，信任感瞬间崩塌。',
    authentic: {
      badgeReveal: '真 · Stripe（克制白卡 + 金融微影）',
      xraySpec: {
        id: 'q-stripe-real',
        rOuter: 10,
        rInner: 6,
        padding: 18,
        curveType: 'g2',
        isImpostor: false,
        curveLabel: '金融精密圆角 R=10px',
        concentricLabel: '1px #E3E8EE + 双层物理微影',
        materialLabel: '纯白表单 + #0A2540 深靛蓝字'
      },
      readout: [
        ['信任结构', '纯白表单载体 + 1px 细灰框，数据清晰零干扰', 'good'],
        ['投影层次', '双层物理微影（5px 漫射 + 1px 贴地影）', 'good'],
        ['色彩控制', '电光紫 #635BFF 仅聚焦在唯一主操作按钮', 'good']
      ],
      html: `
        <div class="quiz-specimen-card card-stripe-real" data-xray-card>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
            <span style="font-size:13px;font-weight:700;color:#0A2540;">Pro Plan · Monthly</span>
            <span style="font-family:var(--font-mono);font-size:14px;font-weight:700;color:#0A2540;">$49.00</span>
          </div>
          <div style="background:#F6F9FC;border:1px solid #E3E8EE;border-radius:6px;padding:9px 11px;font-family:var(--font-mono);font-size:12px;color:#425466;margin-bottom:10px;">4242 •••• •••• 4242</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;">
            <div style="background:#F6F9FC;border:1px solid #E3E8EE;border-radius:6px;padding:7px 10px;font-family:var(--font-mono);font-size:11.5px;color:#425466;">08 / 28</div>
            <div style="background:#F6F9FC;border:1px solid #E3E8EE;border-radius:6px;padding:7px 10px;font-family:var(--font-mono);font-size:11.5px;color:#425466;">CVC 842</div>
          </div>
          <button type="button" tabindex="-1" style="width:100%;border:none;border-radius:6px;padding:10px;background:#635BFF;color:#FFFFFF;font-size:13px;font-weight:600;box-shadow:0 2px 6px rgba(99,91,255,0.28);">Pay $49.00</button>
        </div>
      `
    },
    impostor: {
      badgeReveal: '假 · 仿制样本（整卡渐变 + 低信任感）',
      xraySpec: {
        id: 'q-stripe-fake',
        rOuter: 24,
        rInner: 18,
        padding: 20,
        curveType: 'circle',
        isImpostor: true,
        curveLabel: '失控大圆角 R=24px',
        concentricLabel: 'R_out 24 ≠ R_in 18 + P 20',
        materialLabel: '全卡紫粉渐变淹没支付字段'
      },
      readout: [
        ['信任结构', '高饱和渐变直接铺满支付表单，降低金融安全感', 'bad'],
        ['投影层次', '28% 黑重阴影显得浮夸沉重', 'bad'],
        ['色彩控制', '前景与背景争夺注意力，缺乏清晰主次', 'bad']
      ],
      html: `
        <div class="quiz-specimen-card card-stripe-fake" data-xray-card>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
            <span style="font-size:14px;font-weight:700;">Pro Plan · Monthly</span>
            <span style="font-family:var(--font-mono);font-size:15px;font-weight:700;">$49.00</span>
          </div>
          <div style="background:rgba(255,255,255,0.2);border-radius:18px;padding:9px 12px;font-family:var(--font-mono);font-size:12px;color:#FFFFFF;margin-bottom:10px;">4242 •••• •••• 4242</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;">
            <div style="background:rgba(255,255,255,0.2);border-radius:18px;padding:7px 12px;font-family:var(--font-mono);font-size:11.5px;">08 / 28</div>
            <div style="background:rgba(255,255,255,0.2);border-radius:18px;padding:7px 12px;font-family:var(--font-mono);font-size:11.5px;">CVC 842</div>
          </div>
          <button type="button" tabindex="-1" style="width:100%;border:none;border-radius:999px;padding:10px;background:#FFFFFF;color:#635BFF;font-size:13px;font-weight:700;">Pay $49.00</button>
        </div>
      `
    }
  }
];

function computeRank(score, total) {
  if (score === total) {
    return {
      grade: 'S 级',
      title: '游标卡尺级像素眼',
      roast: '1px 描边偏移和圆规死圆角都逃不过你的眼睛，可以直接去当 Design System 守门人。'
    };
  }
  if (score >= 4) {
    return {
      grade: 'A 级',
      title: '资深设计总监眼',
      roast: '几乎一眼穿透所有伪装，只差一点就能用肉眼直接反推 CSS Tokens。'
    };
  }
  if (score === 3) {
    return {
      grade: 'B 级',
      title: '视觉秩序敏感者',
      roast: '直觉在线，遇到高仿圆角和渐变伪装时偶尔会被迷惑，开启蓝图透视再复盘一次就通透了。'
    };
  }
  if (score >= 1) {
    return {
      grade: 'C 级',
      title: '渐变滤镜易感体质',
      roast: '容易被彩色投影和大圆角吸引注意力。往下读完六大识别层，再来复仇拿满分。'
    };
  }
  return {
    grade: 'D 级',
    title: '纯靠 Logo 认品牌',
    roast: '好消息：你正好是这份解剖图鉴最理想的第一批读者。'
  };
}

function renderReadoutRows(rows) {
  return rows
    .map(
      ([k, v, tone]) =>
        `<div class="xray-row"><span class="xray-key">${k}</span><span class="${tone === 'bad' ? 'xray-val-bad' : 'xray-val-good'}">${v}</span></div>`
    )
    .join('');
}

/**
 * Generates a crisp 960x540 downloadable PNG scorecard via Canvas 2D (zero dependencies).
 */
function downloadScorecardPng({ score, total, avgSec, rank, results }) {
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 540;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Archival Blueprint Dark Card Background
  ctx.fillStyle = '#14161A';
  ctx.fillRect(0, 0, 960, 540);

  // Subtle architectural grid
  ctx.strokeStyle = 'rgba(255,255,255,0.04)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 960; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 540);
    ctx.stroke();
  }
  for (let y = 0; y <= 540; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(960, y);
    ctx.stroke();
  }

  // Vermilion dashed inner border
  ctx.save();
  ctx.setLineDash([8, 6]);
  ctx.strokeStyle = 'rgba(214, 58, 47, 0.72)';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, 912, 492);
  ctx.restore();

  // Header metadata
  ctx.fillStyle = '#A09D95';
  ctx.font = '600 16px "JetBrains Mono", monospace';
  ctx.fillText('VISUAL ATLAS · ISSUE 04 // PIXEL-EYE BLIND AUDIT', 56, 72);

  // Stamp
  ctx.strokeStyle = '#D63A2F';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(774, 48, 130, 32);
  ctx.fillStyle = '#FF6B60';
  ctx.font = '700 15px "JetBrains Mono", monospace';
  ctx.fillText('VERIFIED', 802, 70);

  // Grade & Title
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 44px "Inter", "Noto Sans SC", sans-serif';
  ctx.fillText(`${rank.grade} · ${rank.title}`, 56, 154);

  // Roast subtitle
  ctx.fillStyle = '#C7C3B8';
  ctx.font = '400 20px "Inter", "Noto Sans SC", sans-serif';
  ctx.fillText(rank.roast.slice(0, 36), 56, 198);
  if (rank.roast.length > 36) {
    ctx.fillText(rank.roast.slice(36), 56, 228);
  }

  // Metrics strip
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.beginPath();
  ctx.moveTo(56, 266);
  ctx.lineTo(904, 266);
  ctx.moveTo(56, 368);
  ctx.lineTo(904, 368);
  ctx.stroke();

  const metrics = [
    [`${score} / ${total}`, '像素眼命中数'],
    [`${Math.round((score / total) * 100)}%`, '盲测准确率'],
    [`${avgSec}s`, '平均判断耗时']
  ];
  metrics.forEach(([val, lbl], idx) => {
    const mx = 56 + idx * 290;
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 38px "JetBrains Mono", monospace';
    ctx.fillText(val, mx, 318);
    ctx.fillStyle = '#9A978F';
    ctx.font = '400 16px "Inter", "Noto Sans SC", sans-serif';
    ctx.fillText(lbl, mx, 348);
  });

  // Per-round chips
  let rx = 56;
  const ry = 420;
  ctx.font = '600 15px "JetBrains Mono", monospace';
  results.forEach((r) => {
    const label = `${r.brand} ${r.correct ? '✓' : '✗'}`;
    const w = ctx.measureText(label).width + 26;
    ctx.fillStyle = r.correct ? 'rgba(126,226,168,0.12)' : 'rgba(255,139,130,0.12)';
    ctx.strokeStyle = r.correct ? '#7EE2A8' : '#FF8B82';
    ctx.lineWidth = 1.2;
    ctx.fillRect(rx, ry - 22, w, 32);
    ctx.strokeRect(rx, ry - 22, w, 32);
    ctx.fillStyle = r.correct ? '#7EE2A8' : '#FF8B82';
    ctx.fillText(label, rx + 13, ry);
    rx += w + 12;
  });

  // Footer URL
  ctx.fillStyle = '#7CC4E4';
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillText('tom61-bl.github.io/brand-aesthetics-deconstruction', 56, 488);

  const link = document.createElement('a');
  link.download = `pixel-eye-scorecard-${score}of${total}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export function initBlindLab() {
  const modeQuizBtn = document.getElementById('modeQuizBtn');
  const modeDualBtn = document.getElementById('modeDualBtn');
  const quizPane = document.getElementById('quizModePane');
  const dualPane = document.getElementById('dualModePane');
  const xrayToggle = document.getElementById('xrayToggle');

  // Mount True SVG Blueprint X-Ray on the Apple vs Google Dual Deck
  const dualAppleHost = document.getElementById('dualAppleHost');
  const dualGoogleHost = document.getElementById('dualGoogleHost');

  const dualAppleXRay = mountBlueprintXRay(dualAppleHost, () => ({
    id: 'dual-apple',
    rOuter: 26,
    rInner: 12,
    padding: 14,
    curveType: 'g2',
    isImpostor: false,
    curveLabel: 'G2 连续曲率 R=26px',
    concentricLabel: 'R_out 26 = R_in 12 + P 14',
    materialLabel: 'blur(28px) + 1px 高光描边'
  }));

  const dualGoogleXRay = mountBlueprintXRay(dualGoogleHost, () => ({
    id: 'dual-google',
    rOuter: 28,
    rInner: 20,
    padding: 22,
    curveType: 'circle',
    isImpostor: false,
    curveLabel: 'M3 几何圆角 R=28px',
    concentricLabel: '胶囊按钮 R=999px · P=22px',
    materialLabel: 'Tonal Surface 实色阶梯'
  }));

  let quizControllers = [];
  let activeMode = 'quiz';

  function setGlobalXRay(nextState) {
    if (!xrayToggle) return;
    xrayToggle.setAttribute('aria-pressed', String(nextState));
    const span = xrayToggle.querySelector('span');
    if (span) {
      span.textContent = nextState ? '关闭蓝图透视（X-Ray）' : '开启蓝图透视（X-Ray）';
    }
    dualAppleXRay.setActive(nextState);
    dualGoogleXRay.setActive(nextState);
    quizControllers.forEach((ctrl) => ctrl.setActive(nextState));
  }

  if (xrayToggle) {
    xrayToggle.addEventListener('click', () => {
      const curr = xrayToggle.getAttribute('aria-pressed') === 'true';
      setGlobalXRay(!curr);
    });
  }

  function switchMode(mode) {
    activeMode = mode;
    const isQuiz = mode === 'quiz';
    modeQuizBtn?.classList.toggle('active', isQuiz);
    modeDualBtn?.classList.toggle('active', !isQuiz);
    if (quizPane) quizPane.hidden = !isQuiz;
    if (dualPane) dualPane.hidden = isQuiz;

    // Refresh SVG positions after visibility change
    requestAnimationFrame(() => {
      if (isQuiz) {
        quizControllers.forEach((ctrl) => ctrl.update());
      } else {
        dualAppleXRay.update();
        dualGoogleXRay.update();
      }
    });
  }

  modeQuizBtn?.addEventListener('click', () => switchMode('quiz'));
  modeDualBtn?.addEventListener('click', () => switchMode('dual'));

  // --------------------------------------------------------------------------
  // 5-Round Interactive Blind Quiz Engine
  // --------------------------------------------------------------------------
  const quizKicker = document.getElementById('quizRoundKicker');
  const quizQuestion = document.getElementById('quizQuestion');
  const quizHint = document.getElementById('quizHint');
  const quizDots = document.getElementById('quizDots');
  const quizScorePill = document.getElementById('quizScorePill');
  const quizGrid = document.getElementById('quizGrid');
  const quizVerdict = document.getElementById('quizVerdict');
  const verdictHead = document.getElementById('verdictHead');
  const verdictProof = document.getElementById('verdictProof');
  const nextRoundBtn = document.getElementById('nextRoundBtn');
  const scorecardPanel = document.getElementById('scorecardPanel');

  if (!quizGrid) return { switchMode, setGlobalXRay };

  let roundIndex = 0;
  let roundLocked = false;
  let roundStartedAt = Date.now();
  let results = [];
  let authenticOnLeft = true;

  function renderDots() {
    if (!quizDots) return;
    quizDots.innerHTML = QUIZ_ROUNDS.map((r, idx) => {
      const res = results[idx];
      const cls = res ? (res.correct ? 'pass' : 'fail') : idx === roundIndex ? 'current' : '';
      return `<span class="quiz-dot ${cls}" title="Round ${idx + 1}: ${r.brand}"></span>`;
    }).join('');
    const score = results.filter((r) => r.correct).length;
    if (quizScorePill) {
      quizScorePill.textContent = `得分 ${score} / ${QUIZ_ROUNDS.length}`;
    }
  }

  function destroyQuizXRay() {
    quizControllers.forEach((c) => c.destroy());
    quizControllers = [];
  }

  function renderRound() {
    destroyQuizXRay();
    roundLocked = false;
    roundStartedAt = Date.now();
    const round = QUIZ_ROUNDS[roundIndex];
    // Alternate & shuffle A/B sides so position never leaks the answer
    authenticOnLeft = ((roundIndex + Math.floor(Math.random() * 2)) % 2) === 0;

    if (quizKicker) quizKicker.textContent = `ROUND 0${roundIndex + 1} / 0${QUIZ_ROUNDS.length} · 零 LOGO 盲测`;
    if (quizQuestion) quizQuestion.textContent = round.prompt;
    if (quizHint) quizHint.textContent = round.hint;

    if (quizVerdict) {
      quizVerdict.className = 'quiz-verdict';
    }
    if (scorecardPanel) {
      scorecardPanel.classList.remove('visible');
    }

    // Turn off X-Ray at the start of each blind round so users judge with naked eye first
    setGlobalXRay(false);

    const sides = authenticOnLeft
      ? [
          { slot: 'A', isAuth: true, data: round.authentic },
          { slot: 'B', isAuth: false, data: round.impostor }
        ]
      : [
          { slot: 'A', isAuth: false, data: round.impostor },
          { slot: 'B', isAuth: true, data: round.authentic }
        ];

    quizGrid.innerHTML = sides
      .map(
        (side) => `
        <div class="specimen-frame ${round.stageClass} quiz-pickable" data-slot="${side.slot}" data-auth="${side.isAuth ? '1' : '0'}" role="button" tabindex="0" aria-label="选择样本 ${side.slot}">
          <span class="specimen-badge" data-badge>样本 ${side.slot} · 身份已隐藏</span>
          <span class="pick-cta-chip" data-pick-chip>点击判定为真品</span>
          ${side.data.html}
          <div class="xray-spec-readout" aria-live="polite">
            ${renderReadoutRows(side.data.readout)}
          </div>
        </div>
      `
      )
      .join('');

    const frames = [...quizGrid.querySelectorAll('.specimen-frame')];
    frames.forEach((frame, idx) => {
      const side = sides[idx];
      const ctrl = mountBlueprintXRay(frame, () => side.data.xraySpec);
      quizControllers.push(ctrl);

      const handlePick = () => {
        if (roundLocked) return;
        roundLocked = true;
        const elapsedMs = Math.max(300, Date.now() - roundStartedAt);
        const isCorrect = side.isAuth;

        results[roundIndex] = {
          brand: round.brand,
          correct: isCorrect,
          elapsedMs
        };

        // Reveal authentic/impostor badges and highlight choice
        frames.forEach((f, fIdx) => {
          f.classList.remove('quiz-pickable');
          const s = sides[fIdx];
          const badge = f.querySelector('[data-badge]');
          const chip = f.querySelector('[data-pick-chip]');
          if (badge) {
            badge.textContent = s.data.badgeReveal;
            badge.classList.add(s.isAuth ? 'badge-authentic' : 'badge-impostor');
          }
          if (chip) {
            chip.textContent = f === frame ? (isCorrect ? '你的选择 ✓' : '你的选择 ✗') : s.isAuth ? '真品在这里' : '冒牌样本';
          }
          if (s.isAuth) {
            f.classList.add('picked-correct');
          } else if (f === frame) {
            f.classList.add('picked-wrong');
          }
        });

        // Auto-trigger True SVG Blueprint X-Ray proof on both cards!
        setGlobalXRay(true);
        renderDots();

        if (quizVerdict && verdictHead && verdictProof && nextRoundBtn) {
          quizVerdict.className = `quiz-verdict visible ${isCorrect ? 'is-correct' : 'is-wrong'}`;
          verdictHead.textContent = isCorrect
            ? `判定命中 · 耗时 ${(elapsedMs / 1000).toFixed(1)}s（已自动叠加蓝图 X-Ray 证据）`
            : `被高仿骗过了 · 正确答案是样本 ${authenticOnLeft ? 'A' : 'B'}（已自动叠加蓝图 X-Ray 拆穿）`;
          verdictProof.textContent = round.verdict;
          nextRoundBtn.textContent =
            roundIndex < QUIZ_ROUNDS.length - 1 ? `下一题：${QUIZ_ROUNDS[roundIndex + 1].brand} →` : '生成我的像素眼成绩单 →';
        }
      };

      frame.addEventListener('click', handlePick);
      frame.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handlePick();
        }
      });
    });

    renderDots();
  }

  function showScorecard() {
    if (!scorecardPanel) return;
    const total = QUIZ_ROUNDS.length;
    const score = results.filter((r) => r.correct).length;
    const totalMs = results.reduce((acc, r) => acc + (r?.elapsedMs || 0), 0);
    const avgSec = (totalMs / Math.max(1, results.length) / 1000).toFixed(1);
    const rank = computeRank(score, total);

    const certRank = document.getElementById('certRank');
    const certRoast = document.getElementById('certRoast');
    const certScore = document.getElementById('certScore');
    const certAcc = document.getElementById('certAcc');
    const certTime = document.getElementById('certTime');
    const certRounds = document.getElementById('certRounds');
    const shareSnippet = document.getElementById('shareSnippet');
    const copyScoreBtn = document.getElementById('copyScoreBtn');
    const downloadScoreBtn = document.getElementById('downloadScoreBtn');
    const retryQuizBtn = document.getElementById('retryQuizBtn');

    if (certRank) certRank.textContent = `${rank.grade} · ${rank.title}`;
    if (certRoast) certRoast.textContent = rank.roast;
    if (certScore) certScore.textContent = `${score} / ${total}`;
    if (certAcc) certAcc.textContent = `${Math.round((score / total) * 100)}%`;
    if (certTime) certTime.textContent = `${avgSec}s`;
    if (certRounds) {
      certRounds.innerHTML = results
        .map((r) => `<span class="cert-round-tag ${r.correct ? 'ok' : 'no'}">${r.brand} ${r.correct ? '✓' : '✗'}</span>`)
        .join('');
    }

    const roundLine = results.map((r) => `${r.brand}${r.correct ? '✓' : '✗'}`).join(' · ');
    const snippetText = `【审美像素眼盲测成绩单】我在《品牌美学语言解剖图鉴》拿到 ${score}/${total}（${rank.grade} · ${rank.title}），平均判断 ${avgSec}s。\n逐题战绩：${roundLine}\n去掉 Logo 你能认出几个？👉 https://tom61-bl.github.io/brand-aesthetics-deconstruction/`;

    if (shareSnippet) shareSnippet.textContent = snippetText;

    if (copyScoreBtn) {
      copyScoreBtn.onclick = () => {
        navigator.clipboard?.writeText(snippetText).catch(() => {});
        copyScoreBtn.textContent = '战绩文案已复制 ✓';
        setTimeout(() => {
          copyScoreBtn.textContent = '复制战绩文案';
        }, 1600);
      };
    }

    if (downloadScoreBtn) {
      downloadScoreBtn.onclick = () => {
        downloadScorecardPng({ score, total, avgSec, rank, results });
      };
    }

    if (retryQuizBtn) {
      retryQuizBtn.onclick = () => {
        roundIndex = 0;
        results = [];
        renderRound();
        quizPane?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    }

    scorecardPanel.classList.add('visible');
    scorecardPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  nextRoundBtn?.addEventListener('click', () => {
    if (roundIndex < QUIZ_ROUNDS.length - 1) {
      roundIndex += 1;
      renderRound();
    } else {
      showScorecard();
    }
  });

  // Boot in Quiz Mode
  switchMode('quiz');
  renderRound();

  return { switchMode, setGlobalXRay };
}
