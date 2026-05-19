#version 300 es
precision highp float;

uniform float uTime;

out vec4 fragColor;

void main() {
  float dst = distance(
    vec2(200., 200.),
    gl_FragCoord.xy
  );

  dst += uTime*60.;
  dst = mod(dst, 60.) / 60.;

  fragColor = vec4(vec3(dst), 1.0);
}
