// The finale's ambient WebGL2 background canvas: clean obsidian-slate studio
// with a precision engineering micro-grid and restrained warm horizon glow.
// All closing typography is crisp DOM text (zero grunge, zero baked words).

import { program, unitQuad } from '../gl/renderer.js';
import { V6, F6_PLATE } from '../gl/shaders6.js';

export class Finale {
  constructor(back, glB) {
    this.back = { canvas: back, gl: glB };
    this.pB = { plate: program(glB, V6, F6_PLATE, 'plate6') };
    this.quadB = unitQuad(glB);
    this.par = { x: 0, y: 0 };
    this.cssW = 1280;
    this.cssH = 720;
  }

  async load() {
    // procedural shader only — instant load, zero external textures required
    return true;
  }

  resize(w, h, dpr) {
    const W = Math.round(w * dpr);
    const H = Math.round(h * dpr);
    if (this.back.canvas.width !== W || this.back.canvas.height !== H) {
      this.back.canvas.width = W;
      this.back.canvas.height = H;
    }
    this.back.gl.viewport(0, 0, W, H);
    this.cssW = w;
    this.cssH = h;
    this.res = [W, H];
  }

  render(t, s) {
    const gl = this.back.gl;
    const aspect = this.cssW / Math.max(1, this.cssH);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.clearColor(0.014, 0.016, 0.022, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bindVertexArray(this.quadB);
    const pr = this.pB.plate;
    gl.useProgram(pr.p);
    gl.uniform2f(pr.u.uRes, this.res?.[0] || this.cssW, this.res?.[1] || this.cssH);
    gl.uniform1f(pr.u.uTime, t);
    gl.uniform1f(pr.u.uAspect, aspect);
    gl.uniform1f(pr.u.uGlow, Math.max(0.35, s.glow));
    gl.uniform2f(pr.u.uPar, this.par.x, this.par.y);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.bindVertexArray(null);
  }
}
