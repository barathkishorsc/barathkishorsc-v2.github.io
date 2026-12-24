// The finale — clean, architectural dark-mode engineering backdrop.
// Deep obsidian-slate studio with a subtle precision micro-grid, calm pointer-
// reactive light pool, and restrained warm-amber/crimson horizon accent.

export const V6 = `#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main(){
  vUV = vec2(aPos.x, 1.0 - aPos.y);
  gl_Position = vec4(aPos * 2.0 - 1.0, 0.0, 1.0);
}`;

export const F6_PLATE = `#version 300 es
precision highp float;
in vec2 vUV;
uniform vec2  uRes;
uniform float uTime;
uniform float uAspect;
uniform float uGlow;
uniform vec2  uPar;
out vec4 frag;

void main(){
  vec2 uv = vUV;
  vec2 px = uv * uRes;

  // deep obsidian-slate studio gradient
  vec3 col = mix(vec3(0.024, 0.028, 0.036), vec3(0.012, 0.014, 0.018), uv.y);

  // calm overhead ambient wash
  vec2 topC = vec2(0.5 + uPar.x * 0.05, 0.28 + uPar.y * 0.03);
  vec2 td = (uv - topC) * vec2(uAspect, 1.0);
  float wash = exp(-dot(td, td) * 2.1);
  col += vec3(0.055, 0.062, 0.082) * wash * uGlow;

  // restrained warm accent glow along the lower center horizon
  vec2 botC = vec2(0.5 - uPar.x * 0.04, 0.96);
  vec2 bd = (uv - botC) * vec2(uAspect * 0.72, 1.45);
  float accent = exp(-dot(bd, bd) * 3.6);
  float breathe = 0.92 + 0.08 * sin(uTime * 0.45);
  col += vec3(0.145, 0.032, 0.028) * accent * uGlow * breathe;

  // subtle architectural micro-grid (engineering blueprint feel)
  float stepPx = 48.0;
  vec2 gUv = mod(px + vec2(uPar.x * -10.0, uPar.y * -6.0), stepPx);
  float gx = smoothstep(1.2, 0.0, min(gUv.x, stepPx - gUv.x));
  float gy = smoothstep(1.2, 0.0, min(gUv.y, stepPx - gUv.y));
  float line = max(gx, gy);

  // tiny intersection nodes
  float dNode = length(min(gUv, stepPx - gUv));
  float node = smoothstep(2.2, 0.7, dNode);

  // radial mask so the grid whispers around the centre and fades cleanly at edges
  float mask = exp(-dot((uv - vec2(0.5)) * vec2(uAspect * 0.68, 1.05),
                        (uv - vec2(0.5)) * vec2(uAspect * 0.68, 1.05)) * 1.6);
  float pGlow = exp(-dot((uv - (vec2(0.5) + uPar * 0.22)) * vec2(uAspect, 1.0),
                         (uv - (vec2(0.5) + uPar * 0.22)) * vec2(uAspect, 1.0)) * 5.0);

  col += vec3(0.32, 0.36, 0.44) * line * mask * 0.055 * uGlow;
  col += vec3(0.75, 0.56, 0.46) * node * (mask * 0.14 + pGlow * 0.28) * uGlow;

  // ultra-soft edge vignette
  float vig = smoothstep(1.38, 0.35, length((uv - 0.5) * vec2(1.08, 1.02)));
  col *= mix(0.55, 1.0, vig);

  frag = vec4(col, 1.0);
}`;
