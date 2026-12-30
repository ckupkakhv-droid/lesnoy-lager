// Illustrated trail ledger. Scenery grows with the actual buildings.
export function cabinArt(h) {
  let grove="",snow="",wall="",fence="",bridge="",rack="";
  for(let i=0;i<32;i++) {
    const x=i*14-17,y=91+8*Math.sin(i*.65),v=.5+.3*Math.cos(i*13.8);
    grove+=`<path fill="${i%2?"#284f55":"#3f676d"}" transform="translate(${x} ${y}) scale(${v})" d="M-18 2-8-20H-15L-6-40H-10L0-69 11-40H7L16-20H10L21 2Z"/>`;
    const px=(i*91)%403,py=(i*73)%114;
    snow+=`<circle cx="${px}" cy="${py}" r="${.6+i%3*.38}" fill="#f3f5e1" opacity=".65"/>`;
  }
  for(let i=0;i<7;i++) wall+=`<path d="M6 ${7*i+34}h72" stroke="#573523" stroke-width="1.7"/>`;
  for(let x=16;x<=93;x+=15) fence+=`<path d="M${x} 94l-2-22 4-2 2 24" fill="#795443"/>`;
  for(let i=0;i<h.bridge*3;i++) bridge+=`<path d="m${234+4*i} ${111+3*i}h${36+i*1.6}l2 3h${-36-i*1.6}Z" fill="#ae7747" stroke="#735443" stroke-width=".6"/>`;
  for(let i=0;i<h.sled*2;i++) rack+=`<rect x="${295+8*(i%3)}" y="${96-6*Math.floor(i/3)}" rx="1" width="7" height="6" fill="${i%2?"#ecab69":"#855436"}" stroke="#775239"/>`;
  return `<svg class="hut-drawing" viewBox="0 0 400 132" aria-hidden="true">
    <defs>
      <linearGradient id="lodgeSky" x2="0" y2="1">
        <stop stop-color="#50858f"/><stop offset="1" stop-color="#f8c484"/>
      </linearGradient>
    </defs>
    <path d="M0 0h400v132H0Z" fill="url(#lodgeSky)"/>
    <circle cx="100" cy="36" r="20" fill="#f6db95"/>
    <path d="M0 45 45 20 86 55 130 23 140 27 168 5 205 39 230 21 274 65 326 16 372 42 400 8V114H0Z" fill="#5c8287"/>
    <path d="m21 33 24-13 22 18-21-9-6 7-5-4Zm120-4 27-24 22 20-20-9-7 10-9-2Zm159 12 26-25 34 19-33-10-4 10-4-4Z" fill="#e1dcce"/>
    ${grove}
    <path d="M0 83Q67 70 199 92T400 79V132H0Z" fill="#c1d9d7"/>
    <path d="M0 108Q66 90 220 107T400 90V132H0Z" fill="#f4e8d0"/>
    <path d="M400 114Q228 102 174 124L149 132H400Z" fill="#71a7ac"/>
    <path d="m203 124 54-3-39 6m100-8 43-2-17 4" fill="#d2e9df"/>
    <path d="m0 88 95-5m-95-4 95-4" stroke="#905340" stroke-width="4"/>${fence}
    <ellipse cx="198" cy="100" rx="81" ry="9" fill="#597d78" opacity=".45"/>
    <g transform="translate(135 16)">
      <path d="M20 24V2h11v18" fill="#865241"/>
      <path d="M18 5V1h16v4" fill="#483b38"/>
      <path d="M26-3c-12-5-18 3-29-9" fill="none" stroke="#fff1d2" stroke-width="5" opacity=".45" stroke-linecap="round"/>
      <path d="M6 38 44 8l33 28v49H6Z" fill="#a55833"/>
      <path d="M77 36 129 31v49l-52 5Z" fill="#7a432b"/>
      <path d="M44 4l51-4 40 33-56 5Z" fill="#50392e"/>
      <path d="M44 4l51-4 40 29-52 5Z" fill="#96b9bf"/>
      <path d="M2 39 43 6 83 36" stroke="#553631" stroke-width="9" fill="none"/>
      <path d="M1 34 43 3 84 32" stroke="#fef3df" stroke-width="6" stroke-linecap="round" fill="none"/>
      ${wall}
      <path d="M33 84V48h18v36m-38-34h13v17H13zm45 0h13v17H58zm32-1 22-2v18l-22 2Z" fill="#4a3228" stroke="#51362c" stroke-width="4"/>
      <path d="M13 50h13v17H13zm45 0h13v17H58zm32-1 22-2v18l-22 2Z" fill="#ffb746"/>
      <path d="M16 52h6v12h-6zm44 0h7v10h-7zm32 0h17v9H92Z" fill="#fff19b"/>
      <path d="M19 48v21m-9-10h18m36-11v21m-9-10h17m29-12v20m-14-9 27-2" stroke="#984c26" stroke-width="2"/>
      <circle cx="47" cy="66" r="1.6" fill="#fec86c"/>
      <path d="M29 85h27m-31 4h35" stroke="#84523a" stroke-width="4"/>
    </g>
    ${bridge}
    ${h.blind?'<path d="M68 100 74 40 93 98M64 62h33V42H64Zm4 20h24M61 42l18-14 20 14Z" fill="#6e4333" stroke="#613e34" stroke-width="4"/><path d="M68 46h24v7H68Z" fill="#e5b66e"/><path d="m59 41 20-13 23 12" stroke="#fff5ec" fill="none" stroke-width="5"/>':""}
    ${h.feeder?'<path d="M110 101V79h21v22m-26-21 16-9 16 8m-31 8h29" fill="none" stroke="#774834" stroke-width="4"/><path d="M113 84h14" stroke="#c2803d" stroke-width="3"/>':""}
    <path d="M291 102h35m-39 4h42l4-4" stroke="#613e2d" fill="none" stroke-width="2.4"/>${rack}
    <path d="M401 116 363 87h16l-19-24h13l-21-28-15 33h11l-20 27h15l-16 21Z" fill="#315551"/>
    <path d="M333 80 352 39 374 65l-22-12Z" fill="#a2c2bf"/>
    ${snow}
  </svg>`;
}
