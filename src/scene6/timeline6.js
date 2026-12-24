// The closing section's entrance timing, in seconds from first sight.
// Clean, brisk arrival so the closing statement feels responsive and poised.

const T = {
  glow: [0.0, 0.9],
  fog: [0.0, 0.9],
  word: [0.1, 0.8],
  man: [0.1, 0.8],
  caps: [0.15, 0.85],
  bar: [0.35, 0.95],
  live: 1.0,
};

export const T6 = T;

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const span = ([a, b], t) => clamp01((t - a) / (b - a));
const ease = (v) => v * v * (3 - 2 * v);

export function sample6(t) {
  return {
    glow: ease(span(T.glow, t)),
    fog: ease(span(T.fog, t)),
    word: span(T.word, t),
    man: ease(span(T.man, t)),
    caps: span(T.caps, t),
    bar: span(T.bar, t),
    live: t >= T.live,
  };
}
