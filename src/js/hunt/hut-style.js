export const hutRules=`
.tr-book .hut-box {display:inline-flex;align-items:center;gap:4px;vertical-align:middle;font-size:15px;
  color:#6b461e;font-variant-numeric:tabular-nums;white-space:nowrap}
#ui .tr-book .tr-gear .sea-buy:enabled .hut-box {color:#fff3cb}
.tr-book .hut-box .tr-icon {width:23px;height:23px}
.tr-book .tr-results>div {display:flex;align-items:center;gap:12px}
#ui .tr-book .sea-body .tr-hut-link {padding:8px 13px;background:linear-gradient(110deg,#275444,#35614a);gap:10px;
 color:#fdf1cc;border-color:#316048;font-size:16px;text-align:left;width:100%}
#ui .tr-book .sea-body .tr-hut-link span {flex:1}
#ui .tr-book .sea-body .tr-hut-link small {color:#edd597;margin-top:3px}
#ui .tr-book .sea-body .tr-hut-link .tr-icon {width:40px;height:40px}
.tr-book .hut-top {display:grid;gap:8px;grid-template-columns:minmax(0,1fr)}
.tr-book .hut-drawing {width:100%;border-radius:11px;border:1px solid #996f4c;display:block}
.tr-book .hut-tabs {display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.45fr) minmax(0,1.09fr) minmax(0,.82fr);gap:4px}
#ui .tr-book .sea-body .hut-tabs button {min-width:0;padding:4px;font-size:13px;border-radius:10px;min-height:44px}
#ui .tr-book .tr-leg .hut-box {font-size:13px;gap:1px}
.tr-book .tr-leg .hut-box .tr-icon {width:21px;height:21px}
.tr-book .hut-roll {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:9px 0 0}
.tr-book .hut-roll figure {display:grid;justify-items:center;gap:3px;min-width:0;margin:0;color:#745631;font-size:12px}
.tr-book .hut-roll figure>div {display:grid;width:100%;aspect-ratio:1;place-items:center;
background:#f1e4c4;border:1px dashed #c3a076;border-radius:8px;color:#c3a076}
.tr-book .hut-roll figure.lit>div {background:#fffaf0;border:4px solid #fffaf0;
border-radius:2px;box-shadow:0px 2px 6px #54381b42;transform:rotate(-2deg)}
.tr-book .hut-roll figure:nth-child(2)>div {transform:rotate(2deg)}
.tr-book .hut-roll figure>div>.tr-icon {opacity:.47}
.tr-book .hut-roll img {display:block;width:100%;aspect-ratio:1}
.tr-book .hut-roll figcaption {color:#654725;font-weight:650;font-size:13px}
.tr-book .hut-roll .tr-stars {font-size:15px}
#ui .trail-hud .tr-clue {flex-direction:column;gap:2px;min-height:72px;margin:0;font-size:13px}
#ui .trail-hud .tr-clue i {display:grid;place-items:center;min-height:29px;font-size:23px;color:#594022}
#ui .trail-hud .tr-clue.picked {background:#2b6546;color:#ffefb8}
#ui .trail-hud .tr-clue.picked i {color:#ffefb8}
#ui .trail-hud .tr-clue .tr-paw {width:28px;height:28px}
#ui .trail-hud .tr-clue span {display:grid;gap:1px}
#ui .trail-hud .tr-clue small {font-size:12px}
.tr-frame-tools {display:grid;grid-template-columns:1fr 1fr 1.55fr 1fr 1fr;gap:6px;max-width:100%}
#ui .trail-hud .tr-frame-tools .tr-dial {font-size:23px;padding:3px}
.trail-hud[data-phase=framing] .tr-focus {border-radius:6px;width:clamp(147px,70vmin,460px);aspect-ratio:1.14;
  background:transparent;box-shadow:0 0 0 1px #17372f66}
.trail-hud[data-phase=framing] .tr-focus.on-target {box-shadow:0 0 0 2px #72aa4b}
.trail-hud[data-phase=framing] .tr-cross:before,.trail-hud[data-phase=framing] .tr-cross:after {width:17px}
.trail-hud:is([data-phase=survey],[data-phase=choose],[data-phase=post],[data-phase=framing]) .tr-tips {
 top:calc(71px + var(--sat,0px))}
@media(max-width:365px) {
  #ui .tr-book .sea-body .hut-tabs button {font-size:12px;padding:3px 1px}
  .tr-book .hut-tabs {gap:3px}
  .tr-book .tr-leg>.quarry-plate {height:29px}
  #ui .tr-book .sea-body .tr-leg {gap:5px;font-size:14px;padding-inline:7px}
  #ui .tr-book .tr-leg .hut-box {font-size:12px}
  .tr-book .hut-roll figcaption {font-size:12px}
}
@media (max-height:520px) and (orientation:landscape) {
  .trail-hud[data-phase=framing] .tr-focus {width:49vmin;aspect-ratio:1.19;top:44%}
  #ui .trail-hud .tr-clue {gap:5px;flex-direction:row;min-height:45px;padding:4px}
  #ui .trail-hud .tr-clue .tr-paw {width:24px;height:24px}
  .trail-hud:is([data-phase=survey],[data-phase=choose],[data-phase=post],[data-phase=framing]) .tr-tips {
    top:calc(57px + var(--sat,0px))}
}
`;
