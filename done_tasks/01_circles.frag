#version 300 es
precision highp float;

uniform float u_time;

out vec4 fragColor;

float circle(vec2 pos1, vec2 pos2, float speed, float k) {
  float dst = distance(pos1, pos2);
  dst -= u_time*speed;
  dst = mod(dst, k) / k;
  return round(dst);
}

void main() {

  fragColor = vec4(
    circle(vec2(200.), gl_FragCoord.xy, 60., 30.),
    circle(vec2(200.), gl_FragCoord.xy, 40., 30.),
    circle(vec2(200.), gl_FragCoord.xy, 50., 30.),
    1.0
  );
}
