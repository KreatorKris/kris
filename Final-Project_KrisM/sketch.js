/*Kris M.
Title: The process of putting up a christmas tree
Instructions: Press the keys shown on screen (R, Y, B) to put up ornaments onto the tree!
To remove the ornaments, press the Backspace key.


*/

//declaring variables
let list = [] //the arrays for the ornaments
let star; // declares for the imagw to be called 'star'
let treeWidth = 190 //half of tree from center
let treeheight = 300 //height of the tree
let treeXCenter = 250 //the center of the tree
let treetop = 50 // the top of the tree

function setup() { //runs once the sketch starts
createCanvas(500, 500); //the canvas\
imageMode(CENTER);
}

//will load in the star picture ontop of the tree
function preload(){ //i used my midterm to help me with loading the image
  star = loadImage("libraries/Star.png");
}

function draw(){ //will draw tree, stars and ornaments within {}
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
//tree width/2 = 190 
//tree width = 380

image(star, 250, 40, 100, 90); //the star image location

/*//the star
noStroke();
  fill("yellow"); height = 300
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
  circle(250, 50, 25);*/

  /*//circle ornament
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
*/
  textSize(25);
  fill("red");
  noStroke;
  text("Merry Christmas! Time to decorate the tree!", 10, 480);
  
  textSize(20);
  fill("black");
  text("Instructions:", 10, 30);

  textSize(14);
  fill("red");
  text("R Key = Red circle ornament", 10, 50);

  fill("yellow");
  text("Y Key = Yellow square ornament", 10, 70);

  fill("blue");
  text("B Key = Blue triangle ornament", 10, 90);

  fill("black");
  text("Backspace key = ", 10, 110);
  text("remove last ornament", 10, 127);


//more ornaments
  // print("Red ornament", list)
for(let i = 0; i < list.length; i++) { /*the for loop repeats the ornament code for every ornament in the arrays.
  "i" starts at 0 but increases by 1 each time until it reaches the number of ornaments. (the array slots)
  its like: i = what will happen, 0 = first ornament, 1 = second ornament, 2 = third ornament, etc..*/
  list[i].show()
  // print("Red Ornament")
}}
/*NTS: the "for" loop goes through all the positions saved in the arrays and draws a circle&line for every ornament.
the array is saving where to draw and the loop goes through the saved place to draw and draws it.*/

//checking if the mouse is inside the tree, so we can only put the ornaments in this space.
function treeSpace(triangleCenter, triangleTop, triangleWidth, triangleHeight){
let triangleBottom = triangleTop + triangleHeight
let xsize = triangleWidth/triangleHeight * (mouseY-triangleTop)
let rightside = triangleCenter + xsize //right side of tree
let leftside = triangleCenter - xsize //left side of tree
let triangleinside = mouseX > leftside && mouseX < rightside && mouseY > triangleTop && mouseY < triangleBottom; //having the mouse within the tree to place the ornaments
return triangleinside; //returns the value
}

//add ornaments when mouse is pressed
function keyPressed() {
if (treeSpace(treeXCenter, treetop, treeWidth, treeheight)){
/*the if statement will check if the mouse is between 60 and 440(the tree).
if it is, an ornament will be added to the tree, if not then nothing will be added.*/

if(key === 'r'){ //checks if r key is pressed 
  print("Circle")
let ornament = new Ornament(mouseX, mouseY, "Circle");
list.push(ornament) //method: adds the red circle ornament.
  print("list", list)
}

if(key === 'y'){ //checks if y key is pressed
let ornament = new Ornament(mouseX, mouseY, "Square");
list.push(ornament) //method: adds the yellow square ornament.
}

if(key === 'b'){ //checks if b key is pressed
  print("Triangle")
let ornament = new Ornament(mouseX, mouseY, "Triangle");
list.push(ornament); //method: adds the blue triangle ornament. 
}

/*if(key === 's'){
  let ornament = new Ornament(mouseX, mouseY, "Star");
  list.push(ornament);*/
}


//delete ornaments when a key is pressed

  if(key === 'Backspace'){ print("Delete")
list.pop(); //removes last saved position in array
}}

/*if(keyCode === 'ENTER'){
  saveCanvas("MyChristmasTree", "png") //trying to make it so that if you press the enter key you can save/ downlaod the tree to your files
}*/


/*Example used to help with class: https://p5js.org/reference/p5/class/ */
class Ornament{
  constructor(tempX, tempY, tempShape){
    this.size = 25
    this.x = tempX
    this.y = tempY
    this.shape = tempShape
  }

  show(){ //print("Red Ornament")
    if(this.shape == "Circle"){
    strokeWeight(2);
    stroke("black")
    line(this.x, this.y, this.x, this.y - this.size); //line uses x1, y1, x2, y2. -15 moves the end of the line 15 up. (always keeps the line ontop of the ornament)
    fill("red");
    circle(this.x, this.y, this.size); //will draw the red circle at the saved x and y position. 20 means 20 wide (keeps the circle in its consisant size)
    }
    
    else if(this.shape == "Square"){
    strokeWeight(2);
    stroke("black");
    line(this.x, this.y, this.x, this.y - this.size);
    fill("yellow");
    square(this.x-this.size/2, this.y-this.size/2, this.size);

    }
    else if(this.shape == "Triangle"){
      //print("Blue Triangle", this)
    strokeWeight(2);
    stroke("black");
    line(this.x, this.y, this.x, this.y - this.size/2);
    fill("blue");
    triangle(this.x, this.y, this.x-this.size/2, this.y+this.size, this.x+this.size/2, this.y+this.size);
    }
    
    /* else if(this.shape == "Star"){
      loadImage('libraries/Star.png')*/
      
    }}


