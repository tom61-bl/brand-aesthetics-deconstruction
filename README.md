> **Part of the [Visual Atlas](https://github.com/tom61-bl/visual-atlas) 18-Volume Interactive Visual Aesthetics Flagship** ([Open Portal](https://tom61-bl.github.io/visual-atlas/) · [Issue 00 Manifesto](https://tom61-bl.github.io/visual-atlas/manifesto/))

# 品牌美学语言解剖图鉴 · Brand Aesthetics Deconstruction

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-D63A2F?style=for-the-badge)](https://tom61-bl.github.io/brand-aesthetics-deconstruction/)
[![Visual Atlas](https://img.shields.io/badge/Visual%20Atlas-Issue%2004%20of%2018-16171A?style=for-the-badge)](https://github.com/tom61-bl/visual-atlas)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-0B6E99?style=for-the-badge)](./LICENSE)
[![Content License: CC BY-SA 4.0](https://img.shields.io/badge/Content-CC%20BY--SA%204.0-545550?style=for-the-badge)](./LICENSE-CONTENT)

> **去掉 Logo，你凭什么 0.3 秒认出 Apple、Google、Linear、Braun 与 Teenage Engineering？**
> 5 轮零 Logo 像素眼盲测 + 真实卡片表面 SVG 蓝图 X-Ray 透视 + 7 大品牌参数调音台。
>
> **Strip away every logo. Can your eye spot authentic Apple, Google, Linear, Braun, and Teenage Engineering UI in 0.3 seconds?**
> An interactive curatorial design monograph with a 5-round blind A/B pixel-eye quiz, live on-card SVG architectural blueprint X-Ray, and a 7-brand token mixer.

---

<!-- HERO DEMO PREVIEW SLOT (Replace with 10s 60fps GIF/WebM recording of Blind Quiz + Live SVG Blueprint X-Ray) -->
<!-- ![Brand Aesthetics Blueprint X-Ray Demo](./assets/demo-xray-quiz.gif) -->

## 为什么做这期图鉴 / Why This Monograph

很多设计复盘只停留在配色表与形容词。本项目直接把品牌美学拆到可测量的几何与代码层：

- **真·蓝图 SVG 工程透视 (On-Card Blueprint X-Ray)**：直接在真实界面卡片表面叠加朱红工程标尺、G2 连续曲率（Squircle）与圆规死圆角的切点偏差、同心圆角嵌套公式（`R_out = R_in + P`）、像素留白箭头与材质引线。
- **真盲测计分实验室 (5-Round Blind A/B Pixel-Eye Quiz)**：先隐藏全部品牌名，在真品与高仿之间盲选；落子瞬间自动叠加 SVG 蓝图 X-Ray 揭晓破绽，5 轮后生成可复制战绩文案与可下载 PNG 的**审美像素眼盲测成绩单**。
- **7 大品牌参数调音台 & 同物七变 (CAD Parameter Mixer & Morph Lab)**：实时拧动圆角、留白、字距、材质、字体与强调色，一键导出 CSS Variables，并支持实时叠加蓝图 X-Ray 校验同心曲率。
- **零构建静态架构 (Zero-Build Static Modules)**：原生 ES Modules + 模块化 CSS Tokens，直接双击打开或托管 GitHub Pages 零依赖运行。

---

## Visual Atlas 系列五联作 / The 5-Part Series

| Issue | 刊名 / Title | 在线体验 / Live Demo |
| :--- | :--- | :--- |
| **00** | 《美的宣言》 Manifesto of Beauty | [tom61-bl.github.io/visual-atlas/manifesto](https://tom61-bl.github.io/visual-atlas/manifesto/) |
| **01** | 《字体志》 Typography Atlas | [tom61-bl.github.io/font-magazine-v1](https://tom61-bl.github.io/font-magazine-v1/) |
| **02** | 《色彩志》 Color Atlas | [tom61-bl.github.io/color-atlas](https://tom61-bl.github.io/color-atlas/) |
| **03** | 《光影志》 Light & Shadow Atlas | [tom61-bl.github.io/light-shadow](https://tom61-bl.github.io/light-shadow/) |
| **04** | **《品牌美学语言解剖图鉴》 Brand Anatomy (Current)** | **[tom61-bl.github.io/brand-aesthetics-deconstruction](https://tom61-bl.github.io/brand-aesthetics-deconstruction/)** |

---

## 目录结构 / Architecture

```text
brand-aesthetics-deconstruction/
├── index.html              # 策展画册主文档 / Curatorial monograph HTML
├── css/
│   ├── tokens.css          # 档案硫酸纸、碳黑墨与朱红蓝图令牌 / Design tokens
│   ├── monograph.css       # 画册网格、系列眉标与 390px 响应式 / Editorial layout
│   └── interactive.css     # 盲测、蓝图叠层、成绩单与调音台样式 / Interactive labs
├── js/
│   ├── blueprint-xray.js   # G2 曲率与同心圆角纯数学 + 实时 SVG 引擎 / Blueprint X-Ray engine
│   ├── blind-quiz.js       # 5 轮像素眼盲测 + Canvas PNG 成绩单导出 / Blind A/B quiz
│   ├── labs.js             # Material You、动效物理、调音台、同物七变与 DIY 配方器
│   └── main.js             # ES Module 入口 / Entry point
└── assets/                 # 10 张经典工业与建筑实拍标本 / Archival specimen photography
```

## 本地运行 / Run Locally

```bash
# Any static HTTP server works (ES modules require HTTP, not file://)
npx serve .
# or
python -m http.server 8080
```

---

## GitHub 仓库元数据参考 / Repository Metadata

| Field | Recommended Value |
| :--- | :--- |
| **Description** | Interactive brand aesthetics monograph: 5-round blind A/B UI quiz, live on-card SVG G2 squircle & concentric-radius blueprint X-Ray, and 7-brand token mixer (Apple, Google, Linear, Braun, TE, Stripe). |
| **Homepage** | `https://tom61-bl.github.io/brand-aesthetics-deconstruction/` |
| **Topics** | `design-system`, `brand-identity`, `ui-design`, `visual-design`, `squircle`, `design-tokens`, `apple-hig`, `material-design`, `svg-blueprint`, `interactive-learning`, `frontend`, `visual-atlas` |

---

## 双重许可 / Dual License

- **代码部分 / Code (`*.html`, `css/*`, `js/*`)**：[MIT License](./LICENSE)
- **原创图文与策展内容 / Editorial Copy & Diagrams**：[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- `assets/` 中的历史产品与建筑摄影素材源自 Wikimedia Commons，遵循各自原署名许可。
