/* ===================================================================
   Verve Core — Design System
   Palette:  --porcelain (bg), --ink (text/near-black green),
             --sage (secondary botanical), --copper (signature accent),
             --steel (data/science neutral), --line (hairline borders)
   Type:     Fraunces (display serif) / Inter (body) / JetBrains Mono (data)
   =================================================================== */

:root{
  --porcelain: #EDEEE7;
  --porcelain-deep: #E2E4DA;
  --ink: #12160F;
  --ink-70: rgba(18,22,15,.7);
  --ink-45: rgba(18,22,15,.45);
  --sage: #6B7A63;
  --sage-dim: #8A9683;
  --copper: #A6672B;
  --copper-deep: #8A5320;
  --steel: #333B36;
  --line: rgba(18,22,15,.14);
  --line-strong: rgba(18,22,15,.28);
  --paper-on-ink: #EDEEE7;

  --font-display: "Fraunces", Georgia, serif;
  --font-body: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, Menlo, monospace;

  --space-1: .5rem;
  --space-2: .875rem;
  --space-3: 1.5rem;
  --space-4: 2.5rem;
  --space-5: 4rem;
  --space-6: 6.5rem;
  --space-7: 10rem;

  --max-w: 1320px;
  --radius-sm: 2px;
  --radius-md: 4px;
  --ease: cubic-bezier(.16,.84,.44,1);
  --dur: .7s;
}

/* ---------- Reset ---------- */
*, *::before, *::after{ box-sizing: border-box; }
html{ scroll-behavior: smooth; }
@media (prefers-reduced-motion: reduce){
  html{ scroll-behavior: auto; }
  *, *::before, *::after{ animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; scroll-behavior: auto !important; }
}
body{
  margin:0;
  background: var(--porcelain);
  color: var(--ink);
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}
img{ max-width:100%; display:block; }
a{ color: inherit; text-decoration:none; }
ul, ol{ margin:0; padding:0; list-style:none; }
h1,h2,h3,h4,p,dl,dd,blockquote,figure{ margin:0; }
button, input, select{ font-family: inherit; color: inherit; }
button{ background:none; border:none; cursor:pointer; }
table{ border-collapse: collapse; }

.sr-only{
  position:absolute; width:1px; height:1px; padding:0; margin:-1px;
  overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; border:0;
}
.skip-link{
  position:absolute; left:-999px; top:0; z-index:999;
  background:var(--ink); color:var(--porcelain); padding:.9rem 1.4rem;
  font-family:var(--font-mono); font-size:.8rem;
}
.skip-link:focus{ left:1rem; top:1rem; }

:focus-visible{ outline: 2px solid var(--copper); outline-offset: 3px; }

