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
