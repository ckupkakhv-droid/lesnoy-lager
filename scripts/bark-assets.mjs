// Optional offline texture bake. Supply the CC0 1k JPG downloads from
// https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/pine_bark/
// by Dimitrios Savva. A regular build uses the already packed WebP.
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFile,writeFile} from "node:fs/promises";
import {existsSync} from "node:fs";
import {join} from "node:path";
import {chromium} from "playwright";
const dir=process.argv[2];
assert.ok(dir,"Pass a directory containing the four JPG maps for Pine Bark");
const photos={
  diff:"89ddfbff0388d30caff902ba600cdf75eb1e651ca71ece6594b5a9b27abb47ab",
  ao:"10dc4aba5e505b28ed3cfafa7c44309b87a97aa03ad4ed99280361a77c10bb44",
  nor_gl:"666e5f175a010f12577687dd8029125bff99110e6a97958afb295b34266437db",
  disp:"c60297bdf591983f2d2fa69066ba3a6556d79011780bf0f950a2f5194b5978d1"
};
const list=[];
for(const [key,expected] of Object.entries(photos)) {
  const bytes=await readFile(join(dir,"pine_bark_"+key+"_1k.jpg"));
  assert.equal(createHash("sha256").update(bytes).digest("hex"),expected,key);
  list.push("data:image/jpeg;base64,"+bytes.toString("base64"));
}
const browser=await chromium.launch({
  executablePath:process.env.CHROMIUM || (existsSync("/usr/bin/chromium")?"/usr/bin/chromium":undefined)
});
try {
  const page=await browser.newPage();
  const tile=await page.evaluate(async list=>{
    const canvas=document.createElement("canvas");
    const size=256;
    canvas.width=size;canvas.height=size;
    const ctx=canvas.getContext("2d",{willReadFrequently:true,alpha:false});
    ctx.imageSmoothingQuality="high";
    const layers=[];
    for(const src of list) {
      const image=new Image();image.src=src;
      await image.decode();
      if(image.width!==1024 || image.height!==1024) throw Error("Wrong texture");
      ctx.drawImage(image,0,0,size,size);
      layers.push(ctx.getImageData(0,0,size,size).data);
    }
    const [colour,ao,normal,depth]=layers;
    const result=ctx.createImageData(size,size);
    // Preserve the hand-painted tint on trunks and the item's wood grade.
    // The tile modulates it, with sunlight on the upper lips of each scale.
    const means=layers.map(layer=>{
      const rgb=[0,0,0];
      for(let i=0;i<layer.length;i+=4) for(let k=0;k<3;k++) rgb[k]+=layer[i+k]/(size*size);
      return rgb;
    });
    for(let i=0;i<colour.length;i+=4) {
      const tone=(colour[i]-means[0][0])*.34+(colour[i+1]-means[0][1])*.55+(colour[i+2]-means[0][2])*.11;
      const relief=(ao[i]-means[1][0])*.7+(depth[i]-means[3][0])*.4+
        .54*(normal[i+1]-means[2][1])+.22*(normal[i]-means[2][0]);
      const tint=196+tone*1.68+relief;
      for(let j=0;j<3;j++) result.data[i+j]=Math.max(66,tint+.93*(colour[i+j]-means[0][j]-tone));
      result.data[i+3]=255;
    }
    ctx.putImageData(result,0,0);
    return canvas.toDataURL("image/webp",.845).split(",")[1];
  },list);
  const bytes=Buffer.from(tile,"base64");
  assert.equal(bytes.toString("ascii",8,12),"WEBP");
  assert.ok(bytes.length<44000 && bytes.length>6000);
  await writeFile("src/assets/world/pine-bark-v1.webp",bytes);
  console.log("Pine bark tile",bytes.length,"bytes");
} finally {await browser.close();}
