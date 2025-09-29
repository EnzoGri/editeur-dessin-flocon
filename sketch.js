let clear;
let X,Y,pX,pY;
let Axe,Epaisseur;
let NiveauBleu,Dist,Epaiss;
function setup() {
  createCanvas(innerWidth, innerHeight);
  clear=createButton('effacer écran')
  clear.mousePressed(clearscreen)
  Axe=createSlider(2,25,6,1) //Minimal,Maximal,initial,valeurchangement//
  Epaisseur=createSlider(1,6,1,1)
  background(0);
  angleMode(DEGREES)
  Axe.position(0,height+50)
  Epaisseur.position(0,height+70)
  
  
}

function draw() {
  X=mouseX-width/2
  Y=mouseY-height/2
  pX=pmouseX-width/2
  pY=pmouseY-height/2
  translate(width/2,height/2)
  strokeWeight(Epaisseur.value())
  if (mouseIsPressed) {
    for(let i=0; i<Axe.value(); i++) {
    Dist=dist(X,Y,0,0)
    Epaiss=Dist
    NiveauBleu=Dist
    NiveauBleu=map(NiveauBleu,0,width/2,0,255)
    Epaiss=map(Epaiss,0,width/2,10,0.5)
    strokeWeight(Epaiss)
    stroke(NiveauBleu,NiveauBleu,255)
    rotate(360/Axe.value())
    line(X,Y,pX,pY)
    push()
    scale(1,-1)
    line(X,Y,pX,pY)
    pop()
    }
  }
}
function clearscreen() {
  background(0)
}