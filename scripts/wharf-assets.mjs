// Optional build tool, run offline on the public CC0 1k JPG bundles.
// The game reads just the two small WebP tiles, never the originals.
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFile,writeFile} from "node:fs/promises";
import {existsSync} from "node:fs";
import {join} from "node:path";
import {chromium} from "playwright";

const directory=process.argv[2];
assert.ok(directory,"Pass the directory containing gravel_road/ and weathered_brown_planks/");
const materials=[
  {name:"gravel_road",file:"yard-gravel-v1",size:384,hash:{
    diff:"bccbb077a825bdd0eb6f607939578a6ee549822824278fb3a828f6eed3d05d45",
    nor_gl:"0920996cab9f2d62a2eb73a3589804527aa0273c4ca61b9f526ce4cba37edebc",
    ao:"edc97d68db30ab6e3a75aebe155e958e424919d8a27691905b64cb9c49d15b27",
    disp:"7a8ea90d5d19aba04385067bfb4fe16a4f79301dba227aa710fb48922c364068"
  }},
  {name:"weathered_brown_planks",file:"weatherboards-v1",size:512,hash:{
    diff:"94833feda44e025a9139f7b5723ea84e4f0258d3b54939a79e1013c133085e29",
    nor_gl:"8d38f02f121c0e58eaedc19cd668faea21381ae3ff4d5332cd90de75e6683393",
    ao:"c7bb635f609726d19f180cfb2c9bc149b490847ac2823ffa59718cbdfc4779b7",
    disp:"14b0732dad5b62843649ed3960b0471fedf553f7670bc1040584f36a5973f20d"
  }}
];

const browser=await chromium.launch({
  executablePath:process.env.CHROMIUM || (existsSync("/usr/bin/chromium")?"/usr/bin/chromium":undefined)
});
try {
  const page=await browser.newPage();
  for(const {name,file,size,hash} of materials) {
    const list=[];
    for(const [key,expected] of Object.entries(hash)) {
      const path=join(directory,name,`${name}_${key}_1k.jpg`);
      const data=await readFile(path);
      assert.equal(createHash("sha256").update(data).digest("hex"),expected,path);
      list.push("data:image/jpeg;base64,"+data.toString("base64"));
    }
    const result=await page.evaluate(async ({size,list,gravel})=>{
      const canvas=document.createElement("canvas");
      canvas.width=canvas.height=size;
      const ctx=canvas.getContext("2d",{willReadFrequently:true,alpha:false});
      ctx.imageSmoothingQuality="high";
      const fields=[];
      for(const src of list) {
        const image=new Image();
        image.src=src;
        await image.decode();
        ctx.drawImage(image,0,0,size,size);
        fields.push(ctx.getImageData(0,0,size,size).data);
      }
      const [color,normal,ao,depth]=fields;
      const batch=ctx.createImageData(size,size);
      // Luma contains grain with soft directional detail. Chroma stores
      // the surface slope for specular highlights. Zero relief at a distance.
      for(let i=0;i<batch.data.length;i+=4) {
        const base=(color[i]+color[i+1]+color[i+2])/3;
        const x=normal[i]-128,z=normal[i+1]-128;
        const grain=gravel?(base-91)*3.9+(ao[i]-240)*1.1+(depth[i]-109)*.37:
          (base-76)*2.12+(ao[i]-242)*.61+(depth[i]-151)*.28;
        const lum=132+grain+x*.55+z*.91;
        const k=gravel?1.26:1.75;
        batch.data[i]=lum+x*k;
        batch.data[i+1]=lum-(.509*x+.194*z)*k;
        batch.data[i+2]=lum+z*k;
        batch.data[i+3]=255;
      }
      ctx.putImageData(batch,0,0);
      return canvas.toDataURL("image/webp",gravel?.80:.78).split(",")[1];
    },{size,list,gravel:name==="gravel_road"});
    const bytes=Buffer.from(result,"base64");
    assert.equal(bytes.toString("ascii",8,12),"WEBP");
    assert.ok(bytes.length<120000 && bytes.length>8000);
    await writeFile("src/assets/world/"+file+".webp",bytes);
    console.log("Packed",file,bytes.length,"bytes");
  }
} finally {await browser.close();}
