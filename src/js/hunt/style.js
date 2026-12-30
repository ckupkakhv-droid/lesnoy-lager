import {hutRules} from "./hut-style.js";
export const rules=hutRules+`
#ui .sheet.tr-book>.sheet-h {background:linear-gradient(110deg,#223931,#365d45)!important}
.tr-book .tr-icon,.tr-book .tr-paw {width:34px;height:34px;flex-shrink:0;color:#6b4828;vertical-align:middle}
.tr-book .tr-wallet,.tr-row,.tr-heading,.tr-fee,.tr-two,.tr-wallet span {display:flex;align-items:center;gap:8px}
.tr-wallet {background:#ebd9b2;justify-content:space-between;padding:4px 13px;color:#234e3c;font-size:13px;
  min-height:33px;flex-shrink:0;border-bottom:1px solid #d3b77f;font-weight:800}
.tr-book .tr-wallet .tr-icon,.tr-book .tr-fee .tr-icon,.tr-gear button .tr-icon {width:21px;height:21px}
.tr-book .tr-row>div {flex:1;min-width:0;overflow-wrap:anywhere}
.tr-book .tr-row>div>span,.tr-book small {font-size:12px;color:#6c5431;display:block;font-weight:600}
.tr-book .tr-row .quarry-plate {height:44px;width:44px;border-radius:12px}
.tr-book .tr-fee {font-size:14px;color:#6c471c;gap:3px;white-space:nowrap;flex-shrink:0;font-variant-numeric:tabular-nums}
.tr-book .tr-heading {justify-content:space-between;padding:0 3px;color:#31513d}
.tr-book .tr-heading span {font-size:12px}
.tr-heading b {font-weight:850;font-size:16px}
.tr-book .tr-tabs {grid-template-columns:.94fr 1.1fr 1.52fr .95fr}
@media (max-height:500px) and (orientation:landscape) {
  #ui .tr-book .tr-tabs {grid-area:3/1/5/2;grid-template-columns:1fr;grid-template-rows:repeat(4,1fr)}
  .tr-book .tr-wallet {grid-area:2/1/3/2;flex-wrap:wrap;font-size:12px;padding:3px 8px;gap:4px}
  .tr-book .tr-wallet b {overflow-wrap:anywhere;line-height:1.04;flex:1}
  .tr-book .tr-notice {grid-area:4/1/5/2;z-index:2;display:grid;align-content:center}
  .tr-book:has(.tr-notice:not([hidden])) .tr-tabs {grid-row-end:4!important}
  #ui .tr-book .tr-banner {min-height:77px}
  .tr-banner>div {padding:17px 9px 9px!important}
}
@media (max-height:379px) and (orientation:landscape) {
  #ui .tr-book .tr-tabs {grid-area:3/1/5/2;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr}
}
.tr-book .tr-banner {position:relative;display:grid;align-content:end;border-radius:12px;overflow:hidden;
  color:#fff9dd;min-height:clamp(99px,16vh,142px);background:#205454}
.tr-banner .tr-scape {position:absolute;width:100%;height:100%;inset:0}
.tr-banner>div {isolation:isolate;background:linear-gradient(transparent,#132e2bef);padding:30px 12px 12px;
 text-shadow:0 2px 3px #18352e;font-size:21px;font-weight:800}
.tr-book .tr-banner small {font-size:11px;color:#ffdd92;letter-spacing:.066em;text-transform:uppercase;font-weight:800}
.tr-book .tr-rules {line-height:1.41;color:#4d452f;background:#f1e4c4;padding:9px 10px;border-radius:10px;font-weight:500;font-size:14px}
.tr-book .tr-rules summary {font-weight:750;color:#234534;cursor:pointer}
.tr-book .tr-rules p {margin:8px 0 0}
#ui .tr-book .tr-loan {font-size:13px;color:#785321;font-weight:600}
.tr-book .tr-two {margin-top:8px}
.tr-two>* {flex:1}
#ui .tr-book .tr-two .tr-warn {color:#893a20}
.tr-book .tr-orders {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}
#ui .tr-book .tr-order {flex-direction:column;padding:8px 4px;font-size:13px;width:100%}
#ui .tr-book .sea-body button[aria-pressed=true] {border:2px solid #336544;background:#def0cc;color:#214f39}
.tr-book .tr-order small,.tr-book .tr-leg small {margin-top:3px}
#ui .tr-book .sea-body .tr-leg {gap:9px;background:#fffbef;text-align:left;border-color:#d6bf8c}
.tr-leg>span:first-of-type {flex:1;min-width:0}
.tr-leg>.quarry-plate {width:37px;height:37px}
.tr-stars {color:#7a694f;white-space:nowrap;font-family:Arial,sans-serif;font-style:normal}
.tr-stars b {color:#e3982d;-webkit-text-stroke:.56px #8f591e}
.tr-zone {text-transform:uppercase;letter-spacing:.06em;font-size:12px;color:#65502f;padding:6px 0 0}
.tr-locked {font-size:13px;color:#655335}
#ui .tr-book .tr-gear .sea-buy {margin:0;min-width:66px}
.tr-book .tr-gear .tr-row>.tr-icon {width:40px;height:40px}
.tr-book .tr-results {text-align:center;display:grid;justify-items:center;gap:2px}
.tr-book .tr-results .tr-fee {font-size:17px}
.tr-book .tr-results .tr-stars {font-size:30px;letter-spacing:5px;line-height:1.26}
.tr-book .tr-results strong {font-size:19px;color:#285438}
.tr-book .tr-notice {flex:none;padding:9px 13px;background:#e4edbb;font-size:13px;color:#284737;text-align:center}
.tr-book .tr-print {text-align:center}
.tr-book .tr-print canvas {border:6px solid #fffdf6;box-shadow:0 2px 5px #39230c52;border-radius:4px;
 max-height:clamp(104px,26svh,240px);max-width:100%;width:auto;height:auto;transform:rotate(-1.5deg)}
@media(max-width:365px) {
  .tr-book .tr-row {gap:5px;flex-wrap:wrap}
  .tr-book .tr-fee {font-size:12px}
  .tr-book .tr-row .quarry-plate {width:37px;height:37px}
  #ui .tr-book .sea-card {padding:9px}
  #ui .tr-book .sea-body {padding:9px}
  .tr-book .tr-row strong {font-size:14px}
  .tr-book .tr-leg>.quarry-plate {width:28px;height:28px}
}
#ui.on-trail>:not(.trail-hud,.sheet-wrap) {display:none!important}
#ui .trail-hud[hidden],#ui .trail-hud [hidden]{display:none!important}
#ui .trail-hud {
  --pale:#fff2cf;--toast:#15362eef;--drop:0 3px 8px #081e1c47;
  box-sizing:border-box;position:absolute;inset:0;pointer-events:auto!important;touch-action:none;
  text-shadow:none;isolation:isolate;outline:none;
  font:650 15px/1.26 var(--ui-font);color:var(--pale);user-select:none;-webkit-user-select:none;
  background:linear-gradient(to bottom,#0e242d55,transparent 23%,transparent 71%,#0b202e77);overflow:hidden;
}
#ui .trail-hud * {box-sizing:border-box;touch-action:none}
#ui .trail-hud button {font:750 15px/1.13 var(--ui-font);text-shadow:none;color:#203e34;
  display:flex;align-items:center;justify-content:center;gap:6px;padding:5px 9px;
  background:linear-gradient(#fff5d5,#e7cca0);border:1.5px solid #a08857;border-radius:13px;
  pointer-events:auto;min-height:47px;min-width:0;cursor:pointer;box-shadow:0 2px 0 #533e28,0 3px 9px #10231e42;
  text-align:center;-webkit-tap-highlight-color:transparent}
#ui .trail-hud button:focus-visible {outline:3px solid #ffdc61;outline-offset:3px}
#ui .trail-hud button:disabled {cursor:default;filter:saturate(.6);opacity:.73}
#ui .trail-hud button .tr-paw,#ui .tr-advice .tr-paw {width:34px;height:34px;flex:none}
#ui .trail-hud .tr-icon {width:29px;height:29px;flex:none}
#ui .trail-hud .quarry-plate {width:37px;height:37px;box-shadow:none;border:1px solid #ddbd77;border-radius:11px}
.tr-top,.tr-dock,.tr-tips,.tr-wind {position:absolute;left:var(--sal,0px);right:var(--sar,0px);margin:auto;
 z-index:4;pointer-events:none}
.tr-top {top:calc(10px + var(--sat,0px));display:flex;justify-content:space-between;align-items:center;
  gap:6px;width:min(516px,calc(100% - var(--sal,0px) - var(--sar,0px) - 18px))}
.tr-site,.tr-wind,.tr-tips,#ui .trail-hud .tr-help,#ui .trail-hud .tr-back {
  border-radius:15px;background:var(--toast);box-shadow:var(--drop);border:1px solid #dbbd7899;color:var(--pale);
  padding:6px;display:flex;align-items:center;justify-content:center;gap:9px}
#ui .trail-hud .tr-help,#ui .trail-hud .tr-back {min-width:47px;gap:3px;flex-shrink:0}
#ui .trail-hud .tr-help {min-width:54px;padding-inline:5px}
#ui .trail-hud .tr-help .tr-icon {width:26px;height:26px}
.tr-site {padding-right:13px;flex:0 1 auto;min-width:0}
.tr-site>div {display:grid;gap:2px}
.tr-site b {font-size:16px}
.tr-site small {color:#f4cd83;font-size:11px;font-weight:750;text-transform:uppercase;letter-spacing:.06em}
.tr-site:after {content:"";display:none}
.tr-top:not(:has(.tr-help:not([hidden])))::after {content:"";width:47px}
.tr-wind {top:calc(67px + var(--sat,0px));width:min(254px,75vw);height:34px;gap:6px;display:flex;
  border-radius:18px;padding:3px 10px;font-size:14px}
.tr-wind b {font:900 25px/1 Arial;color:#cff1d7;margin-top:-3px}
.tr-sound {width:72px;height:9px;background:#0d2823;border:1px solid #90ab82;border-radius:8px;overflow:hidden}
.tr-sound i {width:100%;height:100%;display:block;background:linear-gradient(90deg,#c1d676,#ffd965);
 transform-origin:left}
.tr-loud .tr-sound i {background:#ed7d4a}
.tr-dock {width:min(458px,calc(100% - var(--sal,0px) - var(--sar,0px) - 20px));
  bottom:calc(13px + var(--sab,0px));display:grid;gap:8px;justify-items:center}
.tr-advice,.tr-controls {display:grid;justify-content:stretch;gap:8px;max-width:100%;width:100%}
.tr-advice {display:flex;align-items:center;background:var(--toast);padding:8px 13px;min-height:36px;
  justify-content:center;gap:9px;text-align:center;max-width:100%;width:fit-content;
  border-radius:17px;font-size:14px;border:1px solid #fff2c244;box-shadow:var(--drop)}
.tr-advice .tr-paw {color:#f9d782}
.trail-hud[data-phase=finish] .tr-dock {display:none}
.tr-advice span:empty {display:none}
.tr-three,.tr-pair {display:grid;gap:7px;grid-template-columns:repeat(3,minmax(0,1fr));width:100%}
.tr-pair { grid-template-columns:repeat(2,minmax(0,1fr)) }
#ui .trail-hud .tr-arrow {display:block}
#ui .trail-hud .tr-arrow svg {display:block;height:20px;width:20px;stroke:currentColor;stroke-width:3.3}
.tr-a-1 {transform:rotate(-45deg)}
.tr-a1 {transform:rotate(45deg)}
.tr-controls i:not(.quarry-plate) {font-style:normal;font-size:19px;font-weight:800}
#ui .trail-hud .tr-action,#ui .trail-hud .tr-quiet[aria-pressed=true],#ui .trail-hud .tr-choice.picked,
#ui .trail-hud .tr-pin.picked {color:#fff7d7;background:linear-gradient(#31795b,#23513c);border-color:#9bbf88}
#ui .trail-hud .tr-action {flex:1.42;min-height:51px;font-size:17px}
#ui .trail-hud .tr-choice.hint,#ui .trail-hud .tr-pin.hint {box-shadow:0 0 0 3px #ffda61,0 2px 9px #542a17}
#ui .trail-hud button:active:enabled {filter:brightness(.91)}
#ui .trail-hud .tr-quiet {max-width:225px}
.tr-controls>.tr-two {justify-content:center}
.tr-guides {position:absolute;inset:0;pointer-events:none}
#ui .trail-hud .tr-pin {position:absolute;top:-43px;left:-23px;min-height:43px;width:46px;color:#543d27;
   border-radius:50%;padding:5px;background:#f6dfaee8;border:1px solid #ffebc5;box-shadow:0 2px 4px #30201266;
   font:900 28px/1 var(--ui-font)}
#ui .trail-hud .tr-pin .tr-paw {width:27px;height:27px}
#ui .trail-hud .tr-pin:after {content:"";position:absolute;bottom:-6px;border:6px solid transparent;
  border-top:8px solid #f4dfaa;border-bottom:none;left:16px}
#ui .trail-hud[data-phase=approach] .tr-pin {color:#ffebbe;background:#253e33df}
.tr-tips {z-index:3;top:calc(117px + var(--sat,0px));padding:6px 13px;
 width:fit-content;max-width:min(91%,395px);font-size:14px;text-align:center;border-radius:18px}
.trail-hud[data-phase=track] .tr-tips,.trail-hud[data-phase=snare] .tr-tips,.trail-hud[data-phase=sight] .tr-tips {top:calc(72px + var(--sat,0px))}
.tr-echo {display:flex;align-items:center;gap:8px;justify-content:center}
#ui .trail-hud .tr-repeat {font-size:13px;min-height:42px}
#ui .trail-hud .tr-dots {display:flex;justify-content:center;align-items:center;gap:5px}
.tr-dots b {display:grid;place-items:center;min-width:33px;height:34px;
  background:var(--toast);color:#e0bb83;border-radius:10px;font-size:17px;border:1px solid #d6ca9b}
.tr-dots .played {background:#e8c373;color:#234e39}
#ui .trail-hud .tr-answer.playing {background:#ffe268;box-shadow:0 0 0 3px #fff3ae;filter:none;opacity:1}
.tr-knot {background:#19352de6;border:1px solid #eadc996e;border-radius:14px;padding:0 3px 4px}
.tr-ropes {display:block;width:100%;height:clamp(60px,12vh,102px)}
.tr-meter {height:17px;position:relative;border-radius:12px;background:#432e1fda;
  border:1px solid #201e14;box-shadow:inset 0 1px 3px #150b03,0 0 0 2px #dfbe82; margin:4px 10px 8px}
.tr-meter i {position:absolute;top:0;left:50%;height:100%;border-radius:8px;
  transform:translateX(-50%);background:linear-gradient(#cae68b,#6f9c50)}
.tr-meter b {position:absolute;left:0;top:-6px;bottom:-6px;width:100%;pointer-events:none}
.tr-meter b em {display:block;margin-left:-2.5px;width:5px;height:100%;border-radius:8px;background:white;box-shadow:0 0 0 1px #684717}
.tr-meter i:after {content:"";position:absolute;left:50%;top:0;height:100%;width:2px;background:#416231}
#ui .trail-hud .tr-action.on-target {background:linear-gradient(#4b9258,#276741);border-color:#ddfa8a}
.tr-focus {position:absolute;left:50%;top:48.2%;transform:translate(-50%,-50%);width:clamp(112px,26vmin,216px);
  aspect-ratio:1;border:1px solid #fff3d4d1;box-shadow:0 0 0 1px #2c382667;border-radius:50%;pointer-events:none}
.tr-focus.on-target {border-color:#edff88;box-shadow:0 0 0 2px #4e6d3fad}
.tr-focus.held {border:2px solid #b6ef92;box-shadow:0 0 0 2px #244232b3,0 0 0 7px #cee89d3d}
.tr-cross {width:100%;height:100%;display:grid;place-items:center}
.tr-cross:before,.tr-cross:after {content:"";position:absolute;width:35%;height:2px;
  background:#fff1b7;box-shadow:0 0 2px 1px #0008;border-radius:4px}
.tr-cross:after {transform:rotate(90deg)}
.tr-flash {position:absolute;inset:0;background:#fffae5;opacity:0;pointer-events:none;z-index:2}
@media(max-width:493px) {
  #ui .trail-hud button {font-size:14px;padding:5px 6px;gap:4px}
  #ui .trail-hud .tr-action {font-size:15px}
  .tr-site small {letter-spacing:.01em;font-size:10px}
  .tr-site b {font-size:14px}
}
@media(max-width:363px) {
  .tr-site b {font-size:13px}
  #ui .trail-hud button {font-size:13px}
  #ui .tr-top .quarry-plate {width:31px;height:31px}
  .tr-site {gap:4px;padding-right:5px}
  .tr-advice {font-size:13px}
  .tr-three,.tr-two {gap:5px}
}
@media(max-height:520px) and (orientation:landscape) {
  .tr-top {top:calc(5px + var(--sat,0px));width:calc(100% - var(--sal,0px) - var(--sar,0px) - 18px)}
  .tr-dock {width:min(432px,71vw);bottom:calc(7px + var(--sab,0px));gap:4px}
  #ui .trail-hud button {min-height:42px}
  #ui .trail-hud .tr-action {min-height:43px}
  .tr-advice {font-size:13px;min-height:27px;padding:4px 10px}
  #ui .tr-advice .tr-paw {width:26px;height:26px}
  .tr-site {padding:3px 10px 3px 4px}
  .tr-tips,.trail-hud[data-phase] .tr-tips {left:auto;top:calc(57px + var(--sat,0px));
    right:calc(7px + var(--sar,0px));max-width:27vw;font-size:12px;padding:6px 7px}
  .tr-wind {left:calc(7px + var(--sal,0px));right:auto;top:calc(57px + var(--sat,0px));
    width:min(30vw,186px);gap:4px;font-size:11px}
  #ui .tr-wind .tr-icon {width:22px}
  .tr-controls {gap:5px}
  .tr-guides {display:none}
  .tr-focus {top:45%;width:clamp(74px,26vmin,125px)}
  .tr-tips,.trail-hud[data-phase] .tr-tips {top:calc(59px + var(--sat,0px))}
  .tr-echo {gap:4px}
  #ui .tr-controls i:not(.quarry-plate) {font-size:15px}
  #ui .trail-hud .tr-choice {padding-inline:6px;gap:4px;font-size:14px}
  .tr-ropes {height:56px}
  .tr-meter {height:13px}
  .tr-echo {gap:6px}
  .tr-advice {padding:4px 8px}
  #ui .trail-hud[data-phase=approach] .tr-advice {display:none}
  #ui .trail-hud[data-phase=approach] .tr-tips {display:flex}
  #ui .trail-hud[data-phase=approach] .tr-controls {grid-template-columns:1fr;justify-items:center}
  #ui .trail-hud[data-phase=approach] .tr-controls .tr-two{width:100%}
}
`;
