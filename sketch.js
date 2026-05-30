let myShader;
let video;
let fb;

function preload() {
  // Load shader files from your project folder
  // myShader = loadShader('shader.vert', 'done_tasks/01_circles.frag');
  myShader = loadShader('shader.vert', 'shader.frag');
  video = createVideo('/assets/vapor.mp4');

}

function setup() {
  // Shaders require WEBGL mode
  // createCanvas(windowWidth, windowHeight, WEBGL);
  createCanvas(400, 400, WEBGL);
  pixelDensity(1);
  noStroke();

  fb = createFramebuffer();
  video.volume(0);
  video.loop();
  video.hide();
}

function draw() {
  background(0);
  
  fb.begin();
  // Activate the shader
  shader(myShader);
  // scale(1, -1);
  plane();
  
  // Pass data (uniforms) from p5.js to the shader
  myShader.setUniform('u_resolution', [width, height]);
  myShader.setUniform('u_time', millis() / 1000.0);
  myShader.setUniform('u_video', video);
  myShader.setUniform('u_fb', fb.color);
  fb.end();
  
  image(fb, -width/2, -height/2, width, height);
  // Draw a geometry to display the shader on
  // rect(-width/2, -height/2, width, height);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

