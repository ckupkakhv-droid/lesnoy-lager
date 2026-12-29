// Render the game's existing SVG mark with an opaque background. Keep the
// shield inside the circular safe zone of the maskable Android launcher.
import {chromium} from 'playwright';
import {existsSync} from 'node:fs';
import {mkdir,readFile,writeFile} from 'node:fs/promises';

const directory=new URL('../src/icons/',import.meta.url);
const svg=await readFile(new URL('../src/favicon.svg',import.meta.url),'utf8');
await mkdir(directory,{recursive:true});
const browser=await chromium.launch({
  executablePath:process.env.CHROMIUM || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined)
});
try {
  const page=await browser.newPage();
  for (const [file,size,span] of [['touch',180,.90],['camp-192',192,.93],['camp-512',512,.93],['maskable',512,.79]]) {
    const data=await page.evaluate(async ({svg,size,span})=>{
      const tile=document.createElement('canvas');
      tile.width=tile.height=size;
      const symbol=new Image();
      symbol.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('<svg ','<svg width="1024" height="1024" '));
      await symbol.decode();
      const c=tile.getContext('2d',{alpha:false});
      c.fillStyle='#28493d';
      c.fillRect(0,0,size,size);
      const side=span*size, offset=(size-side)/2;
      c.shadowColor='#081f1c99';
      c.shadowBlur=size*.035;
      c.shadowOffsetY=size*.025;
      c.imageSmoothingQuality='high';
      c.drawImage(symbol,offset,offset,side,side);
      return tile.toDataURL('image/png').split(',')[1];
    },{svg,size,span});
    await writeFile(new URL(file+'.png',directory),Buffer.from(data,'base64'));
    console.log(file,size);
  }
} finally {
  await browser.close();
}
