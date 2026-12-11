/*Kris M.
Title: The process of putting up a christmas tree
Instructions: Press your mouse to put up ornaments onto the tree!
To remove the ornaments, press any key.


*/

//declaring variables, but these are the 2 arrays
let x = [] //stores the horiztonal position(left/right)
let y = [] //stores the vertical position(up/down)
let list = []

function setup() { //runs once the sketch starts
createCanvas(500, 500); //the canvas
}


function draw(){ //will draw tree, stars and ornaments in {}
background(255, 195, 0);
  
//the tree
  noStroke()
  fill("green"); //color of tree
  triangle(160, 150, 250, 50, 330, 150); //top
  triangle(100, 250, 250, 100, 400, 250); //middle
  triangle(60, 350, 250, 200, 440, 350); //bottom
//the tree trunk
  noStroke()
  fill(100, 20, 0);
  square(200, 350, 100);


//star picture
  loadImage(libraries, "Star");{
  image(250, 5, 50);
  }

//the star
  noStroke();
  fill("yellow");

//top point
  triangle(250, 5, 235, 45, 265, 45);

  //upper right point
  triangle(290, 30, 255, 45, 265, 60);

//lower right point
  triangle(280, 75, 255, 55, 250, 70);

//lower left point
  triangle(220, 75, 250, 55, 250, 70);

//upper left point
  triangle(210, 30, 245, 45, 235, 60);

//fill in middle
  circle(250, 50, 25);

  //circle ornament
  strokeWeight(2)
  stroke("black")
  line(40, 60, 40, 45);
  fill("red");
  circle(40, 60, 20);

  //square ornament
  strokeWeight(2);
  stroke("black");
  line(80, 100, 80, 85);
  fill("yellow");
  square(65, 100, 30);

  //triangle ornament
  strokeWeight(2);
  stroke("black");
  line(100, 140, 100, 185);
  fill("blue");
  triangle(85, 185, 115, 185, 100, 155);
}


//more ornaments
  for(let i = 0; i < list.length; i++) { /*the for loop repeats the ornament code for every ornament in the arrays.
  "i" starts at 0 but increases by 1 each time until it reaches the number of ornaments. (the array slots)
  its like: i = what will happen, 0 = first ornament, 1 = second ornament, 2 = third ornament, etc..*/
  list[i].show()
}
/*NTS: the "for" loop goes through all the positions saved in the arrays and draws a circle&line for every ornament.
the array is saving where to draw and the loop goes through the saved place to draw and draws it.*/


//add ornaments when mouse is pressed
function keyPressed() {
if (mouseX > 60 && mouseX < 440 & key === 'r', 'y', 'b') { /*the if statement will check if the mouse is between 60 and 440(the tree).
if it is, an ornament will be added to the tree, if not then nothing will be added.*/
list.push(mouseX); //saves the mouses horiztonal positon in xrray
list.push(mouseY); //saves the mouses vertical positon in the yrray

let ornament = new Ornament(mouseX, mouseY);
list.push(ornament)


}}

//delete ornaments when a key is pressed
function keyPressed() {
  if(key === 'backspace'){
list.pop(); //removes last saved position in array

}}
/*Example used to help with class: https://p5js.org/reference/p5/class/ */

class Ornament{
  constructor(tempX, tempY, tempShape){
    this.x = tempX
    this.y = tempY
    this.shape = tempShape
  }}



keyPressed();{
  show();{
    if(key === 'r'){
    if(this.shape == "Circle"){
    strokeWeight(2);
    stroke("black")
    line(this.x, this.y, this.x, this.y - 15); //line uses x1, y1, x2, y2. -15 moves the end of the line 15 up. (always keeps the line ontop of the ornament)
    fill("red");
    circle(this.x, this.y, 20); //will draw the red circle at the saved x and y position. 20 means 20 wide (keeps the circle in its consisant size)
    }}}
/*NTS: the "for" loop goes through all the positions saved in the arrays and draws a circle&line for every ornament.
the array is saving where to draw and the loop goes through the saved place to draw and draws it.*/

    
    else if(this.shape == "Square"){
    strokeWeight(2);
    stroke("black");
    line(this.x, this.y, this.x, this.y);
    fill("yellow");
    square(this.x, this.y, 30);

    }
    else if(this.shape == "Triangle"){
    strokeWeight(2);
    stroke("black");
    line(this.x, this.y, this.x, this.y);
    fill("blue");
    triangle(this.x, this.y, this.x, this.y, this.x, this.y);
    
    }



  }


function keyPressed(){
  if(key === 's'){
    saveCanvas(myCanvas.png)



  }



}


