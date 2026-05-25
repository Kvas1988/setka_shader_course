let myShader;

function preload() {
  // Load shader files from your project folder
  // myShader = loadShader('shader.vert', 'done_tasks/01_circles.frag');
  myShader = loadShader('shader.vert', 'shader.frag');

}

function setup() {
  // Shaders require WEBGL mode
  // createCanvas(windowWidth, windowHeight, WEBGL);
  createCanvas(400, 400, WEBGL);
  pixelDensity(1);
  noStroke();
}

function draw() {
  background(0);
  
  // Activate the shader
  shader(myShader);
  plane();
  
  // Pass data (uniforms) from p5.js to the shader
  myShader.setUniform('u_resolution', [width, height]);
  myShader.setUniform('u_time', millis() / 1000.0);
  // myShader.setUniform('u_mouse', [mouseX, mouseY]);
  
  // Draw a geometry to display the shader on
  // rect(-width/2, -height/2, width, height);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

