#version 300 es
precision highp float;

uniform sampler2D u_texture;
uniform float u_time;
uniform vec2 u_res;


out vec4 fragColor;


// A standard GLSL pseudo-random noise generator
float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

// Simple 2D Value Noise to simulate smooth fluid currents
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

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  // Scale texture coordinates to generate an organic noise field scale
  vec2 noiseScale = uv * 6.0;
  
  // Calculate a fluid flow angle using our noise function over time
  float angle = noise(noiseScale + vec2(u_time * 0.5)) * 6.28318;
  
  // Convert that angle into a tiny, pixel-sized offset vector
  vec2 flowOffset = vec2(cos(angle), sin(angle)) * (1.5 / u_res);
  
  // Sample the color from the old frame, pulled slightly along the flow path
  vec4 previousColor = texture(u_texture, uv + flowOffset);
  
  // Dissipate the trails: slowly fade out the color and push it to dark tones
  // Changing 0.992 to a lower value (like 0.95) makes trails disappear faster
  vec4 fadedColor = previousColor * 0.992;
  
  // Optional: Apply a tiny color-shifting effect to simulate chemical reactions
  fadedColor.r += 0.001; // Slowly shift fading trails toward warmer tones
  
  fragColor = fadedColor;
  fragColor.r = 1.;
}

