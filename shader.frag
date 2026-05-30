#version 300 es
precision highp float;

uniform float u_time;
uniform sampler2D u_video;
uniform sampler2D u_fb;
uniform vec2 u_resolution;

out vec4 fragColor;

float circle(vec2 pos1, vec2 pos2, float speed, float k) {
  float dst = distance(pos1, pos2);
  dst -= u_time*speed;
  dst = mod(dst, k) / k;
  return round(dst);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  fragColor = texture(u_video, vec2(uv.x, uv.y));

  float a = (sin(u_time)+1.)*0.5;
  float mask = step(a, uv.x);

  // float line = step(0.9, mod(1.1 - uv.x + a, 1.0));
  // vec3 green_line = vec3(0., line, 0.);
  // vec4 clr = vec4(mix(fragColor.rgb, green_line, mask), 1.);

  vec4 clr = vec4(mix(fragColor.rgb, vec3(mask), mask), 1.);
  fragColor = mix(clr, texture(u_fb, uv), mask);
}
