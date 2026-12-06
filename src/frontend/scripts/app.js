@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');

:root {
  --ink: #172b35;
  --muted: #71818a;
  --muted-2: #9aa7ad;
  --paper: #f5f7f6;
  --surface: #ffffff;
  --line: #e7ece9;
  --navy: #112a36;
  --navy-2: #183b49;
  --teal: #2d897f;
  --teal-dark: #236e67;
  --teal-soft: #e9f4f1;
  --gold: #c99447;
  --shadow: 0 12px 35px rgba(20, 49, 59, .06);
  --radius: 16px;
}

* { box-sizing: border-box; }
[hidden] { display: none !important; }
html { min-width: 320px; background: var(--paper); }
body { margin: 0; color: var(--ink); background: var(--paper); font-family: 'DM Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; font-size: 14px; }
button, input, select, textarea { font: inherit; }
button, select { cursor: pointer; }
button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible { outline: 3px solid rgba(45, 137, 127, .24); outline-offset: 2px; }
a { color: inherit; text-decoration: none; }

.app-shell { min-height: 100vh; display: grid; grid-template-columns: 256px minmax(0, 1fr); }
.sidebar { position: sticky; top: 0; height: 100vh; display: flex; flex-direction: column; padding: 26px 17px 18px; color: #e9f0f1; background: var(--navy); overflow-y: auto; z-index: 10; }
.brand { display: flex; align-items: center; gap: 11px; padding: 0 11px 28px; }
.brand-mark { width: 35px; height: 35px; border: 1px solid rgba(255,255,255,.32); border-radius: 11px; position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 3px; transform: rotate(-4deg); }
.brand-mark span { display: block; width: 4px; border-radius: 5px; background: #75c6b8; }
.brand-mark span:nth-child(1) { height: 10px; opacity: .65; }
.brand-mark span:nth-child(2) { height: 18px; }
.brand-mark span:nth-child(3) { height: 13px; opacity: .8; }
.brand-copy { display: flex; flex-direction: column; gap: 2px; }
.brand-copy strong { font: 800 22px/1 'Manrope', sans-serif; letter-spacing: -.9px; color: #fff; }
.brand-copy small { color: #89a0a8; font-size: 8px; font-weight: 700; letter-spacing: 1.25px; }
.role-switcher { margin: 0 3px 23px; padding: 14px 13px 12px; background: rgba(255,255,255,.055); border: 1px solid rgba(255,255,255,.08); border-radius: 12px; }
.role-switcher label { display: block; margin-bottom: 8px; color: #a8bac0; font-size: 10px; font-weight: 700; letter-spacing: .9px; text-transform: uppercase; }
.role-switcher select { width: 100%; height: 38px; padding: 0 30px 0 10px; color: #f8fbfb; background: #1b3b48; border: 1px solid #31525d; border-radius: 8px; font-size: 12px; font-weight: 600; }
.role-switcher select option { color: #172b35; background: white; }
.role-switcher p { margin: 8px 0 0; color: #7e969e; font-size: 10px; }
.main-nav { display: flex; flex-direction: column; gap: 22px; }
.nav-group-label { padding: 0 12px; margin-bottom: 7px; color: #78919a; font-size: 9px; font-weight: 700; letter-spacing: 1.25px; text-transform: uppercase; }
.nav-items { display: grid; gap: 4px; }
.nav-item { width: 100%; min-height: 39px; display: flex; align-items: center; gap: 11px; padding: 0 12px; color: #a9bbc0; background: transparent; border: 0; border-radius: 9px; text-align: left; font-size: 12px; font-weight: 600; transition: background .18s ease, color .18s ease; }
.nav-item:hover { color: #fff; background: rgba(255,255,255,.07); }
.nav-item.active { color: #fff; background: #204e57; box-shadow: inset 3px 0 #75c6b8; }
.nav-icon { width: 17px; height: 17px; display: inline-flex; align-items: center; justify-content: center; color: #8ebbb4; font-size: 13px; font-weight: 700; }
.nav-item.active .nav-icon { color: #a1e0d2; }
.sidebar-footer { margin-top: auto; padding: 20px 7px 0; }
.connection-indicator { display: flex; gap: 9px; align-items: center; padding: 12px 11px; border-top: 1px solid rgba(255,255,255,.09); border-bottom: 1px solid rgba(255,255,255,.09); }
.connection-indicator > span { width: 7px; height: 7px; border-radius: 50%; background: #d7a75f; box-shadow: 0 0 0 4px rgba(215,167,95,.12); }
.connection-indicator div { display: flex; flex-direction: column; gap: 3px; }
.connection-indicator strong { font-size: 10px; color: #d9e4e6; }
.connection-indicator small { color: #8299a0; font-size: 9px; }
.sidebar-footnote { padding: 13px 10px 0; color: #6e8790; font-size: 9px; }

.main-area { min-width: 0; display: flex; flex-direction: column; }
.topbar { height: 76px; display: flex; align-items: center; justify-content: space-between; padding: 0 42px; background: rgba(255,255,255,.82); border-bottom: 1px solid var(--line); }
.topbar-left, .topbar-right { display: flex; align-items: center; }
.breadcrumb { display: flex; align-items: center; gap: 10px; color: #94a1a5; font-size: 9px; font-weight: 700; letter-spacing: 1.35px; }
.breadcrumb span:last-child { color: #52666e; }
.breadcrumb i { color: #c5cecb; font-style: normal; }
.topbar-right { gap: 12px; }
.prototype-pill { display: inline-flex; align-items: center; gap: 7px; margin-right: 9px; padding: 7px 10px; border: 1px solid #dcebe6; border-radius: 30px; color: #4d8078; background: #f3faf7; font-size: 9px; font-weight: 700; letter-spacing: .55px; }
.prototype-pill span { width: 6px; height: 6px; border-radius: 50%; background: #51a58f; }
.actor-avatar { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 50%; color: #276e66; background: #e5f1ed; font: 800 12px 'Manrope', sans-serif; }
.actor-heading { display: flex; flex-direction: column; gap: 3px; }
.actor-heading strong { color: #344a53; font-size: 11px; }
.actor-heading small { color: #96a3a7; font-size: 9px; }
.mobile-menu { display: none !important; }
.content-wrap { width: min(1180px, 100%); margin: 0 auto; padding: 39px 42px 44px; flex: 1; }
.page-footer { padding: 0 42px 22px; color: #a0abae; font-size: 10px; }

.page-heading { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin-bottom: 27px; }
.eyebrow { margin-bottom: 9px; color: var(--teal); font-size: 9px; font-weight: 800; letter-spacing: 1.45px; text-transform: uppercase; }
h1, h2, h3, p { margin-top: 0; }
h1, h2, h3 { font-family: 'Manrope', sans-serif; }
.page-heading h1 { margin: 0 0 9px; color: #1c333d; font-size: clamp(25px, 3vw, 33px); line-height: 1.15; font-weight: 800; letter-spacing: -1.2px; }
.page-heading p { max-width: 690px; margin: 0; color: #7c8b90; font-size: 13px; line-height: 1.65; }
.primary-button, .secondary-button { min-height: 41px; display: inline-flex; align-items: center; justify-content: center; gap: 9px; padding: 0 16px; border-radius: 9px; font-size: 11px; font-weight: 700; transition: transform .15s ease, background .15s ease; }
.primary-button { color: #fff; background: var(--teal); border: 1px solid var(--teal); box-shadow: 0 5px 13px rgba(45,137,127,.16); }
.primary-button:hover { background: var(--teal-dark); transform: translateY(-1px); }
.secondary-button { color: #52666e; background: #fff; border: 1px solid #dfe7e3; }
.secondary-button:hover { background: #f6faf8; }
.button-plus { font-size: 17px; line-height: 0; font-weight: 400; }

.dashboard-intro { position: relative; overflow: hidden; min-height: 205px; display: flex; align-items: center; justify-content: space-between; gap: 30px; padding: 34px 37px; margin-bottom: 21px; color: #fff; background: linear-gradient(118deg, #173744 0%, #245d62 100%); border-radius: 18px; box-shadow: var(--shadow); }
.dashboard-intro::after { content: ''; position: absolute; width: 310px; height: 310px; right: 2%; top: -170px; border: 1px solid rgba(255,255,255,.09); border-radius: 50%; box-shadow: 0 0 0 30px rgba(255,255,255,.025), 0 0 0 66px rgba(255,255,255,.02); }
.dashboard-intro-copy { position: relative; z-index: 1; max-width: 650px; }
.dashboard-intro .eyebrow { color: #9fd8ca; }
.dashboard-intro h1 { max-width: 590px; margin: 0 0 11px; color: #fff; font-size: clamp(26px, 3vw, 35px); line-height: 1.16; letter-spacing: -1.2px; }
.dashboard-intro p { max-width: 590px; margin: 0; color: #c4d7d8; font-size: 12px; line-height: 1.7; }
.intro-seal { position: relative; z-index: 1; width: 110px; height: 110px; flex: 0 0 110px; display: grid; place-items: center; border: 1px solid rgba(180,226,216,.28); border-radius: 50%; color: #b0e1d6; font: 800 28px 'Manrope', sans-serif; box-shadow: 0 0 0 11px rgba(255,255,255,.035), 0 0 0 25px rgba(255,255,255,.025); }
.intro-seal small { position: absolute; bottom: 26px; color: #9bc9c2; font: 700 7px 'DM Sans', sans-serif; letter-spacing: 1.3px; }

.section-heading { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin: 31px 0 14px; }
.section-heading h2 { margin: 0; color: #29424b; font-size: 16px; letter-spacing: -.35px; }
.section-heading p { margin: 3px 0 0; color: #96a2a5; font-size: 10px; }
.section-kicker { color: #8e9da0; font-size: 9px; font-weight: 700; letter-spacing: .7px; text-transform: uppercase; }
.quick-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 13px; }
.quick-card { min-height: 143px; padding: 19px; display: flex; flex-direction: column; align-items: flex-start; gap: 9px; background: var(--surface); border: 1px solid var(--line); border-radius: 14px; text-align: left; box-shadow: 0 4px 15px rgba(20,49,59,.025); transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease; }
.quick-card:hover { transform: translateY(-2px); border-color: #c9e0d8; box-shadow: var(--shadow); }
.quick-card-icon { width: 31px; height: 31px; display: grid; place-items: center; border-radius: 9px; color: #367f76; background: #edf6f2; font: 700 13px 'Manrope', sans-serif; }
.quick-card strong { color: #2a414b; font-size: 12px; }
.quick-card span:last-child { color: #859398; font-size: 10px; line-height: 1.5; }

.panel-grid { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(260px, .85fr); gap: 15px; }
.panel { padding: 21px 22px; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); box-shadow: 0 4px 15px rgba(20,49,59,.025); }
.panel h3 { margin: 0 0 6px; color: #2b424b; font-size: 13px; }
.panel-lead { margin-bottom: 17px; color: #8b999e; font-size: 10px; line-height: 1.6; }
.workflow-list { display: grid; gap: 0; }
.workflow-row { display: flex; align-items: flex-start; gap: 12px; padding: 12px 0; border-top: 1px solid #eef1ef; }
.workflow-row:first-child { border-top: 0; padding-top: 0; }
.workflow-number { width: 25px; height: 25px; flex: 0 0 25px; display: grid; place-items: center; color: #43857c; background: #edf6f2; border-radius: 8px; font: 700 10px 'Manrope', sans-serif; }
.workflow-row strong { display: block; margin: 1px 0 4px; color: #40565d; font-size: 10px; }
.workflow-row p { margin: 0; color: #93a0a3; font-size: 9px; line-height: 1.5; }
.scope-note { padding: 14px 15px; background: #f7faf8; border: 1px solid #e8efeb; border-radius: 11px; }
.scope-note .note-label { display: block; margin-bottom: 6px; color: #43877b; font-size: 8px; font-weight: 800; letter-spacing: .9px; text-transform: uppercase; }
.scope-note p { margin: 0; color: #78898e; font-size: 10px; line-height: 1.65; }
.scope-note strong { color: #49616a; }

.meta-strip { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 15px; }
.meta-chip { display: inline-flex; align-items: center; gap: 6px; padding: 6px 9px; border: 1px solid #e4ece8; border-radius: 7px; color: #708187; background: #fbfcfb; font-size: 9px; }
.meta-chip strong { color: #4f696f; font-weight: 700; }
.page-columns { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(260px, .7fr); gap: 15px; align-items: start; }
.action-panel { padding: 22px; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); box-shadow: 0 4px 15px rgba(20,49,59,.025); }
.action-panel h2 { margin: 0 0 6px; color: #2d454e; font-size: 15px; }
.action-panel > p { margin: 0 0 19px; color: #8b999d; font-size: 10px; line-height: 1.6; }
.empty-state { min-height: 190px; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 25px 20px; text-align: center; background: #fbfcfb; border: 1px dashed #dce6e1; border-radius: 12px; }
.empty-icon { width: 44px; height: 44px; display: grid; place-items: center; margin-bottom: 12px; border-radius: 13px; color: #4a8c80; background: #edf6f2; font: 800 15px 'Manrope', sans-serif; }
.empty-state h3 { margin: 0 0 6px; color: #435a61; font-size: 12px; }
.empty-state p { max-width: 360px; margin: 0; color: #91a0a3; font-size: 10px; line-height: 1.65; }
.empty-state .secondary-button { margin-top: 14px; }

.form-panel { display: none; margin-top: 16px; padding: 23px; background: #fff; border: 1px solid #dfe9e4; border-radius: var(--radius); box-shadow: var(--shadow); }
.form-panel.open { display: block; animation: reveal .18s ease-out; }
@keyframes reveal { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
.form-heading { display: flex; align-items: flex-start; justify-content: space-between; gap: 15px; margin-bottom: 20px; }
.form-heading h2 { margin: 0 0 5px; color: #29434c; font-size: 16px; }
.form-heading p { margin: 0; color: #91a0a3; font-size: 10px; line-height: 1.5; }
.close-form { width: 30px; height: 30px; border: 1px solid #e4ebe7; border-radius: 8px; color: #718388; background: #fff; font-size: 17px; }
.form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 15px 16px; }
.form-section-label { grid-column: 1 / -1; padding: 13px 0 0; margin-top: 1px; border-top: 1px solid #eef2ef; color: #46877d; font-size: 9px; font-weight: 800; letter-spacing: .9px; text-transform: uppercase; }
.form-section-label:first-child { padding-top: 0; border-top: 0; }
.field { min-width: 0; display: flex; flex-direction: column; gap: 7px; }
.field.full { grid-column: 1 / -1; }
.field label { color: #5b6e73; font-size: 10px; font-weight: 700; }
.field label .required { color: #c36b5d; margin-left: 2px; }
.field input, .field select, .field textarea { width: 100%; min-height: 39px; padding: 9px 11px; border: 1px solid #e0e8e3; border-radius: 8px; color: #344a52; background: #fcfdfc; outline: 0; font-size: 11px; transition: border-color .15s ease, box-shadow .15s ease; }
.field textarea { min-height: 86px; resize: vertical; line-height: 1.5; }
.field input::placeholder, .field textarea::placeholder { color: #b0bbbc; }
.field input:focus, .field select:focus, .field textarea:focus { border-color: #80b9ad; box-shadow: 0 0 0 3px rgba(45,137,127,.09); }
.field-hint { margin-top: -2px; color: #9aa7a9; font-size: 9px; line-height: 1.4; }
.form-actions { display: flex; justify-content: flex-end; gap: 9px; padding-top: 19px; margin-top: 20px; border-top: 1px solid #eef2ef; }
.form-feedback { display: none; margin-top: 15px; padding: 11px 13px; color: #5d756e; background: #eff7f3; border: 1px solid #dcece4; border-radius: 8px; font-size: 10px; line-height: 1.55; }
.form-feedback.show { display: block; }

.support-card { padding: 21px; background: #fff; border: 1px solid var(--line); border-radius: var(--radius); }
.support-card h3 { margin: 0 0 8px; color: #334c55; font-size: 12px; }
.support-card p { margin: 0; color: #87969a; font-size: 10px; line-height: 1.7; }
.support-card + .support-card { margin-top: 13px; }
.support-card.warning { background: #fffcf7; border-color: #f0e5d2; }
.support-card.warning h3 { color: #88683e; }
.support-card.warning p { color: #98876f; }
.support-card .tag { display: inline-flex; padding: 5px 7px; margin-bottom: 11px; border-radius: 6px; color: #967345; background: #f8f0e2; font-size: 8px; font-weight: 800; letter-spacing: .6px; text-transform: uppercase; }
.scope-list { display: grid; gap: 10px; margin-top: 14px; }
.scope-list div { display: flex; align-items: flex-start; gap: 8px; color: #809095; font-size: 9px; line-height: 1.5; }
.scope-list span { color: #569285; font-weight: 800; }
.planned-banner { display: flex; align-items: flex-start; gap: 12px; padding: 16px; margin-bottom: 16px; color: #7c694d; background: #fffaf1; border: 1px solid #efe2ca; border-radius: 11px; }
.planned-banner .planned-icon { width: 25px; height: 25px; flex: 0 0 25px; display: grid; place-items: center; border-radius: 7px; color: #9d7947; background: #f6ecd9; font-weight: 800; }
.planned-banner strong { display: block; margin-bottom: 4px; color: #80653d; font-size: 10px; }
.planned-banner p { margin: 0; color: #9a896f; font-size: 9px; line-height: 1.6; }

.toast { position: fixed; right: 25px; bottom: 24px; max-width: 380px; padding: 13px 16px; color: #fff; background: #183c48; border: 1px solid rgba(255,255,255,.12); border-radius: 10px; box-shadow: 0 12px 28px rgba(10,33,41,.2); font-size: 11px; line-height: 1.5; opacity: 0; transform: translateY(8px); pointer-events: none; transition: opacity .2s ease, transform .2s ease; z-index: 30; }
.toast.show { opacity: 1; transform: translateY(0); }
.icon-button { width: 34px; height: 34px; display: grid; place-items: center; color: #526970; background: #fff; border: 1px solid #e2e9e5; border-radius: 9px; }

@media (max-width: 1100px) {
  .app-shell { grid-template-columns: 230px minmax(0, 1fr); }
  .topbar { padding: 0 28px; }
  .content-wrap { padding: 32px 28px 38px; }
  .page-footer { padding: 0 28px 20px; }
  .quick-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 820px) {
  .app-shell { display: block; }
  .sidebar { position: fixed; left: 0; top: 0; width: 256px; transform: translateX(-105%); transition: transform .22s ease; box-shadow: 15px 0 35px rgba(13,37,45,.18); }
  .sidebar.open { transform: translateX(0); }
  .topbar { height: 66px; padding: 0 20px; }
  .mobile-menu { display: grid !important; margin-right: 12px; }
  .content-wrap { padding: 29px 20px 35px; }
  .page-footer { padding: 0 20px 18px; }
  .panel-grid, .page-columns { grid-template-columns: 1fr; }
  .intro-seal { width: 83px; height: 83px; flex-basis: 83px; font-size: 22px; }
  .intro-seal small { bottom: 18px; font-size: 6px; }
}
@media (max-width: 560px) {
  .topbar-right { gap: 8px; }
  .prototype-pill { display: none; }
  .actor-heading small { display: none; }
  .content-wrap { padding: 24px 15px 30px; }
  .topbar { padding: 0 15px; }
  .page-footer { padding: 0 15px 17px; }
  .page-heading { display: block; }
  .page-heading .primary-button { margin-top: 16px; }
  .dashboard-intro { min-height: auto; padding: 26px 23px; }
  .intro-seal { display: none; }
  .quick-grid { grid-template-columns: 1fr; }
  .quick-card { min-height: 112px; }
  .form-grid { grid-template-columns: 1fr; }
  .field.full, .form-section-label { grid-column: 1; }
  .form-panel, .action-panel, .support-card, .panel { padding: 18px; }
  .form-actions { flex-wrap: wrap; }
  .form-actions button { flex: 1; }
}
