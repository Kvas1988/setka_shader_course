#version 300 es
precision highp float;

uniform vec2 u_resolution;
uniform float u_time;

out vec4 fragColor;

float box(vec2 uv, float step_k, float width) {
  uv = abs(uv - vec2(0.5));
  float clr = step(step_k - width, max(uv.x, uv.y));
  float clr2 = step(step_k, max(uv.x, uv.y));
  clr *= 1. - clr2;

  return clr;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  float k1 = mod(u_time * 0.7, 0.5);
  float clr = box(uv, k1, 0.05);
  fragColor = vec4(
    box(uv, mod(u_time * 0.4, 0.5), 0.03),
    box(uv, mod(u_time * 0.2, 0.5), 0.03),
    box(uv, mod(u_time * 0.3, 0.5), 0.03),
    1.0
  );
}
