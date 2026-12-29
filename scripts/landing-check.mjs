// Check the public entry point with the real production HTML, images and fonts.
import assert from 'node:assert/strict';
import {chapters} from '../src/js/campaign.js';

const sizes = [[390,844],[320,568],[360,640],[568,320],[667,375],[844,390],[768,1024],
  [1024,768],[1081,720],[1280,720],[1440,900]];

export async function checkLanding(browser,game,errors) {
  const page=await browser.newPage({locale:'ru-RU',hasTouch:true,viewport:{width:390,height:844},reducedMotion:'reduce'});
  page.setDefaultTimeout(30000);
  const base=new URL('../',game).href,requests=[];
  page.on('pageerror',err=>errors.push(err.message));
  page.on('request',req=>requests.push(req.url()));
  page.on('response',res=>{if(res.status()>=400) errors.push(res.status()+' '+res.url());});
  const capture=name=>process.env.CAMP_SHOTS && page.screenshot({path:process.env.CAMP_SHOTS+'/'+name+'.png',scale:'css'});
  const draw=()=>page.evaluate(async()=>{
    await document.fonts.ready;
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  });
  const active=()=>page.locator('.dot[aria-current="true"]').getAttribute('data-go');
  const menu=page.locator('.burger');
  await page.goto(base);
  await draw();
  const content=await page.evaluate(()=>{
    const all=s=>[...document.querySelectorAll(s)];
    const ids=all('[id]').map(el=>el.id);
    const schema=JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent);
    return {
      invalid:all('a[href^="#"]').map(a=>a.hash).filter(hash=>!ids.includes(hash.slice(1))),
      duplicates:ids.filter((id,i)=>ids.indexOf(id)!==i),
      chapters:all('.ch h3').map(el=>el.textContent),
      scores:all('.stats b').map(el=>el.textContent),
      faq:all('.qa').map(el=>[el.querySelector('summary').textContent,el.querySelector('.a').textContent]),
      answers:schema['@graph'].find(item=>item['@type']==='FAQPage').mainEntity.map(q=>[q.name,q.acceptedAnswer.text]),
      play:all('a[href^="./play/"]:not([href$="credits.txt"])').map(a=>a.href),
      credits:document.querySelector('footer a[href$="credits.txt"]').href,
      picture:document.querySelector('.hero-bg img').currentSrc,
      buttons:all('.hcard a').map(a=>a.href)
    };
  });
  assert.deepEqual([...content.invalid,...content.duplicates],[]);
  assert.deepEqual(content.chapters,chapters.map(c=>c.name[0]));
  assert.deepEqual(content.scores.slice(0,2),[String(chapters.length),String(chapters.flatMap(c=>c.tasks).length)]);
  assert.deepEqual(content.faq,content.answers);
  assert.equal(content.credits,game+'credits.txt');
  const license=await page.request.get(content.credits);
  assert.equal(license.status(),200);
  const notices=await license.text();
  for(const name of ['SIL OPEN FONT LICENSE','three.js authors','Quaternius','OpenAI Sound','Puzrin']) {
    assert.ok(notices.includes(name),'Missing third-party notice '+name);
  }
  assert.ok(content.play.length>=5 && content.play.every(link=>link.split('?')[0]===game));
  assert.deepEqual(content.buttons,['forester','goblin'].map(hero=>game+'?hero='+hero));
  assert.match(content.picture,/hero-hearth\.webp\?v=/);
  assert.ok(!requests.some(r=>r.includes('/hero-camp')), 'Wide cover on a portrait screen');
  await capture('welcome');
  await menu.tap();
  assert.equal(await menu.getAttribute('aria-expanded'),'true');
  await page.waitForFunction(()=>document.activeElement===document.querySelector('#drawer a'));
  await page.keyboard.press('Shift+Tab');
  assert.equal(await page.evaluate(()=>document.activeElement===document.querySelector('.burger')),true);
  await page.keyboard.press('Escape');
  assert.equal(await menu.getAttribute('aria-expanded'),'false');
  await menu.tap();
  await page.locator('#drawer a[href="#mechanics-3d"]').tap();
  await page.waitForURL(base+'#mechanics-3d');
  assert.equal(await page.locator('.world').evaluate(el=>el.inert),false);
  await page.locator('.dot[data-go="4"]').tap();
  assert.equal(await active(),'4');
  await page.locator('.dot.on').focus();
  for(const [key,index] of [['ArrowRight','5'],['End','6'],['ArrowRight','0'],['ArrowLeft','6'],['Home','0']]) {
    await page.keyboard.press(key);
    assert.equal(await active(),index);
    assert.equal(await page.evaluate(()=>document.activeElement.dataset.go),index);
  }

  for(const [width,height] of sizes) {
    await page.setViewportSize({width,height});
    await draw();
    const issues=await page.evaluate(async()=>{
      const issues=[];
      const find=s=>document.querySelector(s);
      const all=s=>[...document.querySelectorAll(s)];
      const root=document.documentElement;
      const frame=()=>new Promise(r=>requestAnimationFrame(r));
      const settle=async()=>{
        await frame();
        await Promise.all(find('.stage').getAnimations({subtree:true})
          .filter(a=>a.effect.getTiming().iterations!==Infinity).map(a=>a.finished.catch(()=>{})));
      };
      if(root.scrollWidth>root.clientWidth+1) issues.push('horizontal overflow '+root.scrollWidth);
      if(!find('#sparks') || getComputedStyle(find('#sparks')).display!=='none') issues.push('motion');
      const header=all('.hdr .brand, .hdr .btn, .hdr .nav, .hdr .burger').map(el=>el.getBoundingClientRect())
        .filter(box=>box.width>0).sort((a,b)=>a.left-b.left);
      if(header.some((b,i)=>b.left<-1 || b.right>innerWidth+1 || b.bottom>find('.hdr').offsetHeight+1 ||
        i>0 && b.left<header[i-1].right-1)) issues.push('header overflow');
      find('#mechanics-3d').scrollIntoView();
      await settle();
      const start=scrollY,top=find('.hdr').getBoundingClientRect().bottom;
      const dots=all('.dot');
      if(dots.length!==7) issues.push('expected 7 controls');
      for(const [i,dot] of dots.entries()) {
        dot.click();
        await settle();
        const card=find('.card.on'),slide=find('.slide.on'),img=card.querySelector('img');
        if(card.dataset.i!==String(i) || slide.dataset.i!==String(i) ||
           !dot.getAttribute('aria-label').includes(slide.querySelector('h3').textContent) ||
           !dot.classList.contains('on') || all('.card:not([hidden])').length!==3) issues.push('mismatch '+i);
        if(Math.abs(scrollY-start)>1) issues.push('page jumped '+i);
        const box=el=>el.getBoundingClientRect();
        for(const el of [card,dot,slide]) {
          const b=box(el);
          if(!b.width || b.left<-1 || b.right>innerWidth+1 || b.top<top-1 ||
            (el!==slide && b.bottom>innerHeight+1)) {
            issues.push([i,el.className,...[b.left,b.right,b.top,b.bottom].map(Math.round)]);
          }
        }
        const b=box(dot);
        if(!dot.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2))) issues.push('obstructed '+i);
        if(!img.currentSrc && !img.src) issues.push('no art '+i);
      }
      return issues;
    });
    if(issues.length) await capture('failure-'+width);
    assert.deepEqual(issues,[],width+'×'+height+' '+JSON.stringify(issues));
    if(width===320 || width===1280) await capture('last-'+width);
    if(width===568) {
      await menu.tap();
      await draw();
      const links=page.locator('#drawer nav');
      const b=await links.boundingBox();
      assert.ok(b.y>0 && b.y+b.height<=height,'Menu clipped');
      await page.keyboard.press('Escape');
    }
    console.log('Gallery: '+width+'×'+height);
  }
  await page.locator('.next').click();
  assert.equal(await active(),'0');
  await page.locator('.prev').click();
  assert.equal(await active(),'6');
  await page.locator('.scene').evaluate(el=>{
    // TouchEvent constructors vary across engines. Exercise both swipe directions
    // and confirm that dragging up the page leaves the selection alone.
    const gesture=(x,y)=>{
      const start=new Event('touchstart'),end=new Event('touchend');
      start.touches=[{clientX:160,clientY:120}];
      end.changedTouches=[{clientX:160+x,clientY:120+y}];
      el.dispatchEvent(start);
      el.dispatchEvent(end);
      return document.querySelector('.dot.on').dataset.go;
    };
    if(gesture(-80,10)!=='0'||gesture(80,-10)!=='6'||gesture(70,-130)!=='6') throw Error('Swipe navigation');
  });
  await page.locator('.qa').nth(1).locator('summary').click();
  assert.equal(await page.locator('.qa').nth(1).evaluate(q=>q.open),true);
  assert.deepEqual(await page.evaluate(()=>Promise.all([...document.images].map(async img=>{
    img.loading='eager';
    try { await img.decode(); } catch { return img.src; }
    return img.naturalWidth ? null : img.src;
  })).then(list=>list.filter(Boolean))),[]);
  assert.deepEqual(requests.filter(r=>r.startsWith(game+'assets') || r.startsWith(game+'js')),[]);
  await page.locator('.gob a').click();
  await page.waitForURL(game+'?hero=goblin');
  await page.locator('.front45-confirm').waitFor();
  assert.equal(await page.locator('.hcard.picked').getAttribute('data-hero'),'goblin');
  assert.match(await page.locator('.sel-title').innerText(),/15%/);
  await page.locator('.hcard.picked').press('ArrowLeft');
  assert.equal(await page.locator('.hcard.picked').getAttribute('data-hero'),'forester');
  assert.match(await page.locator('.sel-title').innerText(),/10/);
  assert.deepEqual(errors,[]);
  console.log('Navigation, 77 slides, chapters, FAQ, artwork and optional hero selection passed');
}
