// One short spoken excerpt per letter. Keep them out of the ambient sound bank
// so starting a game or leafing through the journal costs no audio downloads.
export const excerpts = [
  "assets/world/voice/01.mp3", "assets/world/voice/02.mp3", "assets/world/voice/03.mp3",
  "assets/world/voice/04.mp3", "assets/world/voice/05.mp3", "assets/world/voice/06.mp3",
  "assets/world/voice/07.mp3", "assets/world/voice/08.mp3", "assets/world/voice/09.mp3",
  "assets/world/voice/10.mp3", "assets/world/voice/11.mp3"
];
export const seaExcerpts=[
  "assets/world/voice/12.mp3", "assets/world/voice/13.mp3", "assets/world/voice/14.mp3",
  "assets/world/voice/15.mp3", "assets/world/voice/16.mp3"
];
export const tourExcerpts=[
  "assets/world/voice/17.mp3", "assets/world/voice/18.mp3", "assets/world/voice/19.mp3"
];
const recordings=excerpts.concat(seaExcerpts,tourExcerpts);
export const tourRecording=stop=>stop===0?0:recordings.indexOf(tourExcerpts[stop-1]);

async function loadClip(ctx, url, signal) {
  const data = await fetch(url, { signal });
  if (!data.ok) throw Error("Voice unavailable");
  const buffer = await data.arrayBuffer();
  if (!signal.aborted) return ctx.decodeAudioData(buffer);
}

// A new page can open while the previous MP3 is being decoded. Never start a
// stale source or let a late onended reset the new page's button and music.
export class LetterPlayer {
  constructor(load = loadClip) {
    this.load = load;
  }
  stop(state = "idle") {
    const current = this.current;
    if (!current) return;
    this.current = null;
    clearTimeout(current.timer);
    current.request.abort();
    const { audio, node } = current;
    if (node) {
      node.onended = null;
      node.stop();
      node.disconnect();
      audio.setVolumes(audio.soundLevel, audio.musicLevel);
    }
    current.display(state);
  }
  async start(index, audio, display) {
    this.stop();
    const { ctx } = audio;
    if (!ctx || !audio.sound || !audio.soundLevel || !recordings[index]) return display("unavailable");
    const request = new AbortController();
    const active = this.current = { request, audio, display };
    active.timer = setTimeout(() => this.stop("failed"), 12000);
    display("loading");
    try {
      // Resume during the tap on phones, before awaiting any network I/O.
      const [, clip] = await Promise.all([ctx.resume(), this.load(ctx, recordings[index], request.signal)]);
      if (this.current !== active) return;
      clearTimeout(active.timer);
      if (!audio.sound || !audio.soundLevel) return this.stop();
      const node = ctx.createBufferSource();
      node.buffer = clip;
      node.connect(audio.fxBus);
      node.onended = () => { if (this.current === active) this.stop(); };
      node.start();
      active.node = node;
      audio.musicBus.gain.setTargetAtTime(audio.music ? audio.musicLevel * 0.003 : 0, ctx.currentTime, .08);
      display("playing", clip.duration);
    } catch {
      if (this.current === active) this.stop("failed");
    }
  }
}

const player = new LetterPlayer();

export function stopLetter() {
  player.stop();
}

export function prepareLetter(host, index, audio) {
  stopLetter();
  const face = host.querySelector(".ranger-voice");
  const button = face.querySelector("button");
  const status = host.querySelector(".voice-status");
  status.textContent = "";
  button.hidden = index === null;
  button.onclick = null;
  if (button.hidden) return;
  const show = (state, duration) => {
    const active = state === "playing" || state === "loading";
    button.dataset.state = state;
    button.style.setProperty("--voice-duration", (duration || 0) + "s");
    button.setAttribute("aria-pressed", String(active));
    const label = {
      idle: "Слушать", playing: "Стоп", loading: "Загрузка", failed: "Ещё раз", unavailable: "Без звука"
    }[state];
    button.querySelector("span").textContent = label;
    button.title = active ? "Остановить запись" : state === "unavailable" ? "Включи звук в настройках" :
      state === "failed" ? "Повторить загрузку записи" : "Послушать Семёна";
    button.setAttribute("aria-label", button.title);
    status.textContent = state === "failed" ? "Не удалось загрузить запись. Попробуй ещё раз." : "";
    if (!active) {
      window.removeEventListener("pagehide", stopLetter);
      window.removeEventListener("blur", stopLetter);
      document.removeEventListener("visibilitychange", stopLetter);
    }
  };
  button.disabled = !audio.ctx || !audio.sound || !audio.soundLevel;
  show(button.disabled ? "unavailable" : "idle");
  button.onclick = () => {
    if (player.current) return stopLetter();
    window.addEventListener("pagehide", stopLetter);
    window.addEventListener("blur", stopLetter);
    document.addEventListener("visibilitychange", stopLetter);
    player.start(index, audio, show);
  };
}
