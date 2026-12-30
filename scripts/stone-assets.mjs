// Optional, offline material bake. Download the CC0 1k JPG maps listed
// below into a scratch directory, then run npm run bake:stone -- <dir>.
// Only the packed tile is needed in the game and in ordinary builds.
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFile,writeFile} from "node:fs/promises";
import {existsSync} from "node:fs";
import {join} from "node:path";
import {chromium} from "playwright";

// Rock Face 03, Dario Barresi and Rico Cilliers. See src/credits.txt.
// https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/rock_face_03/rock_face_03_{id}_1k.jpg
const maps={
  diff:"ea48e0e47ad42c8bd312476178b1248ec66f0eb19156a26a1c222f2a40caaf2d",
  nor_gl:"c6423169583f31715cf0636954bad524e806848a5f2861fcea6794275f726ff0",
  ao:"be3536db0cf69c950fff97a196310f486cef8b23d16e6eb48743a58fadef0917",
  disp:"fb053bfd46cef976da9cfee67f045367469cddd69469dcacd67d3fca4bd41545"
};
const directory=process.argv[2];
assert.ok(directory,"Pass the directory containing the four original JPG files");
const sources=[];
for(const [id,hash] of Object.entries(maps)) {
  const name=`rock_face_03_${id}_1k.jpg`;
  const raw=await readFile(join(directory,name));
  assert.equal(createHash("sha256").update(raw).digest("hex"),hash,name);
  sources.push("data:image/jpeg;base64,"+raw.toString("base64"));
}
const browser=await chromium.launch({
  executablePath:process.env.CHROMIUM || (existsSync("/usr/bin/chromium")?"/usr/bin/chromium":undefined)
});
try {
  const page=await browser.newPage();
  const encoded=await page.evaluate(async list=>{
    const canvas=document.createElement("canvas");
    const size=512;
    canvas.width=size;canvas.height=size;
    const c=canvas.getContext("2d",{alpha:false,willReadFrequently:true});
    const decoded=[];
    for(const src of list) {
      const img=new Image();
      img.src=src;
      await img.decode();
      c.drawImage(img,0,0,size,size);
      decoded.push(c.getImageData(0,0,size,size).data);
    }
    const [diff,nor,ao,height]=decoded;
    const image=c.createImageData(size,size);
    // Keep detail and occlusion in luma, use the two half-resolution
    // chroma channels for the slopes. A single filtered lookup recovers
    // both, with neutral normals at the coarsest mip level.
    for(let i=0;i<image.data.length;i+=4) {
      const value=diff[i]*.3+diff[i+1]*.6+diff[i+2]*.1;
      const light=124+(value-111)*1.95+(ao[i]-233)*.81+(height[i]-147)*.21;
      const u=(nor[i]-130)*1.48;
      const v=(nor[i+1]-127)*1.48;
      image.data[i]=light+u;
      image.data[i+1]=light-.509*u-.194*v;
      image.data[i+2]=light+v;
      image.data[i+3]=255;
    }
    c.putImageData(image,0,0);
    return canvas.toDataURL("image/webp",.84).split(",")[1];
  },sources);
  const bytes=Buffer.from(encoded,"base64");
  assert.equal(bytes.toString("ascii",8,12),"WEBP");
  assert.ok(bytes.length<180000 && bytes.length>16000);
  await writeFile("src/assets/world/rock-face-v1.webp",bytes);
  console.log("Packed cliff tile",bytes.length,"bytes. Run npm run pack.");
} finally {
  await browser.close();
}
