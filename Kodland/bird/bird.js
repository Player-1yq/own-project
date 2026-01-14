let cvs = document.querySelector("#flappybird");
let ctx = cvs.getContext("2d");

score = 0
let bird = document.createElement('img')
bird.src = "images/bird.png"
let xPos = 50
let yPos = 250
let grav = 0.2
let change = 5

let bg = document.createElement('img')
bg.src = "images/bg.png"

let pipeUp = document.createElement('img')
pipeUp.src = "images/pipeUp.png"
let pipeBottom = document.createElement('img')
pipeBottom.src = "images/pipeBottom.png"
let x = cvs.width
let y = 0

let pipes_x = [cvs.width, cvs.width + 250]
let pipes_y = [0, -100]

const gap = 110

let fg = document.createElement('img')
fg.src = "images/ground.png"

function draw(){
    ctx.drawImage(bg, 0, 0)
    ctx.drawImage(bird, xPos, yPos)
    
    //ctx.drawImage(pipeUp, x, y)
    //ctx.drawImage(pipeBottom, x, y + pipeUp.height + gap)
    for (i = 0; i < pipes_x.length; i++) {
        ctx.drawImage(pipeUp, pipes_x[i], pipes_y[i])
        ctx.drawImage(pipeBottom, pipes_x[i], pipes_y[i] + pipeUp.height + gap )
        pipes_x[i] = pipes_x[i] - 2
        if (pipes_x[i] == 50) {
            pipes_x.push(pipes_x[pipes_x.length - 1] + 250)
            pipes_y.push(Math.floor(Math.random() * pipeUp.height) - pipeUp.height)
        }
        if (xPos + bird.width >= pipes_x[i] && xPos <= pipes_x[i] + pipeUp.width && (yPos <= pipes_y[i] + pipeUp.height || yPos + bird.height >= pipes_y[i] + pipeUp.height + gap) || yPos + bird.height >= cvs.height - fg.height) {
            pipes_x = [cvs.width];
            pipes_y = [0];
            score = 0;
            xPos = 10;
            yPos = 150;
            change = 5; 
        }
        if (pipes_x[i] + pipeUp.width === xPos) {
            score++;
        }
    }
    change -= grav
    yPos = yPos - change
    ctx.drawImage(fg, 0, cvs.height - fg.height)
    console.log(score)
    ctx.fillStyle = "#000"
    ctx.font = "24px Arial"
    ctx.fillText("Score: " + score, 10, cvs.height - 24)
    requestAnimationFrame(draw)
    
}

draw()

document.addEventListener('click', function() {
    change = 4
})