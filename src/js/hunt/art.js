// Drawings for the field guide. A lead foot, its soft edges and the
// direction of travel remain legible on a small phone without colour.
const prints={
  hare:'<ellipse cx="9" cy="12" rx="4" ry="10" transform="rotate(-13 9 12)"/><ellipse cx="28" cy="12" rx="4" ry="10" transform="rotate(13 28 12)"/><ellipse cx="15" cy="26" rx="3" ry="4"/><ellipse cx="22" cy="30" rx="3" ry="4"/>',
  fox:'<ellipse cx="6" cy="16" rx="3" ry="5" transform="rotate(-22 6 16)"/><ellipse cx="30" cy="16" rx="3" ry="5" transform="rotate(22 30 16)"/><ellipse cx="14" cy="7" rx="3" ry="6"/><ellipse cx="22" cy="7" rx="3" ry="6"/><path d="M18 18C12 18 2 37 15 32L18 31 22 32C34 37 24 18 18 18Z"/>',
  wolf:'<path d="M10 19Q18 10 26 19C45 42 21 29 18 32 14 29-8 43 10 19Z"/><circle cx="5" cy="15" r="4.3"/><circle cx="31" cy="15" r="4.3"/><ellipse cx="13" cy="8" rx="4" ry="5"/><ellipse cx="23" cy="8" rx="4" ry="5"/><path d="M2 9 1 4 5 9M11 3 12 0 14 3M22 3 24 0 25 3M31 9 35 4 34 9"/>',
  deer:'<path d="M17 3Q-2 17 4 28 8 35 15 30C19 27 15 12 17 3ZM19 3Q38 17 32 28 28 35 21 30C17 27 21 12 19 3Z"/>',
  moose:'<path d="M12 1Q1 15 4 29C6 36 14 35 15 27Q16 10 12 1ZM24 1Q35 15 32 29C30 36 22 35 21 27Q20 10 24 1Z"/>',
  boar:'<path d="M15 2Q2 6 5 21C6 28 16 26 16 19ZM21 2Q34 6 31 21C30 28 20 26 20 19Z"/><ellipse cx="4" cy="29" rx="3.3" ry="4.2"/><ellipse cx="32" cy="29" rx="3.3" ry="4.2"/>',
  bull:'<path d="M16 3C-2 4-4 35 14 32Q18 31 16 3ZM20 3C38 4 40 35 22 32Q18 31 20 3Z"/>'
};
export function imprint(kind,old=false,back=false) {
  return `<svg aria-hidden="true" class="tr-paw" viewBox="0 0 40 40"><g fill="currentColor" opacity="${old?.49:1}" transform="${back?"translate(38 38) rotate(180)":"translate(2 2)"}">${prints[kind]}</g>${old?'<path fill="#d09944" stroke="#764924" d="M1 22Q14 17 19 34 7 37 1 22M21 13Q23 3 36 4 33 16 21 13Z"/><path stroke="#794d2a" d="m31 8-11 6M6 26l15 10"/>':""}</svg>`;
}
const glyphs={
  crate:'<path d="M4 10 17 4l15 5v18l-13 6-15-5Z" fill="#bf7937"/><path d="M4 10l15 5 13-6M19 15v18M6 13l11 15M6 26l11-10M21 16l9 9" stroke="#67442d"/><path d="m11 7 15 4v17" stroke="#ffd778" stroke-width="3"/>',
  hut:'<path fill="#ad6132" d="M5 17 18 5l13 11v16H5Z"/><path fill="#507567" d="M3 16 18 2l16 14-3 3L18 8 5 20Z"/><path d="M14 32V21h8v11"/><path fill="#f3ce6d" d="M8 20h4v6H8zm16 0h4v6h-4z"/>',
  sled:'<path d="M2 28h26l5-4M7 25l2-4m15 4-2-4M4 20h24" stroke="#68432e" stroke-width="3"/><path d="M6 19V9h11v10zm11 0V6h9v13" fill="#bc7f40"/><path d="M12 9v9m9-12v13" stroke="#f8c56d"/>',
  blind:'<path d="m8 33 4-14h12l4 14m-18-3 14-11M11 19l15 11" stroke="#663921"/><path d="M7 19V9h22v10Z" fill="#a96c3d"/><path d="M4 8 18 2l14 6H4" fill="#4a8170"/><path d="M10 12h16" stroke="#f4d288" stroke-width="3"/>',
  bridge:'<path d="M4 23Q16 3 32 23v6Q18 9 4 29Zm2-1v-8m12 0V6m12 14v-7M5 14l13-8 12 7" fill="#af763b"/>',
  feeder:'<path d="M9 33V14h18v19M4 24h28M4 14l14-9 14 9Z" fill="#93713b"/><path d="M11 20h14" stroke="#d69428" stroke-width="4"/>',
  boots:'<path d="M7 4h16l-2 14 10 4q6 8-3 9H5L7 17Z" fill="#995234"/><path fill="#e1a555" d="M5 4h20v6H5ZM5 28h28v4H5Z"/><path d="m17 13 5 1m-6 3 5 1m-3 3 5 1" stroke="#ffdc8f"/>',
  pipe:'<path d="M5 24 23 5l6 7L13 31q-9 4-8-7Z" fill="#dc9542"/><path d="m20 8 7 7M10 20l5 6"/><path d="M24 24q6-1 6-7m-11 14q13 0 14-9"/>',
  glass:'<path fill="#344b45" d="M4 23 9 6h7l1 7h3l1-7h7l5 17Z"/><path d="M9 10h7m5 0h8M18 17v4" stroke="#f8cb74"/><circle cx="10" cy="24" r="7" fill="#88b8b2"/><circle cx="27" cy="24" r="7" fill="#88b8b2"/><path d="m7 24 3-3m14 3 3-3" stroke="#eaf3c9"/>',
  raven:'<path d="M3 32 10 22Q8 16 17 10C18 1 27 2 29 8l5 3-7 2q-4 15-12 13Z" fill="#343a58"/><path d="M16 13 6 24 20 18" fill="#7e8ead"/><path d="M23 8h1" stroke="#ffd573" stroke-width="3"/><path d="m17 25 1 5h4"/>',
  cloak:'<path d="m6 18 4-9q8-11 16 0l4 9 3 13q-19-4-30 0Z" fill="#4a825c"/><path d="M18 7q-6 2-6 9l6 3 6-3q-1-8-6-9Z" fill="#244a38"/><path stroke="#e9b957" d="m6 18 12 3 12-3m-12 4-2 6"/>',
  coin:'<circle cx="18" cy="18" r="15" fill="#e1a340"/><circle cx="18" cy="17" r="11" fill="#f3c35e" stroke="#ffe990"/><path d="m13 14 5-4 5 4v7l-5 4-5-4Z" fill="#cf8032" stroke="#cd7e38"/>',
  badge:'<path d="M18 2 33 10v16L18 34 3 26V10Z" fill="#cf923e"/><path d="m18 6 11 6v12l-11 6-11-6V12Z" stroke="#ffe3a3"/><path d="M18 11 13 17h3l-5 6h14l-5-6h3Z" fill="#346044"/>',
  look:'<path d="M4 10h7l3-4h9l3 4h7v19H4Z" fill="#e5b763"/><circle cx="18" cy="20" r="7" fill="#497f82"/><path d="M15 19q1-3 4-3" stroke="#f7e6bf"/>',
  hunt:'<circle cx="18" cy="18" r="12" fill="#f1ca7f"/><path d="M18 1v10m0 14v10M1 18h10m14 0h10"/><circle cx="18" cy="18" r="2" fill="#b75830"/>',
  call:'<path d="M7 13h5l8-6v22l-8-6H7Z" fill="#e19a52"/><path d="M25 12q5 6 0 12m4-16q9 10 0 20"/>',
  rescue:'<circle cx="9" cy="26" r="5" fill="#ffb466"/><circle cx="24" cy="26" r="5" fill="#ffb466"/><path d="m12 22 16-18-6 11m-2 7L6 4l5 10"/>',
  track:'<path fill="#dcad5b" d="m3 9 10-4 10 4 10-4v22l-10 4-10-4-10 4Z"/><path d="M13 5v22M23 9v22"/><path d="M6 24Q7 11 16 19t12-6" fill="none" stroke="#3d724f" stroke-dasharray="2 3" stroke-width="3"/>',
  up:'<path d="M18 31V4M7 14 18 3l11 11"/>',
  exit:'<path d="M9 10h10q13 0 12 9T16 28H5m9-26-9 8 9 8" stroke="#ffe9c2" stroke-width="3"/>',
  quiet:'<path d="M5 16h6l6-6v16l-6-6H5Z" fill="#edb45e"/><path d="m23 14 9 9m-9 0 9-9"/>',
  wind:'<path d="M4 13h16q8-2 3-8-5-4-7 2M4 18h25q7-1 3-7M6 23h13q9 1 5 7-6 4-7-2" stroke="#a8e3d7" stroke-width="3"/>',
  clue:'<circle cx="15" cy="15" r="11" fill="#95c7b9"/><path d="M23 23 32 32" stroke-width="5"/><path d="M9 15q0-5 5-6" stroke="#f6ebbb"/>'
};
export function icon(name) {
  return `<svg class="tr-icon" viewBox="0 0 36 36" aria-hidden="true" stroke="#362f27" stroke-linejoin="round" stroke-linecap="round" stroke-width="2" fill="none">${glyphs[name]}</svg>`;
}
export function stars(n) {
  return `<span class="tr-stars" aria-label="${n} / 3"><b>${"★".repeat(n)}</b>${"☆".repeat(3-n)}</span>`;
}
export function plate(kind) {
  return `<i class="quarry-plate ${kind}" aria-hidden="true"></i>`;
}
export function panorama(zone) {
  const colours=[
    ["#bddabf","#819b5c","#477355","#224f41","#183f37"],
    ["#fcd296","#bf9451","#857f4f","#546c52","#244941"],
    ["#fbce90","#ba7b54","#925958","#634751","#3d3240"],
    ["#abd7e6","#cee2e7","#81a9c5","#477187","#29515d"]
  ][zone];
  let p=`<svg viewBox="0 0 400 128" class="tr-scape" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0h400v128H0Z" fill="${colours[0]}"/><circle cx="302" cy="39" r="24" fill="#ffefb6"/>
    <path fill="${colours[1]}" d="M0 78 61 19 100 48 138 37 186 64 252 16 297 64 379 31 400 71V128H0Z"/>
    <path fill="${colours[2]}" d="M0 23Q106 24 226 76L263 49 316 73 400 37V128H0Z"/>
    <path fill="${colours[3]}" d="M0 60Q107 40 235 89L400 63V128H0Z"/>
    <path fill="${colours[0]}" opacity=".82" d="M280 79q-43 7 3 12t-42 12l-126 25h141q96-24 47-32t-23-17"/>`;
  for(let i=0;i<42;i++) {
    const x=(i*147)%405,scale=.24+Math.abs(x-287)*.002+((i*3)%29)*.012;
    const y=83+((i*53)%31);
    if(Math.abs(x-279)<46) continue;
    p+=`<path fill="${colours[i%4===0?3:4]}" transform="translate(${x} ${y}) scale(${scale})" d="M-2 4V-9H-19L-8-31H-14L-5-49H-10L0-77 10-49H6L15-31H9L19-9H2V4Z"/>`;
  }
  return p+`<path fill="${colours[4]}" d="M0 88Q151 81 234 128H0ZM400 94Q329 91 276 128H400Z"/></svg>`;
}
// Three cords have the same appearance. Start at the bronze ring and
// follow its line through a pair of crossings. A light edge separates them.
export function knotArt(order,side) {
  const next=side>0?1:2;
  const end=[0,0,0];
  end[1]=order;end[0]=(order+next)%3;end[2]=(order+3-next)%3;
  const x=i=>50+i*100;
  let svg='<svg class="tr-ropes" viewBox="0 0 300 92" preserveAspectRatio="none" aria-hidden="true">';
  for(const i of [1,2,0]) {
    const start=x(i),finish=x(end[i]);
    const mid=x((i+next)%3);
    const path=`M${start} 8 C${start} 28 ${mid} 21 ${mid} 44 S${finish} 68 ${finish} 91`;
    svg+=`<path d="${path}" stroke="#3c3023" fill="none" stroke-width="10"/><path d="${path}" stroke="#edc583" fill="none" stroke-width="5"/><path d="${path}" fill="none" stroke="#a16434" stroke-dasharray="2 4" stroke-width="2"/>`;
  }
  return svg+'<circle cx="150" cy="10" r="7.5" fill="#59472e" stroke="#ffe67d" stroke-width="4"/></svg>';
}