/* ---------- Grain overlay ---------- */
.grain{
  position: fixed; inset:0; z-index: 500; pointer-events:none;
  opacity: .035; mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* ---------- Type helpers ---------- */
.eyebrow{
  font-family: var(--font-mono);
  font-size: .72rem;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: var(--copper-deep);
  margin-bottom: var(--space-2);
  display:flex; align-items:center; gap:.6em;
}
.eyebrow::before{
  content:""; width:1.2em; height:1px; background: currentColor; display:inline-block;
}
.eyebrow--light{ color: var(--sage-dim); }

h1, h2, h3{ font-family: var(--font-display); font-weight: 480; letter-spacing: -.01em; }
h2{ font-size: clamp(1.9rem, 3.4vw, 3.1rem); line-height: 1.1; font-weight: 440; }
h3{ font-size: clamp(1.15rem, 1.7vw, 1.5rem); font-weight: 480; }

/* ---------- Layout helpers ---------- */
section{ position:relative; }
.container, section > div{ max-width: var(--max-w); margin-inline:auto; padding-inline: clamp(1.25rem, 4vw, 4rem); }

/* ---------- Reveal on scroll ---------- */
[data-reveal]{
  opacity: 0; transform: translateY(22px);
  transition: opacity var(--dur) var(--ease), transform var(--dur) var(--ease);
}
[data-reveal].is-visible{ opacity: 1; transform: translateY(0); }

/* ---------- Buttons ---------- */
.btn{
  display:inline-flex; align-items:center; justify-content:center; gap:.5rem;
  padding: 1rem 1.9rem;
  font-size: .88rem; letter-spacing: .01em; font-weight: 500;
  border-radius: var(--radius-sm);
  transition: transform .35s var(--ease), background .35s var(--ease), color .35s var(--ease), border-color .35s var(--ease);
  position:relative;
}
.btn--primary{ background: var(--ink); color: var(--porcelain); }
.btn--primary:hover{ background: var(--copper-deep); transform: translateY(-2px); }
.btn--ghost{ border:1px solid var(--line-strong); color: var(--ink); background:transparent; }
.btn--ghost:hover{ border-color: var(--ink); background: var(--ink); color: var(--porcelain); transform: translateY(-2px); }
.btn--full{ width:100%; }
.btn--nav{ background: var(--ink); color: var(--porcelain); padding: .7rem 1.4rem; font-size:.82rem; }
.btn--nav:hover{ background: var(--copper-deep); }

.tag-dotted{
  display:inline-block; font-family: var(--font-mono); font-size:.68rem; letter-spacing:.1em; text-transform:uppercase;
  color: var(--copper-deep); border-bottom: 1px dotted var(--copper-deep); padding-bottom:1px; margin-right:.6em;
}

/* =========================================================
   NAV
   ========================================================= */
.nav{
  position: sticky; top:0; z-index: 400;
  background: rgba(237,238,231,.86);
  backdrop-filter: blur(14px) saturate(1.1);
  border-bottom: 1px solid var(--line);
}
.nav__inner{
  max-width: var(--max-w); margin-inline:auto; padding: 1.1rem clamp(1.25rem,4vw,4rem);
  display:flex; align-items:center; justify-content:space-between; gap:2rem;
}
.nav__mark{ display:flex; align-items:baseline; gap:.5rem; font-family: var(--font-display); font-size:1.15rem; letter-spacing:.01em; }
.nav__mark-symbol{ color: var(--copper); font-size:1.3rem; }
.nav__links{ display:flex; gap: 2rem; font-size:.86rem; }
.nav__links a{ position:relative; padding-bottom:2px; }
.nav__links a::after{ content:""; position:absolute; left:0; right:0; bottom:-2px; height:1px; background:var(--copper); transform:scaleX(0); transform-origin:left; transition: transform .3s var(--ease); }
.nav__links a:hover::after{ transform:scaleX(1); }
.nav__actions{ display:flex; align-items:center; gap:1.4rem; }
.nav__link-cta{ font-size:.84rem; color: var(--steel); }
.nav__burger{ display:none; width:34px; height:24px; position:relative; }
.nav__burger span{ position:absolute; left:0; right:0; height:1px; background:var(--ink); transition: transform .3s var(--ease), opacity .3s; }
.nav__burger span:first-child{ top:6px; }
.nav__burger span:last-child{ bottom:6px; }
.nav__mobile{ display:none; }

@media (max-width: 900px){
  .nav__links{ display:none; }
  .nav__link-cta{ display:none; }
  .nav__burger{ display:block; }
  .nav__mobile{
    position:fixed; inset: 65px 0 0 0; background: var(--porcelain); z-index:399;
    display:flex; flex-direction:column; gap: .2rem; padding: 1rem clamp(1.25rem,5vw,3rem) 2rem;
    transform: translateY(-8px); opacity:0; pointer-events:none;
    transition: transform .35s var(--ease), opacity .3s var(--ease);
  }
  .nav__mobile.is-open{ transform:none; opacity:1; pointer-events:auto; }
  .nav__mobile a{ padding: 1rem 0; border-bottom:1px solid var(--line); font-size:1.05rem; font-family: var(--font-display); }
  .nav__mobile .btn{ margin-top:1.2rem; }
}

/* =========================================================
   HERO
   ========================================================= */
.hero{
  padding-top: clamp(3rem, 7vw, 6rem);
  overflow:hidden;
}
.hero__field{ position:absolute; inset:0; z-index:0; pointer-events:none; }
.hero__specimen-line{ position:absolute; top:12%; left:0; right:0; height:1px; background: var(--line); }
.hero__specimen-line--2{ top:auto; bottom:8%; }
.hero__grid{
  position:relative; z-index:1;
  max-width: var(--max-w); margin-inline:auto; padding-inline: clamp(1.25rem,4vw,4rem);
  display:grid; grid-template-columns: 1.05fr .95fr; gap: clamp(2rem,5vw,5rem); align-items:center;
}
.hero__headline{ font-size: clamp(2.4rem, 5.4vw, 4.6rem); line-height: 1.03; margin: 1rem 0 1.6rem; }
.hero__headline em{ font-style: italic; color: var(--copper-deep); }
.hero__sub{ max-width: 46ch; color: var(--ink-70); font-size: 1.05rem; margin-bottom: 2.2rem; }
.hero__actions{ display:flex; gap:1rem; flex-wrap:wrap; margin-bottom: 1.4rem; }
.hero__disclaimer{ font-family: var(--font-mono); font-size:.72rem; color: var(--ink-45); max-width: 42ch; line-height:1.6; }

.hero__visual{ position:relative; }
.hero__product-frame{
  position:relative; aspect-ratio: 4/5; border-radius: var(--radius-md);
  background: linear-gradient(160deg, var(--steel), var(--ink));
  display:flex; align-items:center; justify-content:center;
  overflow:hidden;
}
.hero__product-frame img{
  width:100%; height:100%; object-fit:cover; object-position: center;
}
.hero__product-placeholder{
  color: rgba(237,238,231,.55); font-family:var(--font-mono); font-size:.78rem; letter-spacing:.06em;
  border:1px dashed rgba(237,238,231,.3); padding: 2rem 1.4rem; text-align:center; width:70%;
}
.hero__tag{
  position:absolute; background: var(--porcelain); padding:.7rem 1rem; border-radius: var(--radius-sm);
  display:flex; flex-direction:column; gap:.2rem; box-shadow: 0 18px 40px rgba(18,22,15,.18);
}
.hero__tag-label{ font-family:var(--font-mono); font-size:.62rem; letter-spacing:.08em; text-transform:uppercase; color: var(--ink-45); }
.hero__tag-value{ font-size:.86rem; font-weight:500; }
.hero__tag--1{ top: 8%; left: -8%; }
.hero__tag--2{ bottom: 10%; right: -6%; }

.hero__marquee{
  margin-top: clamp(3rem,6vw,5.5rem);
  border-top:1px solid var(--line); border-bottom:1px solid var(--line);
  overflow:hidden; padding: 1rem 0;
}
.hero__marquee-track{
  display:flex; gap: 2rem; white-space:nowrap; width:max-content;
  font-family: var(--font-mono); font-size:.76rem; letter-spacing:.08em; text-transform:uppercase; color: var(--steel);
  animation: marquee 26s linear infinite;
}
@keyframes marquee{ from{ transform: translateX(0); } to{ transform: translateX(-50%); } }

@media (max-width: 900px){
  .hero__grid{ grid-template-columns: 1fr; }
  .hero__visual{ order:-1; max-width: 380px; margin-inline:auto; width:100%; }
  .hero__tag{ display:none; }
}

/* =========================================================
   STORY
   ========================================================= */
.story{ padding: var(--space-7) 0 var(--space-6); }
.story__headline{ max-width: 22ch; margin: .8rem 0 var(--space-6); }
.story__columns{ display:grid; grid-template-columns: repeat(3, 1fr); gap: clamp(2rem,4vw,3.5rem); border-top:1px solid var(--line); padding-top: var(--space-5); }
.story__num{ font-family: var(--font-mono); color: var(--copper); font-size:.8rem; }
.story__col h3{ margin: .8rem 0 .7rem; }
.story__col p{ color: var(--ink-70); font-size: .96rem; }
.story__quote{
  margin-top: var(--space-6); padding-top: var(--space-5); border-top:1px solid var(--line);
  max-width: 60ch;
}
.story__quote p{ font-family: var(--font-display); font-style: italic; font-size: clamp(1.3rem,2.4vw,1.9rem); line-height:1.4; color: var(--ink); }
.story__quote cite{ display:block; margin-top:1.2rem; font-family: var(--font-mono); font-size:.78rem; color: var(--ink-45); font-style:normal; }

@media (max-width: 800px){ .story__columns{ grid-template-columns:1fr; } }

/* =========================================================
   PRODUCT
   ========================================================= */
.product{ padding: var(--space-6) 0; background: var(--porcelain-deep); }
.product__header{ margin-bottom: var(--space-5); }
.product__header h2{ max-width: 20ch; margin-top:.8rem; }
.product__showcase{ display:grid; grid-template-columns: 1.15fr .85fr; gap: clamp(2rem,4vw,4rem); align-items:start; }
.product__hero-image{
  aspect-ratio: 5/4; border-radius: var(--radius-md); background: linear-gradient(150deg,#DAD9CD,#C7C6B7);
  display:flex; align-items:center; justify-content:center; color: var(--ink-45); font-family:var(--font-mono); font-size:.78rem;
  border: 1px dashed var(--line-strong); overflow:hidden;
}
.product__hero-image img{ width:100%; height:100%; object-fit:cover; }
.spec-list{ border-top:1px solid var(--line-strong); }
.spec-list__row{ display:grid; grid-template-columns: 1fr 1.4fr; gap:1rem; padding: 1.05rem 0; border-bottom:1px solid var(--line); }
.spec-list__row dt{ font-family: var(--font-mono); font-size:.74rem; text-transform:uppercase; letter-spacing:.06em; color: var(--ink-45); }
.spec-list__row dd{ font-size:.96rem; }

.product__variants{ margin-top: var(--space-6); }
.product__variants-title{ font-size:1.05rem; margin-bottom:1.4rem; font-family:var(--font-body); font-weight:600; }
.variant-row{ display:grid; grid-template-columns: repeat(3,1fr); gap:1.2rem; }
.variant-card{
  text-align:left; padding: 1.4rem; border:1px solid var(--line-strong); border-radius: var(--radius-md);
  display:flex; flex-direction:column; gap:.6rem; transition: border-color .3s var(--ease), transform .3s var(--ease);
  background: var(--porcelain);
}
.variant-card:hover{ transform: translateY(-3px); border-color: var(--ink); }
.variant-card[aria-pressed="true"]{ border-color: var(--copper); box-shadow: inset 0 0 0 1px var(--copper); }
.variant-card__swatch{ width:2rem; height:2rem; border-radius:50%; background: var(--swatch); }
.variant-card__name{ font-weight:600; }
.variant-card__desc{ font-size:.86rem; color: var(--ink-70); }

@media (max-width: 900px){ .product__showcase{ grid-template-columns:1fr; } .variant-row{ grid-template-columns:1fr; } }

/* =========================================================
   EVIDENCE
   ========================================================= */
.evidence{ padding: var(--space-6) 0; background: var(--ink); color: var(--porcelain); }
.evidence__header h2{ color: var(--porcelain); max-width: 26ch; margin-top:.8rem; }
.evidence__grid{ display:grid; grid-template-columns: repeat(2, 1fr); gap: 1px; background: rgba(237,238,231,.14); margin-top: var(--space-5); border: 1px solid rgba(237,238,231,.14); }
.evidence__card{ background: var(--ink); padding: clamp(1.6rem,3vw,2.6rem); }
.evidence__card-num{ font-family: var(--font-mono); color: var(--copper); font-size:.8rem; }
.evidence__card h3{ color: var(--porcelain); margin: .8rem 0 .7rem; }
.evidence__card p{ color: rgba(237,238,231,.68); font-size:.95rem; }
.evidence__card-link{ display:inline-block; margin-top:1rem; font-family: var(--font-mono); font-size:.78rem; color: var(--sage-dim); }
.evidence__research-list{ display:flex; flex-direction:column; gap:.6rem; font-family: var(--font-mono); font-size:.82rem; color: rgba(237,238,231,.68); }
.evidence__research-list li{ padding-left:1rem; border-left:1px solid rgba(237,238,231,.25); }
.evidence__card--boundary{ background: rgba(237,238,231,.04); }

@media (max-width: 800px){ .evidence__grid{ grid-template-columns:1fr; } }

/* =========================================================
   COMPOUNDS (signature interactive element)
   ========================================================= */
.compounds{ padding: var(--space-6) 0; }
.compounds__header h2{ max-width: 22ch; margin: .8rem 0 .6rem; }
.compounds__sub{ color: var(--ink-70); max-width: 44ch; }
.compounds__lab{
  margin-top: var(--space-5);
  display:grid; grid-template-columns: 280px 1fr; border: 1px solid var(--line-strong); border-radius: var(--radius-md); overflow:hidden;
  background: var(--porcelain);
}
.compounds__index{ border-right: 1px solid var(--line-strong); background: var(--porcelain-deep); }
.compound-tab{
  width:100%; text-align:left; display:flex; align-items:center; gap:.9rem;
  padding: 1.15rem 1.4rem; border-bottom: 1px solid var(--line);
  transition: background .25s var(--ease);
}
.compound-tab:hover{ background: rgba(166,103,43,.08); }
.compound-tab[aria-selected="true"]{ background: var(--ink); color: var(--porcelain); }
.compound-tab__id{ font-family: var(--font-mono); font-size:.72rem; color: var(--copper); }
.compound-tab[aria-selected="true"] .compound-tab__id{ color: var(--sage-dim); }
.compound-tab__name{ font-size:.92rem; font-weight:500; }

.compounds__detail{ position:relative; min-height: 380px; }
.compound-card{ display:grid; grid-template-columns: .8fr 1.2fr; height:100%; }
.compound-card__visual{
  background: linear-gradient(160deg,#D9D8CB,#C3C2B2); display:flex; align-items:center; justify-content:center;
  color: var(--ink-45); font-family:var(--font-mono); font-size:.74rem; text-align:center; padding:2rem;
  border-right:1px solid var(--line);
}
.compound-card__body{ padding: clamp(1.6rem,3vw,2.6rem); }
.compound-card__id{ font-family: var(--font-mono); font-size:.72rem; color: var(--copper-deep); text-transform:uppercase; letter-spacing:.08em; }
.compound-card__body h3{ margin: .5rem 0 .6rem; }
.compound-card__purpose{ color: var(--ink-70); margin-bottom:1.4rem; }
.compound-card__meta{ display:grid; gap:.8rem; padding: 1.2rem 0; border-top:1px solid var(--line); border-bottom:1px solid var(--line); margin-bottom:1.4rem; }
.compound-card__meta div{ display:flex; justify-content:space-between; gap:1rem; font-size:.88rem; }
.compound-card__meta dt{ color: var(--ink-45); font-family:var(--font-mono); font-size:.76rem; }
.compound-card__evidence{ font-size:.9rem; color: var(--ink-70); line-height:1.7; }

@media (max-width: 900px){
  .compounds__lab{ grid-template-columns:1fr; }
  .compounds__index{ display:flex; overflow-x:auto; border-right:none; border-bottom:1px solid var(--line-strong); }
  .compound-tab{ white-space:nowrap; border-bottom:none; border-right:1px solid var(--line); }
  .compound-card{ grid-template-columns:1fr; }
  .compound-card__visual{ border-right:none; border-bottom:1px solid var(--line); min-height:180px; }
}

/* =========================================================
   BENEFITS
   ========================================================= */
.benefits{ padding: var(--space-6) 0; background: var(--porcelain-deep); }
.benefits__header h2{ margin-top:.8rem; max-width: 24ch; }
.benefits__grid{ margin-top: var(--space-5); display:grid; grid-template-columns: repeat(4,1fr); gap:1px; background: var(--line-strong); border:1px solid var(--line-strong); }
.benefit-card{ background: var(--porcelain-deep); padding: 2rem 1.6rem; }
.benefit-card__mark{ font-size:1.6rem; color: var(--copper); }
.benefit-card h3{ font-family: var(--font-body); font-weight:600; font-size:1.02rem; margin: 1rem 0 .6rem; }
.benefit-card p{ font-size:.88rem; color: var(--ink-70); }

@media (max-width: 900px){ .benefits__grid{ grid-template-columns: 1fr 1fr; } }
@media (max-width: 560px){ .benefits__grid{ grid-template-columns: 1fr; } }

/* =========================================================
   STEPS
   ========================================================= */
.steps{ padding: var(--space-6) 0; background: var(--ink); color: var(--porcelain); }
.steps__header h2{ color: var(--porcelain); margin-top:.8rem; }
.steps__list{ margin-top: var(--space-5); border-top: 1px solid rgba(237,238,231,.16); }
.step{ display:grid; grid-template-columns: 90px 1fr; gap: 2rem; padding: 1.8rem 0; border-bottom: 1px solid rgba(237,238,231,.16); align-items:baseline; }
.step__num{ font-family: var(--font-display); font-style:italic; font-size:1.6rem; color: var(--copper); }
.step__body h3{ color: var(--porcelain); margin-bottom:.4rem; }
.step__body p{ color: rgba(237,238,231,.65); font-size:.94rem; max-width: 56ch; }

@media (max-width:600px){ .step{ grid-template-columns: 50px 1fr; gap:1.2rem; } }

/* =========================================================
   FINDER
   ========================================================= */
.finder{ padding: var(--space-6) 0; }
.finder__header h2{ margin: .8rem 0 .6rem; max-width: 26ch; }
.finder__sub{ color: var(--ink-70); max-width: 50ch; font-size:.92rem; }
.finder__widget{
  margin-top: var(--space-5); max-width: 640px; padding: clamp(2rem,4vw,3rem);
  border: 1px solid var(--line-strong); border-radius: var(--radius-md); background: var(--porcelain-deep);
  position:relative; overflow:hidden;
}
.finder__progress{ height:2px; background: var(--line-strong); border-radius:2px; margin-bottom: 2.2rem; overflow:hidden; }
.finder__progress-fill{ display:block; height:100%; width: 33%; background: var(--copper); transition: width .5s var(--ease); }
.finder__step-label{ font-family: var(--font-mono); font-size:.74rem; text-transform:uppercase; letter-spacing:.08em; color: var(--ink-45); }
.finder__stage h3{ margin: .8rem 0 1.6rem; max-width: 22ch; }
.finder__options{ display:flex; flex-direction:column; gap:.8rem; }
.finder-option{
  text-align:left; padding: 1rem 1.3rem; border:1px solid var(--line-strong); border-radius: var(--radius-sm);
  background: var(--porcelain); transition: border-color .25s var(--ease), background .25s var(--ease);
  font-size:.94rem;
}
.finder-option:hover{ border-color: var(--copper); background: rgba(166,103,43,.06); }
.finder__result h3{ margin: .8rem 0 .8rem; }
.finder__result p{ color: var(--ink-70); font-size:.95rem; margin-bottom:1rem; }
.finder__disclaimer{ font-family: var(--font-mono) !important; font-size:.74rem !important; color: var(--ink-45) !important; }
.finder__result-actions{ display:flex; gap:1rem; margin-top:1.6rem; flex-wrap:wrap; }

/* =========================================================
   PROOF
   ========================================================= */
.proof{ padding: var(--space-6) 0; background: var(--ink); color: var(--porcelain); }
.proof__header h2{ color: var(--porcelain); margin-top:.8rem; }
.proof__grid{ margin-top: var(--space-5); display:grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: minmax(140px, auto); gap: 1px; background: rgba(237,238,231,.14); border:1px solid rgba(237,238,231,.14); }
.proof-card{ background: var(--ink); padding: 2rem; display:flex; flex-direction:column; justify-content:space-between; gap:1.4rem; }
.proof-card--lg{ grid-row: span 2; grid-column: span 1; }
.proof-card blockquote{ font-family: var(--font-display); font-style: italic; font-size: 1.15rem; line-height:1.5; color: var(--porcelain); }
.proof-card--lg blockquote{ font-size: 1.4rem; }
.proof-card figcaption{ font-family: var(--font-mono); font-size:.76rem; color: var(--sage-dim); }
.proof-card figcaption span{ color: rgba(237,238,231,.4); }
.proof__footnote{ margin-top: 1.6rem; font-family: var(--font-mono); font-size:.72rem; color: rgba(237,238,231,.4); }

@media (max-width:900px){ .proof__grid{ grid-template-columns: 1fr 1fr; } .proof-card--lg{ grid-column: span 2; grid-row: span 1; } }
@media (max-width:600px){ .proof__grid{ grid-template-columns: 1fr; } .proof-card--lg{ grid-column: span 1; } }

/* =========================================================
   COMPARE
   ========================================================= */
.compare{ padding: var(--space-6) 0; }
.compare__header h2{ margin-top:.8rem; max-width: 24ch; }
.compare__table-wrap{ margin-top: var(--space-5); overflow-x:auto; border: 1px solid var(--line-strong); border-radius: var(--radius-md); }
.compare__table{ width:100%; min-width: 620px; }
.compare__table th, .compare__table td{ text-align:left; padding: 1.1rem 1.4rem; font-size:.92rem; border-bottom: 1px solid var(--line); }
.compare__table thead th{ font-family: var(--font-mono); font-size:.74rem; text-transform:uppercase; letter-spacing:.06em; color: var(--ink-45); font-weight:500; background: var(--porcelain-deep); }
.compare__table tbody th{ font-weight: 500; color: var(--ink-70); }
.compare__table-highlight{ background: rgba(166,103,43,.07); font-weight:500; }
.compare__footnote{ margin-top: 1.2rem; font-family: var(--font-mono); font-size:.72rem; color: var(--ink-45); }

/* =========================================================
   SHOP
   ========================================================= */
.shop{ padding: var(--space-6) 0; background: var(--porcelain-deep); }
.shop__header h2{ color: var(--porcelain); margin-top:.8rem; }
.shop__header{ }
.shop__header h2{ color: var(--ink); }
.shop__panel{ margin-top: var(--space-5); display:grid; grid-template-columns: 1fr 1fr; gap: clamp(2rem,4vw,4rem); border: 1px solid var(--line-strong); border-radius: var(--radius-md); overflow:hidden; background: var(--porcelain); }
.shop__visual{
  background: linear-gradient(150deg,#D9D8CB,#BEBDAD); min-height: 420px; display:flex; align-items:center; justify-content:center;
  color: var(--ink-45); font-family: var(--font-mono); font-size:.78rem; padding:0; text-align:center; overflow:hidden;
}
.shop__visual img{ width:100%; height:100%; object-fit:cover; }
.shop__config{ padding: clamp(1.8rem,3vw,3rem); }
.shop__config h3{ margin-bottom:.5rem; }
.shop__desc{ color: var(--ink-70); font-size:.92rem; margin-bottom: 1.8rem; }
.shop__field{ margin-bottom: 1.5rem; }
.shop__field-label{ display:block; font-family: var(--font-mono); font-size:.72rem; text-transform:uppercase; letter-spacing:.07em; color: var(--ink-45); margin-bottom:.6rem; }
.shop__pill-group{ display:flex; gap:.6rem; flex-wrap:wrap; }
.shop__pill{ padding:.6rem 1rem; border:1px solid var(--line-strong); border-radius: 999px; font-size:.84rem; transition: all .25s var(--ease); }
.shop__pill[aria-checked="true"]{ background: var(--ink); color: var(--porcelain); border-color: var(--ink); }
.shop__toggle{ display:flex; border:1px solid var(--line-strong); border-radius: var(--radius-sm); overflow:hidden; }
.shop__toggle-btn{ flex:1; padding:.85rem 1rem; font-size:.84rem; text-align:center; display:flex; align-items:center; justify-content:center; gap:.5rem; }
.shop__toggle-btn.is-active{ background: var(--ink); color: var(--porcelain); }
.shop__toggle-badge{ font-family: var(--font-mono); font-size:.68rem; background: var(--copper); color: var(--porcelain); padding:.15rem .45rem; border-radius:3px; }
.shop__select{ width:100%; padding: .85rem 1rem; border:1px solid var(--line-strong); border-radius: var(--radius-sm); background: var(--porcelain); font-size:.9rem; }
.shop__stepper{ display:inline-flex; align-items:center; border:1px solid var(--line-strong); border-radius: var(--radius-sm); }
.shop__stepper button{ padding:.7rem 1.1rem; font-size:1.1rem; }
.shop__stepper span{ padding:0 1.2rem; font-size:.94rem; min-width:2rem; text-align:center; }
.shop__price-row{ display:flex; align-items:baseline; gap:.8rem; margin: 1.8rem 0 1.2rem; }
.shop__price{ font-family: var(--font-display); font-size:1.9rem; }
.shop__price-sub{ font-size:.78rem; color: var(--ink-45); }
.shop__price-sub a{ text-decoration: underline; text-underline-offset: 3px; }
.shop__assurances{ margin-top: 1.4rem; display:flex; flex-direction:column; gap:.5rem; font-size:.82rem; color: var(--ink-70); }
.shop__assurances li::before{ content:"— "; color: var(--copper); }

.subscription-info{ margin-top: var(--space-6); padding-top: var(--space-5); border-top:1px solid var(--line-strong); }
.subscription-info h3{ margin-bottom: var(--space-4); }
.subscription-info__grid{ display:grid; grid-template-columns: repeat(4,1fr); gap: 2rem; }
.subscription-info__icon{ font-size:1.3rem; color: var(--copper); }
.subscription-info__grid h4{ font-family:var(--font-body); font-weight:600; margin: .8rem 0 .4rem; font-size:.96rem; }
.subscription-info__grid p{ font-size:.85rem; color: var(--ink-70); }

@media (max-width:900px){ .shop__panel{ grid-template-columns:1fr; } .subscription-info__grid{ grid-template-columns: 1fr 1fr; } }
@media (max-width:560px){ .subscription-info__grid{ grid-template-columns: 1fr; } }

/* =========================================================
   JOURNAL
   ========================================================= */
.journal{ padding: var(--space-6) 0; }
.journal__header h2{ margin-top:.8rem; }
.journal__grid{ margin-top: var(--space-5); display:grid; grid-template-columns: repeat(4, 1fr); gap: 1.6rem; }
.journal-card--lg{ grid-column: span 2; grid-row: span 2; }
.journal-card__category{ font-family: var(--font-mono); font-size:.7rem; text-transform:uppercase; letter-spacing:.08em; color: var(--copper-deep); }
.journal-card__image{ margin: .8rem 0; aspect-ratio: 16/10; background: linear-gradient(150deg,#DAD9CD,#C7C6B7); display:flex; align-items:center; justify-content:center; color: var(--ink-45); font-family:var(--font-mono); font-size:.72rem; border-radius: var(--radius-sm); }
.journal-card h3{ margin: .8rem 0 .6rem; font-size: 1.05rem; }
.journal-card--lg h3{ font-size: clamp(1.3rem,2vw,1.7rem); }
.journal-card p{ color: var(--ink-70); font-size:.88rem; margin-bottom:.9rem; }
.journal-card__link{ font-family: var(--font-mono); font-size:.78rem; border-bottom:1px solid var(--ink); padding-bottom:2px; }

@media (max-width:900px){ .journal__grid{ grid-template-columns: 1fr 1fr; } .journal-card--lg{ grid-column: span 2; grid-row:auto; } }
@media (max-width:600px){ .journal__grid{ grid-template-columns: 1fr; } .journal-card--lg{ grid-column: span 1; } }

/* =========================================================
   FAQ
   ========================================================= */
.faq{ padding: var(--space-6) 0; background: var(--ink); color: var(--porcelain); }
.faq__header h2{ color: var(--porcelain); margin-top:.8rem; }
.faq__list{ margin-top: var(--space-5); border-top: 1px solid rgba(237,238,231,.16); }
.faq-item{ border-bottom: 1px solid rgba(237,238,231,.16); }
.faq-item__trigger{ width:100%; display:flex; justify-content:space-between; align-items:center; padding: 1.5rem 0; text-align:left; font-size:1.02rem; color: var(--porcelain); }
.faq-item__icon{ font-family: var(--font-mono); color: var(--copper); font-size:1.1rem; transition: transform .35s var(--ease); }
.faq-item__trigger[aria-expanded="true"] .faq-item__icon{ transform: rotate(45deg); }
.faq-item__panel{ max-height:0; overflow:hidden; transition: max-height .4s var(--ease); }
.faq-item__panel p{ padding-bottom: 1.5rem; color: rgba(237,238,231,.68); max-width: 60ch; font-size:.94rem; }
.faq-item__panel a{ text-decoration: underline; text-underline-offset:3px; color: var(--sage-dim); }

/* =========================================================
   TRUST
   ========================================================= */
.trust{ padding: var(--space-6) 0; }
.trust__header h2{ margin-top:.8rem; max-width: 24ch; }
.trust__grid{ margin-top: var(--space-5); display:grid; grid-template-columns: repeat(4,1fr); gap: 1.6rem; }
.trust-card{ padding: 1.8rem; border:1px solid var(--line-strong); border-radius: var(--radius-md); }
.trust-card__num{ font-family: var(--font-mono); color: var(--copper); font-size:.78rem; }
.trust-card h3{ font-family: var(--font-body); font-weight:600; font-size:1rem; margin: .9rem 0 .6rem; }
.trust-card p{ font-size:.86rem; color: var(--ink-70); }
.trust-card__badges{ display:flex; gap:.5rem; flex-wrap:wrap; margin-top:.4rem; }
.badge{ font-family: var(--font-mono); font-size:.68rem; padding:.35rem .6rem; border:1px dashed var(--line-strong); border-radius:3px; color: var(--ink-45); }
.trust__company{ margin-top: var(--space-5); padding-top: var(--space-5); border-top:1px solid var(--line-strong); max-width: 60ch; }
.trust__company h3{ font-family:var(--font-body); font-weight:600; margin-bottom:.6rem; font-size:1rem; }
.trust__company p{ color: var(--ink-70); font-size:.9rem; }

@media (max-width:900px){ .trust__grid{ grid-template-columns: 1fr 1fr; } }
@media (max-width:560px){ .trust__grid{ grid-template-columns: 1fr; } }

/* =========================================================
   FOOTER
   ========================================================= */
.footer{ background: var(--ink); color: rgba(237,238,231,.75); padding: var(--space-6) 0 var(--space-3); }
.footer__top{ max-width: var(--max-w); margin-inline:auto; padding-inline: clamp(1.25rem,4vw,4rem); display:grid; grid-template-columns: 1.2fr 2fr; gap: clamp(2rem,5vw,5rem); padding-bottom: var(--space-5); border-bottom: 1px solid rgba(237,238,231,.14); }
.footer__mark{ font-family: var(--font-display); font-size:1.3rem; color: var(--porcelain); display:flex; gap:.5rem; align-items:baseline; }
.footer__mark span{ color: var(--copper); }
.footer__brand p{ margin: .9rem 0 1.6rem; font-size:.88rem; max-width: 32ch; }
.footer__newsletter{ display:flex; max-width: 340px; border:1px solid rgba(237,238,231,.25); border-radius: var(--radius-sm); overflow:hidden; }
.footer__newsletter input{ flex:1; background:transparent; border:none; padding: .85rem 1rem; font-size:.86rem; color: var(--porcelain); }
.footer__newsletter input::placeholder{ color: rgba(237,238,231,.4); }
.footer__newsletter button{ padding: .85rem 1.2rem; background: var(--copper); color: var(--porcelain); font-size:.82rem; font-weight:500; }
.footer__cols{ display:grid; grid-template-columns: repeat(4, 1fr); gap: 2rem; }
.footer__col h4{ font-family: var(--font-mono); font-size:.72rem; text-transform:uppercase; letter-spacing:.08em; color: rgba(237,238,231,.45); margin-bottom: 1.1rem; }
.footer__col a{ display:block; font-size:.88rem; padding: .45rem 0; color: rgba(237,238,231,.75); transition: color .2s; }
.footer__col a:hover{ color: var(--porcelain); }
.footer__social{ max-width: var(--max-w); margin-inline:auto; padding: 1.6rem clamp(1.25rem,4vw,4rem); display:flex; gap:1.6rem; font-size:.84rem; }
.footer__legal{ max-width: var(--max-w); margin-inline:auto; padding: 0 clamp(1.25rem,4vw,4rem); font-size:.78rem; }
.footer__disclaimer{ margin-top:.8rem; color: rgba(237,238,231,.4); font-family: var(--font-mono); font-size:.7rem; line-height:1.7; max-width: 80ch; }

@media (max-width:900px){ .footer__top{ grid-template-columns:1fr; } .footer__cols{ grid-template-columns: 1fr 1fr; } }

/* ---------- Cursor (desktop only, decorative) ---------- */
.cursor-dot{
  position:fixed; width:10px; height:10px; border-radius:50%; background: var(--copper);
  pointer-events:none; z-index:600; transform: translate(-50%,-50%); mix-blend-mode: difference;
  opacity:0; transition: opacity .3s, transform .12s ease-out;
}
@media (hover:hover) and (pointer:fine){ .cursor-dot.is-active{ opacity: .7; } }
@media (hover:none), (pointer:coarse){ .cursor-dot{ display:none; } }
