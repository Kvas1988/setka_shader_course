#version 300 es
precision highp float;

uniform float u_time;
//uniform sampler2D u_video;
//uniform sampler2D u_fb;
uniform vec2 u_resolution;

out vec4 fragColor;

const int SHAPE_COUNT = 500;

struct Circle {
  vec2 pos;
  vec3 color;
  float radius;
  vec2 mov;
};

float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

vec2 random2d(vec2 st) {
    return vec2(random(st), random(st + vec2(1.23, 4.56)));
}

vec3 random3d(vec2 st) {
  return vec3(
    random(st + 3.5),
    random(st + 1.64),
    random(st - 0.84)
  );
}

float noise(vec2 st) {
    vec2 i = floor(st);
    vec2 f = fract(st);
    float a = random(i);
    float b = random(i + vec2(1.0, 0.0));
    float c = random(i + vec2(0.0, 1.0));
    float d = random(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

vec2 noise2d(vec2 st) {
  return vec2(noise(st), noise(st-0.34));
}

//float circle(vec2 uv, vec2 offset) {
  //return step(0.5, distance(uv + offset, vec2(0.5)) + 0.35);
float circle(vec2 p, vec2 center, float radius) {
  return length(p - center) - radius;
}


void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  vec2 p = uv * 2. - 1.;
  // fragColor = texture(u_video, vec2(uv.x, uv.y));

  Circle circles[SHAPE_COUNT];
  // circles[0] = Circle(vec2(-0.5, -.2), vec3(1.0, 0.2, 0.2), 0.3);
  // circles[1] = Circle(vec2(0.5, .2), vec3(0.2, 0.6, 1.0), 0.2);

  float globalDist = 9999.0;
  vec3 clr = vec3(1.);

  for (int i = 0; i < SHAPE_COUNT; i++) {
    vec2 seed = vec2(float(i) * 15.43, float(i) * 73.91);
    vec3 color = random3d(seed);
    vec2 pos = random2d(seed) * 1.6 - 0.8;
    float radius = mix(0.05, 0.25, random(seed + 4.0));
    vec2 mov = noise2d(seed + u_time*0.1) * 2. - 1.;
    mov *= u_time*0.1;
    circles[i] = Circle(pos, color, radius, mov);
    
    float localDist = circle(p, circles[i].pos + mov, circles[i].radius);
    if (localDist <  globalDist) {
      globalDist = localDist;
      clr = circles[i].color;
    }
  }

  float edge = smoothstep(0.0, 0.01, globalDist);
  vec3 bgColor = vec3(1.0);
  vec3 finalColor = mix(clr, bgColor, edge);

  fragColor = vec4(finalColor, 1.0);
}

