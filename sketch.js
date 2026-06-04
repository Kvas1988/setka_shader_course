let myShader;
let fluidShader;
let video;
let fb;

function preload() {
  // Load shader files from your project folder
  // myShader = loadShader('shader.vert', 'done_tasks/01_circles.frag');
  myShader = loadShader('shader.vert', 'shader.frag');
  fluidShader = loadShader('shader.vert', 'fluid.frag');

}

function setup() {
  // Shaders require WEBGL mode
  // createCanvas(windowWidth, windowHeight, WEBGL);
  createCanvas(400, 400, WEBGL);
  pixelDensity(1);
  noStroke();

  fb = createFramebuffer();
}

function draw() {
  fb.begin();
  shader(myShader);
  // scale(1, -1);
  plane();

  myShader.setUniform('u_resolution', [width, height]);
  myShader.setUniform('u_time', millis() / 1000.0);
  // myShader.setUniform('u_video', video);
  // myShader.setUniform('u_fb', fb.color);
  fb.end();
  
  shader(fluidShader);
  fluidShader.setUniform('u_res', [width, height]);
  fluidShader.setUniform('u_time', millis() / 1000.0);
  fluidShader.setUniform('u_texture', fb.color);

  // image(fb, -width/2, -height/2, width, height);
  plane();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

