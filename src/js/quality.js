// Adapt only the 3D framebuffer after the automatic presets bottom out.
// Use real painted intervals (simulation time is clamped). Require several
// windows to recover so a short pause or a quiet view cannot cause flicker.
const scales = [1, .84, .70];

export class AutoResolution {
  index = 0;
  elapsed = 0;
  frames = 0;
  stable = 0;

  get scale() { return scales[this.index]; }

  reset(keepScale = false) {
    this.elapsed = this.frames = this.stable = 0;
    if (!keepScale) this.index = 0;
  }

  sample(dt) {
    if (!Number.isFinite(dt) || dt <= 0) return false;
    this.elapsed += Math.min(dt, .5);
    this.frames++;
    if (this.elapsed < 2 || this.frames < 10) return false;
    const fps = this.frames / this.elapsed;
    const previous = this.index;
    this.elapsed = this.frames = 0;
    if (fps < 20 && this.index < scales.length - 1) this.index++;
    this.stable = fps > 28 && this.index > 0 ? this.stable + 1 : 0;
    if (this.stable >= 6) this.index--;
    if (this.index === previous) return false;
    this.stable = 0;
    return true;
  }
}

// A repeating lattice for smooth value noise. One bilinear sample replaces
// four sine hashes per octave. No additional image requests or runtime RNG.
export function terrainNoise(DataTexture, red, unsignedByte, linear, repeat) {
  const size = 128, bytes = new Uint8Array(size * size);
  for (let y = -64; y < 64; y++) {
    for (let x = -64; x < 64; x++) {
      const hash = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      bytes[(y & 127) * size + (x & 127)] = Math.round((hash - Math.floor(hash)) * 255);
    }
  }
  const noise = new DataTexture(bytes, size, size, red, unsignedByte);
  noise.magFilter = noise.minFilter = linear;
  noise.wrapS = noise.wrapT = repeat;
  noise.needsUpdate = true;
  return noise;
}
