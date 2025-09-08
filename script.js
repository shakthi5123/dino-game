

//board 
let board;
let boardWidth = 750;
let boardHeight = 250;
let context;

//dino
let dinoWidth = 88;
let dinoHeight = 94;
let dinoX = 50;
let dinoY = boardHeight - dinoHeight;
let dinoImg; 
 
// javascript object 
let dino = {
    x : dinoX,
    y : dinoY,
    width : dinoWidth,
    height : dinoHeight

}

//cactus
let cactusArray = [];

let cactus1Widht = 34;
let cactus2Widht = 69;
let cactus3Widht = 102;

let cactusHeight = 70;

let cactusX = 700;
let cactusY = boardHeight - cactusHeight;

let cactus1Img;
let cactus2Img;
let cactus3Img;

//physic
let velocityX = -8;
let velocityY = 0;
let gravity = .4;

let gameOver = false;
let score = 0; 


window.onload = function(){
    board = document.getElementById("board");
    board.width = boardWidth;
    board.height = boardHeight;
    context = board.getContext("2d");

    // draw initial dinosour
    // context.fillStyle = "green";
    // context.fillRect(dino.x, dino.y, dino.width, dino.height);

    dinoImg =  new Image();
    dinoImg.src = "./img/dino.png";
    dinoImg.onload = function(){
    context.drawImage(dinoImg, dino.x, dino.y, dino.width, dino.height);
    }

    cactus1Img = new Image();
    cactus1Img.src = "./img/big-cactus1.png";

    cactus2Img = new Image();
    cactus2Img.src = "./img/big-cactus2.png";

    cactus3Img = new Image();
    cactus3Img.src = "./img/big-cactus3.png";
 

    requestAnimationFrame(update);
    setInterval(placeCactus, 1000);
    document.addEventListener("keydown", moveDino)
}

function update(){
    requestAnimationFrame(update);
    context.clearRect(0, 0, board.width, board.height)
    //dino
    velocityY += gravity;
    dino.y = Math.min(dino.y + velocityY, dinoY);
    context.drawImage(dinoImg, dino.x, dino.y, dino.width, dino.height);

    //cactus
    for(let i = 0; i < cactusArray.length; i++){
        let cactus = cactusArray[i];
        cactus.x += velocityX;
        context.drawImage(cactus.img, cactus.x, cactus.y, cactus.width, cactus.height);
        
        if (detectCollision(dino, cactus)){
            gameOver = true;
            dinoImg.src = "./img/dino-dead.png";
            dinoImg.onload = function() {
                context.drawImage(dinoImg, dino.x, dino.y, dino.width, dino.height);
            }
        }    

        
    }


 
}

function moveDino(e){
    if(gameOver){
        return;
         
    }

    if((e.code == "Space" || e.code == "ArrowUp") && dino.y == dino.y){
        velocityY = -10;

    }

}


function placeCactus(){

    //place cactus
    let cactus = {
        img : null,
        x : cactusX,
        y : cactusY,
        width : null,
        height : cactusHeight
        
    }

    let placeCactusChance = Math.random();

    if(placeCactusChance > .90){
        cactus.img = cactus3Img;
        cactus.width = cactus3Widht;
        cactusArray.push(cactus);

    }
    else if(placeCactusChance > .70){
        cactus.img = cactus2Img;
        cactus.width = cactus2Widht;
        cactusArray.push(cactus);
    }
    else if(placeCactusChance > .50){
        cactus.img = cactus1Img;
        cactus.width = cactus1Widht;
        cactusArray.push(cactus);
    }

    if(cactusArray.length > 5){
        cactusArray.shift();

    }
}

function detectCollision(a, b) {
    return a.x < b.x + b.width &&   //a's top left corner doesn't reach b's top right corner
           a.x + a.width > b.x &&   //a's top right corner passes b's top left corner
           a.y < b.y + b.height &&  //a's top left corner doesn't reach b's bottom left corner
           a.y + a.height > b.y;    //a's bottom left corner passes b's top left corner
}