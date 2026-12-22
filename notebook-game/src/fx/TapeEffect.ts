import { Effect } from 'postprocessing';
import { Uniform } from 'three';

// The whole VHS look in one full-screen pass (as separate effects it takes three): cold and faded colors, red and blue
// out of register, scanlines, grain and dark corners.
const FRAGMENT = /* glsl */ `
uniform float lines;

const float SATURATION = 0.28;
const vec2 SHIFT = vec2(0.0014, 0.0006);
const float LINES = 0.08;
const float GRAIN = 0.16;
// hue turned by -0.03 rad
const vec3 HUE = vec3(0.99970002, 0.01746749, -0.01716792);

vec3 grade(const in vec3 c) {
  vec3 color = vec3(dot(c, HUE.xyz), dot(c, HUE.zxy), dot(c, HUE.yzx));
  float average = (color.r + color.g + color.b) / 3.0;
  return min(color + (average - color) * SATURATION, 1.0);
}

vec3 overlay(const in vec3 dst, const in vec3 src) {
  return mix(2.0 * src * dst, 1.0 - 2.0 * (1.0 - src) * (1.0 - dst), step(0.5, dst));
}

void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
  vec2 shift = SHIFT * vec2(1.0, aspect);
  vec3 color = vec3(
    grade(texture2D(inputBuffer, uv + shift).rgb).r,
    grade(inputColor.rgb).g,
    grade(texture2D(inputBuffer, uv - shift).rgb).b
  );
  vec2 line = vec2(sin(uv.y * lines), cos(uv.y * lines));
  color = mix(color, overlay(color, line.xyx), LINES);
  vec3 grain = min(color * rand(uv * (1.0 + time)), 1.0);
  color = mix(color, color + grain - min(color * grain, 1.0), GRAIN);
  color *= smoothstep(0.8, 0.25 * 0.799, distance(uv, vec2(0.5)));
  outputColor = vec4(color, inputColor.a);
}
`;

const DENSITY = 1.6; // scanlines per pixel of height

export class TapeEffect extends Effect {
  constructor() {
    super('TapeEffect', FRAGMENT, { uniforms: new Map([['lines', new Uniform(0)]]) });
  }

  override setSize(_width: number, height: number) {
    this.uniforms.get('lines')!.value = Math.round(height * DENSITY);
  }
}
