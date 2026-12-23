"use client";

import { useEffect, useRef } from "react";
import {
  birdFragment,
  birdVertex,
  pencilFragment,
  screenVertex,
} from "./bird-shaders";

const FPS = 8; // 元の作品と同じく、1秒に8回描き直す
const MAX_BIRDS = 80;
const INSTANCE_FLOATS = 11;
const TILT = -0.75;

type Bird = {
  p: [number, number, number];
  v: [number, number, number];
  phase: number;
  rate: number;
  scale: number;
  roll: number;
  glide: number;
};

/** 鳥1羽の形 (胴・左右の翼・尾) を、0-1 の座標の格子として作る */
function buildShape() {
  const data: number[] = [];
  const grid = (nx: number, ny: number, part: number, side: number) => {
    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < ny; j++) {
        for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) {
          data.push((i + a) / nx, (j + b) / ny, part, side);
        }
      }
    }
  };
  grid(20, 10, 0, 1);
  grid(66, 3, 1, 1);
  grid(66, 3, 1, -1);
  grid(4, 6, 2, 1);
  return new Float32Array(data);
}

function createProgram(gl: WebGL2RenderingContext, vs: string, fs: string) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vs],
    [gl.FRAGMENT_SHADER, fs],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const log = gl
      .getAttachedShaders(program)
      ?.map((s) => gl.getShaderInfoLog(s))
      .join("\n");
    console.error("PencilBirds:", gl.getProgramInfoLog(program), log);
    return null;
  }
  return program;
}

function createFlock(): Bird[] {
  const spread = (n: number) => (Math.random() - 0.5) * n;
  return Array.from({ length: MAX_BIRDS }, () => ({
    p: [spread(3), spread(0.8), spread(2)],
    v: [0.8, spread(0.2), spread(0.6)],
    phase: Math.random() * 6.28,
    rate: 8.5 + spread(2.5),
    scale: 0.8 + Math.random() * 0.4,
    roll: 0,
    glide: Math.random() * 100,
  }));
}

/** 群れを dt 秒だけ進める。長さの単位は「鳥1羽の翼の幅」 */
function stepFlock(birds: Bird[], t: number, dt: number, halfWidth: number) {
  const reach = Math.max(halfWidth * 0.34, 1);
  const goal = [
    Math.sin(t * 0.33) * reach,
    Math.sin(t * 0.47) * 0.2,
    Math.cos(t * 0.33) * 0.7,
  ];
  for (const b of birds) {
    const acc = [0, 0, 0];
    const align = [0, 0, 0];
    let near = 0;
    for (const o of birds) {
      if (o === b) continue;
      const d = [b.p[0] - o.p[0], b.p[1] - o.p[1], b.p[2] - o.p[2]];
      const dist = Math.hypot(d[0], d[1], d[2]) + 1e-4;
      if (dist < 1.1) {
        for (let i = 0; i < 3; i++) acc[i] += (d[i] / dist) * (1.1 - dist) * 4;
      }
      if (dist < 1.8) {
        near++;
        for (let i = 0; i < 3; i++) align[i] += o.v[i];
      }
    }
    const pull = [0.45, 1.4, 1.1];
    for (let i = 0; i < 3; i++) {
      if (near) acc[i] += (align[i] / near - b.v[i]) * 0.9;
      acc[i] += (goal[i] - b.p[i]) * pull[i];
    }
    // 画面の端に近づいたら内側へ旋回する
    const over = Math.abs(b.p[0]) - Math.max(halfWidth - 1.6, 0.8);
    if (over > 0) acc[0] -= Math.sign(b.p[0]) * over * 3;
    const [vx, , vz] = b.v;
    for (let i = 0; i < 3; i++) b.v[i] += acc[i] * dt;
    b.v[1] *= 0.92;
    const speed = Math.hypot(...b.v) + 1e-4;
    const limited = Math.min(Math.max(speed, 0.7), 1.35);
    for (let i = 0; i < 3; i++) {
      b.v[i] *= limited / speed;
      b.p[i] += b.v[i] * dt;
    }
    const turn = (vx * b.v[2] - vz * b.v[0]) / (limited * limited * dt);
    b.roll += (Math.max(-0.9, Math.min(0.9, turn * 0.5)) - b.roll) * 0.25;
    b.phase += b.rate * dt;
  }
}

