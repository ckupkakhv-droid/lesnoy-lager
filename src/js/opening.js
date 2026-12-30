export const welcome = ["Я оставил топор у костра. Здесь когда-то встречали путников. Давай вернём им дорогу в долину. Начнём с дров для первого покупателя.",
   "I left an axe by the fire. Travellers used to gather here. Let’s find a way back into the valley, starting with firewood for our first customer."];
export const guideName = ["Семён · Лесничий", "Semyon · Ranger"];

export function welcomeNote(boot, text, language) {
  const k = language === "ru" ? 0 : 1;
  const note = boot.querySelector(".letter-intro") || document.createElement("aside");
  note.className = "letter-intro";
  note.innerHTML = '<i aria-hidden="true"></i><b></b><span></span>';
  note.querySelector("b").textContent = guideName[k];
  note.querySelector("span").textContent = text[k];
  if (!note.parentNode) boot.querySelector("#boot-sub").before(note);
}

// The opening and renderer must agree about the context and backing size.
// A resize between picking a hero and reaching camp is valid (rotation).
export function defaultQuality() {
  const touch=(navigator.maxTouchPoints??0)>0 || "ontouchstart" in window;
  const size=Math.min(window.screen?.width || innerWidth,window.screen?.height || innerHeight);
  const mobile=window.matchMedia?.("(pointer: coarse)").matches ||
    /Android|iPhone|iPad|iPod|Mobile|Silk|Kindle/i.test(navigator.userAgent || "") || touch && size>0 && size<=820;
  const modest=navigator.deviceMemory<=3 || (navigator.hardwareConcurrency || 8)<=4;
  return mobile ? modest?"lite":"medium" : modest?"medium":"high";
}

const caps={high:2,medium:1.5,lite:1,low:.85};
const budgets={low:105e4,lite:16e5,medium:32e5,high:83e5};
export function pixelRatio(quality) {
  return Math.min(window.devicePixelRatio||1,caps[quality],
    Math.sqrt(budgets[quality]/Math.max(1,innerWidth*innerHeight)));
}

export function sizeCanvas(canvas,quality) {
  const ratio=pixelRatio(quality);
  const width=Math.max(1,Math.floor((canvas.clientWidth||innerWidth)*ratio));
  const height=Math.max(1,Math.floor((canvas.clientHeight||innerHeight)*ratio));
  if(canvas.width!==width) canvas.width=width;
  if(canvas.height!==height) canvas.height=height;
  return ratio;
}

export function softwareRenderer(gl) {
  const info=gl.getExtension("WEBGL_debug_renderer_info");
  return !!info && /swiftshader|llvmpipe|software rasterizer/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
}

export function soilImage() {
  const image=new Image();
  image.src="assets/world/ground-v1.webp";
  return image;
}
