// A commemorative print made only when the player asks to see the charter.
// No readback of the WebGL canvas and no object URLs in the save.
const W=1440,H=1072;
const ink="#102f31",ivory="#fff1ce",gold="#f3c776",sage="#a0d5c6";
function lettering(ctx,line,x,y,size,width,color,face="serif",spacing=0) {
  ctx.save();
  ctx.fillStyle=color;
  ctx.textAlign="center";
  ctx.textBaseline="middle";
  ctx.font="bold "+size+"px "+face;
  if(spacing && "letterSpacing" in ctx) ctx.letterSpacing=spacing+"px";
  ctx.fillText(line,x,y,width);
  ctx.restore();
}

function border(ctx) {
  const wash=ctx.createRadialGradient(673,414,30,700,485,980);
  wash.addColorStop(0,"#24535a");
  wash.addColorStop(.67,"#123d40");
  wash.addColorStop(1,"#0a2429");
  ctx.fillStyle=wash;
  ctx.fillRect(0,0,W,H);
  // Fine lathe lines inspired by the engraving on a ship's register.
  ctx.lineWidth=1.1;
  ctx.strokeStyle="#90dad21a";
  ctx.beginPath();
  for(let i=-31;i<32;i++) {
    for(let x=0;x<=W;x+=4) {
      const y=H*.57+i*24+Math.cos(x*.012+i*.16)*48+Math.sin(x*.016+i*.15)*19;
      if(x===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
    }
  }
  ctx.stroke();
  const trim=ctx.createLinearGradient(0,0,W,H);
  ["#b97535","#ffe5a1","#d09b59","#ffedac","#ca8540"].forEach((c,i)=>trim.addColorStop(i/4,c));
  ctx.strokeStyle=trim;
  for(const inset of [19,28,49]) {
    ctx.lineWidth=inset===28?5:2;
    ctx.strokeRect(inset,inset,W-2*inset,H-2*inset);
  }
  for(let k=0;k<4;k++) {
    ctx.save();
    ctx.translate(k&1?W-48:48,k&2?H-48:48);
    ctx.scale(k&1?-1:1,k&2?-1:1);
    ctx.fillStyle=ink;
    ctx.beginPath();
    ctx.arc(0,0,29,0,Math.PI*2);
    ctx.fill();
    ctx.stroke();
    for(let i=0;i<4;i++) {
      ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-6,-5);ctx.lineTo(0,-27);
      ctx.lineTo(6,-5);ctx.closePath();ctx.fillStyle=gold;ctx.fill();
      ctx.rotate(Math.PI*.5);
    }
    for(let j=0;j<2;j++) {
      ctx.beginPath();ctx.moveTo(0,21);ctx.quadraticCurveTo(85,29,107,0);
      ctx.bezierCurveTo(75,13,19,3,16,45);ctx.quadraticCurveTo(26,92,0,108);
      ctx.stroke();
      ctx.transform(0,1,1,0,0,0);
    }
    ctx.restore();
  }
}