export default function PencilBirds() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl2", { antialias: false });
    if (!canvas || !gl) return;

    const shapeProgram = createProgram(gl, birdVertex, birdFragment);
    const pencilProgram = createProgram(gl, screenVertex, pencilFragment);
    if (!shapeProgram || !pencilProgram) return;

    const shape = buildShape();
    const vertexCount = shape.length / 4;
    const birdArray = gl.createVertexArray();
    gl.bindVertexArray(birdArray);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, shape, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
    const instances = new Float32Array(MAX_BIRDS * INSTANCE_FLOATS);
    const instanceBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, instances.byteLength, gl.DYNAMIC_DRAW);
    [[1, 4, 0], [2, 4, 4], [3, 3, 8]].forEach(([slot, size, offset]) => {
      gl.enableVertexAttribArray(slot);
      gl.vertexAttribPointer(slot, size, gl.FLOAT, false, INSTANCE_FLOATS * 4, offset * 4);
      gl.vertexAttribDivisor(slot, 1);
    });
    const emptyArray = gl.createVertexArray();

    const texture = gl.createTexture();
    const depth = gl.createRenderbuffer();
    const target = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    for (const [key, value] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ]) {
      gl.texParameteri(gl.TEXTURE_2D, key, value);
    }

    let width = 0;
    let height = 0;
    let ratio = 1;
    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, canvas.width, canvas.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindRenderbuffer(gl.RENDERBUFFER, depth);
      gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, canvas.width, canvas.height);
      gl.bindFramebuffer(gl.FRAMEBUFFER, target);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depth);
    };

    const flock = createFlock();
    const uniform = (program: WebGLProgram, name: string) =>
      gl.getUniformLocation(program, name);
    let frame = 0;

    const draw = (dt: number) => {
      if (!width || !height) return;
      // 大きさなどは app/design.ts (調整パネル) の値を使う
      const style = getComputedStyle(canvas);
      const read = (name: string, fallback: number) => {
        const value = parseFloat(style.getPropertyValue(name));
        return Number.isFinite(value) ? value : fallback;
      };
      const size = read("--bird-size", 100);
      const count = Math.min(MAX_BIRDS, Math.round(read("--bird-count", 24)));
      const top = read("--bird-top", 20) / 100;
      const birds = flock.slice(0, count);

      const steps = 3;
      for (let i = 0; i < steps; i++) {
        const t = 4 + (frame + i / steps) / FPS;
        stepFlock(birds, t, dt / steps, width / 2 / size);
      }
      frame++;

      const centerY = (0.5 - top) * height;
      birds.forEach((b, i) => {
        // ときどき羽ばたきを弱めて滑空する
        const glide = Math.sin(frame * 0.045 + b.glide);
        const power = 1 - 0.75 * Math.max(0, glide * 2.2 - 1.2);
        instances.set(
          [
            b.p[0] * size,
            b.p[1] * size + centerY / Math.cos(TILT),
            b.p[2] * size + 0,
            b.phase,
            ...b.v,
            b.roll,
            size * b.scale,
            (i + 1) / (MAX_BIRDS + 1),
            power,
          ],
          i * INSTANCE_FLOATS,
        );
      });

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.bindFramebuffer(gl.FRAMEBUFFER, target);
      gl.clearColor(0, 0, 0, 0);
      gl.enable(gl.DEPTH_TEST);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.useProgram(shapeProgram);
      gl.uniform2f(uniform(shapeProgram, "uView"), width, height);
      gl.uniform1f(uniform(shapeProgram, "uTilt"), TILT);
      gl.bindVertexArray(birdArray);
      gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, instances);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, vertexCount, birds.length);

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.disable(gl.DEPTH_TEST);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(pencilProgram);
      gl.uniform2f(uniform(pencilProgram, "uView"), width, height);
      gl.uniform1f(uniform(pencilProgram, "uRatio"), ratio);
      gl.uniform1f(uniform(pencilProgram, "uFrame"), frame % 997);
      gl.uniform1f(uniform(pencilProgram, "uSpacing"), Math.max(2.4, size * 0.03));
      gl.bindVertexArray(emptyArray);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    resize();
    for (let i = 0; i < 40; i++) stepFlock(flock.slice(0, 40), 4, 0.05, 4);
    draw(1 / FPS);

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resizer = new ResizeObserver(() => {
      resize();
      draw(0.001);
    });
    resizer.observe(canvas);

    // 画面の外にあるときと、別のタブを見ているときは止める
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(canvas);
    const timer = still
      ? undefined
      : window.setInterval(() => {
          if (visible && !document.hidden) draw(1 / FPS);
        }, 1000 / FPS);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      resizer.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="birds" aria-hidden="true" />;
}
