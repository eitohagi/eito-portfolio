/** 1段目: 鳥の形を描き、明るさ・模様・個体番号を記録する */
export const birdVertex = `#version 300 es
precision highp float;
layout(location=0) in vec4 aShape;   // x,y: 部品の中の位置 0-1 / z: 部品 / w: 左右
layout(location=1) in vec4 iPos;     // xyz: 位置(px) / w: 羽ばたきの位相
layout(location=2) in vec4 iForward; // xyz: 進む向き / w: 傾き
layout(location=3) in vec3 iMeta;    // x: 大きさ(px) / y: 個体番号 / z: 羽ばたきの強さ
uniform vec2 uView;
uniform float uTilt;
out vec3 vPos;
out vec3 vMark; // 部品, 翼の付け根からの距離, 腹側かどうか
flat out float vId;

const float PI = 3.14159265;

vec3 wing(float s, float c, float side, float phase, float power) {
  float a1 = .16 + .72 * power * sin(phase);
  float a2 = a1 * .35 + .85 * power * sin(phase - 1.05) - .06;
  float joint = .42, span = 1.35;
  float inner = min(s, joint) * span, outer = max(s - joint, 0.) * span;
  float y = inner * sin(a1) + outer * sin(a2);
  float z = inner * cos(a1) + outer * cos(a2);
  float tip = max(s - joint, 0.) / (1. - joint);
  float lead = .2 + .15 * sin(min(s / joint, 1.) * PI * .5) - .62 * pow(tip, 1.6);
  float width = .46 * (1. - pow(s, 3.)) + .03;
  // 翼の先を風切羽のように分ける
  float feather = abs(fract(s * 11.) - .5) * 2.;
  width *= 1. - .38 * smoothstep(.5, .75, s) * feather;
  return vec3(lead - c * width, y + .05 * sin(c * PI) * (1. - s), z * side);
}

vec3 body(float t, float a) {
  float r = .03 * smoothstep(0., .1, t) * (1. - smoothstep(.8, 1., t))
          + .07 * exp(-pow((t - .2) / .075, 2.))
          + .135 * exp(-pow((t - .52) / .2, 2.));
  return vec3(.74 - 1.25 * t, r * sin(a) + .03 * (1. - t), r * cos(a));
}

void main() {
  vec3 p;
  if (aShape.z < .5) p = body(aShape.x, aShape.y * 2. * PI);
  else if (aShape.z < 1.5) p = wing(aShape.x, aShape.y, aShape.w, iPos.w, iMeta.z);
  else p = vec3(-.36 - .5 * aShape.x + .07 * abs(aShape.y - .5), .01,
                (aShape.y - .5) * (.1 + .42 * aShape.x));
  p.y -= .05 * iMeta.z * sin(iPos.w - .3); // 羽ばたきの反動で体が上下する

  vec3 f = normalize(iForward.xyz);
  vec3 r = normalize(cross(f, vec3(0, 1, 0)));
  vec3 u = cross(r, f);
  float cr = cos(iForward.w), sr = sin(iForward.w);
  vec3 up = u * cr + r * sr;
  vec3 right = r * cr - u * sr;

  float size = iMeta.x / 2.5;
  vec3 w = iPos.xyz + (f * p.x + up * p.y + right * p.z) * size;
  // 少し下から見上げる
  float c = cos(uTilt), s = sin(uTilt);
  w = vec3(w.x, w.y * c - w.z * s, w.y * s + w.z * c);
  float persp = 900. / (900. - w.z);
  vPos = w;
  vMark = vec3(aShape.z, aShape.x, aShape.z < .5 ? step(sin(aShape.y * 2. * PI), .1) : 0.);
  vId = iMeta.y;
  gl_Position = vec4(w.xy * persp / uView * 2., -w.z / 2000., 1.);
}`;

export const birdFragment = `#version 300 es
precision highp float;
in vec3 vPos;
in vec3 vMark;
flat in float vId;
out vec4 color;
void main() {
  vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos)));
  if (n.z < 0.) n = -n;
  float white = 1.;
  if (vMark.x < .5) white = vMark.z > .5 ? 1. : .5;       // 腹は白、背は灰色
  else if (vMark.x < 1.5) white = 1. - .85 * smoothstep(.6, .78, vMark.y); // 翼の先は黒
  else white = 1. - .8 * smoothstep(.55, .75, vMark.y);   // 尾の先も黒
  float diff = max(dot(n, normalize(vec3(-.5, .75, .55))), 0.);
  float light = mix(.27, 1., white) * (.34 + .8 * diff);
  color = vec4(clamp(light, 0., 1.), white, vId, 1.);
}`;

