let faceColors = ["#FFBBE5","#B3D8B2","#C5E7ED","#FAF5AB","#CCC4E5"];
let eyeColors  = ["#E5A8A8","#B593C4","#92D794","#9595CC","#B8B5E4"];
let noseColors = ["#4E7646","#6b4b7a","#DD9AA6","#8585BE","#402f5a"];
let browsColors = ["#8EB5D8","#997AA8","#E5A3AF","#8585BE","#A893C7"];
let blushColors = ["#F9AD97","#F19B9B","#FFA1AF","#EA48BB","#FF78C1"];

let faceColor, eyeColor, noseColor, browsColor, blushColor;
let go = false; 

function setup() {
  createCanvas(400, 400);
  randomizeColors();
}

function draw() {
  
  background("black");

  fill("rgb(247,240,198)");
  textSize(16);
  textAlign(CENTER);
  text("Click C to change my color!", width/2, 40);

  
  if (go) {
    randomizeColors();
  }

  
  let factorX = map(mouseX, 0, width, 0.5, 1.5);
  let factorY = map(mouseY, 0, height, 0.5, 1.5);

  //Face
  let faceW = 200 * factorX;
  let faceH = 250 * factorY;
  let faceCorner = 20 * factorX;

  noStroke();
  fill(faceColor);
  rectMode(CENTER);
  rect(width/2, height/2, faceW, faceH, faceCorner);

  //Eyes
  let eyeOffsetX = faceW/4;
  let eyeW = 40 * factorX;
  let eyeH = 60 * factorY;
  let pupilW = eyeW/2;
  let pupilH = eyeH*0.7;

  let eye1X = width/2 - eyeOffsetX;
  let eye2X = width/2 + eyeOffsetX;
  let eyeY = height/2 - 20 * factorY;

  stroke(50);
  strokeWeight(3);
  fill("white");
  ellipse(eye1X, eyeY, eyeW, eyeH);
  ellipse(eye2X, eyeY, eyeW, eyeH);

  noStroke();
  fill(eyeColor);
  ellipse(eye1X, eyeY, pupilW, pupilH);
  ellipse(eye2X, eyeY, pupilW, pupilH);

  fill("black");
  ellipse(eye1X, eyeY, pupilW*0.6, pupilH*0.6);
  ellipse(eye2X, eyeY, pupilW*0.6, pupilH*0.6);

  fill(255);
  ellipse(eye1X - pupilW/4, eyeY - pupilH/4, 10, 10);
  ellipse(eye2X - pupilW/4, eyeY - pupilH/4, 10, 10);

  //Nose
  let noseW = 20 * factorX;
  let noseH = 15 * factorY;
  fill(noseColor);
  ellipse(width/2, height/2, noseW, noseH);

  //Mouth
  let mouthW = 80 * factorX;
  let mouthH = 40 * factorY;
  let mouthY = height/2 + 60 * factorY;
  let mouthDegree = map(mouseX, 0, width, -0.3, 0.3);

  stroke(0);
  strokeWeight(2 + factorX);
  fill(faceColor);
  arc(width/2, mouthY, mouthW, mouthH, 0 + mouthDegree, PI - mouthDegree);

  //Eyebrows
  let browW = 40 * factorX;
  let browH = 10 * factorY;
  noStroke();
  fill(browsColor);
  ellipse(eye1X, eyeY - 50 * factorY, browW, browH);
  ellipse(eye2X, eyeY - 50 * factorY, browW, browH);

  //Blush
  let blushW = 50 * factorX;
  let blushH = 50 * factorY;
  fill(blushColor);
  ellipse(width/2 - 85 * factorX, height/2 + 20 * factorY, blushW, blushH);
  ellipse(width/2 + 85 * factorX, height/2 + 20 * factorY, blushW, blushH);
}

function randomizeColors() {
  faceColor = random(faceColors);
  eyeColor = random(eyeColors);
  noseColor = random(noseColors);
  browsColor = random(browsColors);
  blushColor = random(blushColors);
}


function keyPressed() {
  if (key === 'c' || key === 'C') {
    go = true;
  }
}

function keyReleased() {
  if (key === 'c' || key === 'C') {
    go = false;
  }
}
