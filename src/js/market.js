import {ParcelDesk,fairRest as rest} from "./parcel.js";

// The fair runs on the game's own clock. A single saved value covers both
// the sales window and the short rest. Neither advances the offline ledger.
const duration = 20;

export function restoreFair(seconds) {
  return Number.isFinite(seconds) ? Math.min(duration+rest, Math.max(0, seconds)) : 0;
}

export function fairOpen(g) {
  return g.cashDispatch45?.fair > rest && g.playerAtCashier();
}

export function fairBonus(amount, active) {
  return active && amount > 0 ? Math.round(amount / 2) : 0;
}

export function collectionRate(rate, balance) {
  // Avoid a long wait after coming back from the rail or ferry districts.
  // Never transfer more than the real balance, even at a slow frame rate.
  return Math.max(rate, balance * 1.4);
}

export function ringFair(g) {
  if (!g.cashDispatch45 || g.cashDispatch45.fair > 0 ||
      !g.isBuilt("workbench") || !g.playerAtCashier()) return false;
  g.cashDispatch45.fair = duration + rest;
  return true;
}

const bell = `<svg viewBox="0 0 52 52" width="46" height="46" aria-hidden="true">
  <g stroke="#5d321a" stroke-linejoin="round" stroke-width="2.3">
    <g transform="rotate(13 26 19)">
      <circle fill="#ffc050" cx="26" cy="10" r="5"/>
      <circle fill="#af6027" cx="26" cy="38" r="6"/>
      <path fill="#f3a437" d="M10 35q4-3 5-11c1-8 5-11 11-11s10 3 11 11q1 8 5 11Z"/>
      <path fill="#ffda67" stroke="none" d="M26 14q-9 0-10 12l-2 7h15q5-13-3-19"/>
      <path fill="#c36b21" stroke="none" d="M36 27q1 6 4 7H13l2-4q14 1 21-3"/>
      <path fill="#ffce50" d="M11 33h30q5 0 3 6H8q-2-6 3-6Z"/>
      <path fill="none" stroke="#fff9cd" stroke-linecap="round" d="M23 18q-3 1-3.5 6M13 36h11"/>
    </g>
    <path d="m8 19 3 2M8 11l5 4m30 7 3-3m-2 9 4-1" fill="none" stroke="#ffedac" stroke-linecap="round"/>
  </g></svg>`;

// Only offer the bell when there's stock to sell or a customer on the way.
// It never spends money or changes reservations on the market shelves.
export class MarketBell {
  constructor(root, game, {blocked, hasGoods, words, onRing, onStamp}) {
    this.game = game;
    this.blocked = blocked;
    this.hasGoods = hasGoods;
    this.words = words;
    const button = this.button = document.createElement("button");
    button.type = "button";
    button.className = "camp-bell";
    button.hidden = true;
    button.innerHTML = bell + "<span><b></b><small></small></span><i></i>";
    this.label = button.querySelector("b");
    this.caption = button.querySelector("small");
    button.addEventListener("click", () => {
      if (button.hidden || blocked() || !hasGoods() || !ringFair(game)) return;
      this.tick(true);
      onRing();
    });
    root.append(button);
    this.parcels = new ParcelDesk(root,game,blocked,words,onStamp);
  }

  tick(force = false) {
    const g = this.game, button = this.button;
    if (!g.playerAtCashier() || !g.isBuilt("workbench") || this.blocked()) {
      if (!button.hidden) button.hidden = true;
      this.parcels.update(false);
      return;
    }
    const seconds = g.cashDispatch45?.fair || 0;
    if (this.parcels.update(seconds>rest)) {
      if (!button.hidden) button.hidden=true;
      return;
    }
    if (!force && !seconds && g.time < this.nextCheck && this.id?.startsWith("ready")) return;
    this.nextCheck = g.time + .2;
    if (!seconds && !this.hasGoods()) {
      if (!button.hidden) button.hidden = true;
      return;
    }
    if (button.hidden) button.hidden = false;
    const w = this.words, active = seconds > rest;
    const state = active ? "active" : seconds ? "rest" : "ready";
    const left = Math.ceil(active ? seconds-rest : seconds);
    const suffix = w(" с", "s");
    const id = state + left + suffix;
    if (id === this.id) return;
    this.id = id;
    button.dataset.state = state;
    button.setAttribute("aria-disabled", String(seconds > 0));
    this.label.textContent = active ? w("Ярмарка", "Market fair") + " · " + left + suffix
      : seconds ? w("До звонка ", "Ready in ") + left + suffix : w("Позвать покупателей", "Ring the bell");
    this.caption.textContent = active ? w("+50% у кассы", "+50% at the till")
      : w("+50% к выручке", "+50% sales") + " · " + duration + suffix;
    button.style.setProperty("--fair", active ? left / duration : 1-left / rest);
  }
}