export const screenVertex = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2. - 1., 0., 1.);
}`;

/**
 * 2段目: 鉛筆の質感。「鉛筆シャチ.toe」の orca_pencil シェーダーから
 * 手ブレ・斜線・輪郭のかすれ・紙の凹凸の計算を移したもの。
 */
export const pencilFragment = `#version 300 es
precision highp float;
uniform sampler2D uShape;
uniform vec2 uView;    // 表示サイズ(px)
uniform float uRatio;  // 画面の画素密度
uniform float uFrame;  // 描き直しの回数
uniform float uSpacing;
out vec4 color;

#define PAPER vec3(.965, .95, .91)
#define GRAPHITE vec3(.20, .21, .24)
#define WOBBLE 1.3

mat2 Rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}
float hatch(vec2 px, float ang, float sp, float seed) {
  vec2 r = Rot(-ang) * px;
  float row = floor(r.y / sp);
  float wander = (noise(vec2(r.x * .012 + seed, row * 1.7)) - .5) * .7;
  float d = abs(fract(r.y / sp + wander) - .5) * sp;
  float w = .35 + .55 * noise(vec2(r.x * .04, row * 3.1 + seed));
  float line = 1. - smoothstep(w, w + .9, d);
  float len = 35. + 45. * hash(vec2(row, seed));
  line *= smoothstep(.22, .38, noise(vec2(r.x / len + row * 3.3, seed * 9.1 + row)));
  line *= .55 + .45 * noise(vec2(r.x * .15, row + seed * 4.));
  return line;
}
vec4 shape(vec2 px) { return texture(uShape, px / uView); }

void main() {
  vec2 px = gl_FragCoord.xy / uRatio;
  vec2 boil = vec2(hash(vec2(uFrame, 1.)), hash(vec2(uFrame, 2.))) * 100.;
  vec2 bOff = (vec2(hash(vec2(uFrame, 3.)), hash(vec2(uFrame, 4.))) - .5) * 3.;
  vec2 wob = (vec2(noise(px * .03 + boil), noise(px * .03 + boil + 17.)) - .5) * 2. * WOBBLE;

  vec2 q = px + wob;
  vec4 g = shape(q);
  if (g.a < .02) { color = vec4(0.); return; }
  float light = g.r / g.a;

  // 輪郭: 外側のふち / 模様の境目 / 重なった鳥の境目
  vec4 l = shape(q - vec2(.9, 0.)), r = shape(q + vec2(.9, 0.));
  vec4 d = shape(q - vec2(0., .9)), u = shape(q + vec2(0., .9));
  float rim = 1. - min(min(l.a, r.a), min(d.a, u.a));
  float mark = length(vec2(r.g - l.g, u.g - d.g));
  float over = step(.01, abs(r.b - l.b) + abs(u.b - d.b)) * step(rim, .5);
  float edge = max(max(rim * .85, clamp(mark, 0., 1.) * .5), over);
  edge *= .55 + .45 * smoothstep(.25, .55, noise(px * .05 + boil));

  // 線の太さは元のまま、間隔だけ鳥の大きさに合わせて縮める
  float k = 7. / uSpacing;
  vec2 hpx = px * k + bOff;
  float dark = 1. - clamp(light, 0., 1.);
  float ink = 0.;
  ink = 1. - (1. - ink) * (1. - .60 * hatch(hpx,  .78, 7.,   1.) * smoothstep(.10, .28, dark));
  ink = 1. - (1. - ink) * (1. - .65 * hatch(hpx, -.62, 7.,   2.) * smoothstep(.35, .52, dark));
  ink = 1. - (1. - ink) * (1. - .75 * hatch(hpx,  .18, 5.6,  3.) * smoothstep(.55, .72, dark));
  ink = 1. - (1. - ink) * (1. - .85 * hatch(hpx, 1.35, 4.55, 4.) * smoothstep(.75, .90, dark));
  ink = max(ink, dark * .18);
  ink = 1. - (1. - ink) * (1. - .9 * edge);
  float tooth = .6 * noise(hpx * .85 + boil * .1) + .4 * noise(hpx * .3 + 5.);
  ink = clamp(ink * mix(.45, 1., smoothstep(.2, .75, tooth)) * .92, 0., 1.);

  color = vec4(mix(PAPER, GRAPHITE, ink) * g.a, g.a);
}`;