function seal(ctx,x,y) {
  ctx.save();
  ctx.translate(x,y);
  ctx.fillStyle=ink;
  ctx.strokeStyle=gold;
  ctx.lineWidth=4;
  ctx.beginPath();ctx.arc(0,0,89,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.lineWidth=2;
  ctx.beginPath();ctx.arc(0,0,76,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle=gold;
  for(let i=0;i<60;i++) {
    ctx.fillRect(-1.3,-85,2.6,i%5===0?9:5);
    ctx.rotate(Math.PI/30);
  }
  ctx.lineCap="round";
  ctx.lineJoin="round";
  ctx.lineWidth=8;
  ctx.beginPath();
  ctx.arc(0,-44,12,0,Math.PI*2);
  ctx.moveTo(0,-32);ctx.lineTo(0,49);
  ctx.moveTo(-25,-18);ctx.lineTo(25,-18);
  ctx.moveTo(-44,8);ctx.quadraticCurveTo(-34,40,0,49);ctx.quadraticCurveTo(34,40,44,8);
  ctx.stroke();
  for(let i=0;i<2;i++) {
    ctx.beginPath();ctx.moveTo(53,-9);ctx.lineTo(21,13);ctx.lineTo(53,24);ctx.fill();
    ctx.scale(-1,1);
  }
  ctx.restore();
}

function panorama(ctx,photo) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(77,255,1286,495);ctx.clip();
  if(photo?.naturalWidth) {
    // Retain the complete hull, from the stack to the bow wave.
    ctx.drawImage(photo,77,104,1286,723);
  } else {
    const sky=ctx.createLinearGradient(0,255,0,750);
    sky.addColorStop(0,"#d79262");sky.addColorStop(.48,"#ffda92");
    sky.addColorStop(.49,"#487788");sky.addColorStop(1,"#11344a");
    ctx.fillStyle=sky;
    ctx.fillRect(70,255,1300,510);
    ctx.fillStyle=ivory;
    ctx.beginPath();ctx.arc(724,486,65,Math.PI,2*Math.PI);ctx.fill();
    // A self-contained maritime engraving for players missing the WebP.
    for(let i=0;i<53;i++) {
      ctx.fillStyle=i%7===0?ivory:"#80c5c3aa";
      ctx.fillRect(87+(i*251%1180),507+(17*i%174),13+33*Math.sin(i*2.87),2);
    }
    ctx.fillStyle=ink;
    ctx.beginPath();ctx.moveTo(338,514);ctx.lineTo(1070,493);
    ctx.lineTo(1008,566);ctx.lineTo(366,566);ctx.fill();
    ctx.fillRect(392,456,180,61);ctx.fillRect(412,410,130,58);ctx.fillRect(425,365,32,48);
    for(let i=0;i<5;i++) {
      ctx.fillRect(582+73*i,445,68,72);ctx.fillStyle=gold;
      ctx.fillRect(425+22*i,426,15,14);ctx.fillStyle=ink;
    }
  }
  const shade=ctx.createLinearGradient(0,580,0,750);
  shade.addColorStop(0,"#051f2500");shade.addColorStop(1,"#051f25e3");
  ctx.fillStyle=shade;
  ctx.fillRect(77,580,1286,172);
  ctx.restore();
  ctx.strokeStyle=gold;ctx.lineWidth=3;ctx.strokeRect(76,254,1288,497);
}

export function drawCharter(ctx,text,photo) {
  border(ctx);
  const sans="Rubik, Arial, sans-serif",display="Georgia, 'Times New Roman', serif";
  lettering(ctx,text.title.toUpperCase(),720,103,27,988,gold,sans,5);
  lettering(ctx,text.award,720,181,82,1174,ivory,display,1);
  panorama(ctx,photo);
  lettering(ctx,text.from,366,699,30,475,ivory,sans,2);
  lettering(ctx,text.to,1074,699,30,475,ivory,sans,2);
  seal(ctx,720,713);
  for(let i=0;i<3;i++) {
    const x=308+i*412;
    lettering(ctx,text.stats[i][0],x,856,59,380,ivory,sans);
    lettering(ctx,text.stats[i][1].toUpperCase(),x,912,26,356,sage,sans,2);
    if(i!==2) {
      ctx.fillStyle="#efc67f88";
      ctx.fillRect(x+205,833,2,82);
      ctx.save();ctx.translate(x+206,874);ctx.rotate(Math.PI/4);
      ctx.fillStyle=gold;ctx.fillRect(-6,-6,12,12);
      ctx.restore();
    }
  }
  lettering(ctx,text.seal,720,979,29,1112,gold,sans,2);
}

function printText(record,w) {
  const number=new Intl.NumberFormat(w("ru-RU","en-US"));
  return {
    title:w("Лесной лагерь  ·  Северный путь  ·  XV","Forest Camp  ·  Northern Route  ·  XV"),
    award:w("Капитанская грамота","Captain’s Charter"),
    from:w("СОЛЯНАЯ БУХТА","SALTWIND BAY"),
    to:w("КАМЕННАЯ ГАВАНЬ","STONEHAVEN"),
    seal:w("БЛ-04   ·   КАПИТАН ","BL-04   ·   CAPTAIN ")+
      (record.captain==="goblin"?w("ГОБЛИН","GOBLIN"):w("ЛЕСНИК","FORESTER"))+
      w("   ·   10 000 БРЁВЕН ЗА РЕЙС","   ·   10,000 LOGS IN ONE VOYAGE"),
    stats:[[number.format(record.trips),w("Рейсы","Voyages")],
      [number.format(record.logs),w("Брёвна","Logs shipped")],
      [number.format(record.dollars)+" $",w("Выручка","Revenue")]]
  };
}

export function showCharter(ops,record,icon,trade) {
  const {hud,w}=ops,t=printText(record,w);
  const title=w("Флаг над бухтой","The flag over the bay");
  const label=w("Сохранить PNG","Save PNG"),waiting=w("Печать…","Printing…");
  const sheet=hud.mountSheet("expedition",icon,title,
    '<div class="charter-inner"><figure><canvas role="img"></canvas></figure>'+
    '<div class="charter-note"><h3>'+t.award+'</h3>'+
    '<p>'+w("«Узнал нашу сосну по двум сучкам. На том берегу из неё уже кладут первый венец школы».","“I knew our pine by those two knots. They’ve already laid it into the first wall of the school across the sea.”")+
    ' <em>'+w("Семён","Semyon")+'</em></p>'+
    '<dl>'+t.stats.map(([value,name])=>'<div><dt>'+name+'</dt><dd>'+value+'</dd></div>').join("")+'</dl>'+
    '<div class="charter-actions"><a aria-disabled="true" download="lesnoy-lager-XV.png">'+waiting+
    '</a><button type="button">'+w("К рейсам","Trade")+'</button></div>'+
    '<small role="status"></small></div></div>',"captain-charter");
  const canvas=sheet.querySelector("canvas");
  canvas.width=W;canvas.height=H;
  canvas.setAttribute("aria-label",t.title+". "+t.seal+". "+t.from+" — "+t.to+".");
  const link=sheet.querySelector("a[download]");
  const note=sheet.querySelector("small");
  sheet.querySelector(".charter-actions button").onclick=trade;
  if(!record.opened) {
    record.opened=true;
    ops.commit();
  }
  let blobLink="";
  // Closing by Escape, backdrop, journal, hero change or the X all take
  // the same cleanup path. A late image or PNG callback must do nothing.
  const observer=new MutationObserver(()=>{
    if(sheet.isConnected) return;
    observer.disconnect();
    if(blobLink) URL.revokeObjectURL(blobLink);
    canvas.width=canvas.height=0;
  });
  observer.observe(sheet.parentNode,{childList:true});
  const failure=()=>{
    link.hidden=true;
    note.textContent=w("Браузер не смог сохранить изображение. Грамота останется в дневнике.",
      "Your browser could not save the image. The charter stays in the journal.");
  };
  const photo=new Image();
  function draw() {
    if(!sheet.isConnected) return;
    const ctx=canvas.getContext("2d",{alpha:false});
    if(!ctx) {
      canvas.parentNode.hidden=true;
      return failure();
    }
    try {
      drawCharter(ctx,t,photo);
      canvas.toBlob(data=>{
        if(!sheet.isConnected) return;
        if(!data || !URL.createObjectURL) return failure();
        blobLink=URL.createObjectURL(data);
        link.href=blobLink;
        link.textContent=label;
        link.removeAttribute("aria-disabled");
      },"image/png");
    } catch {
      failure();
    }
  }
  photo.onload=photo.onerror=draw;
  photo.src=ops.art("paid5000");
}
