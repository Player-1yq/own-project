let canvas = document.querySelector('.circle');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight
let circle = canvas.getContext("2d");
let width = canvas.width;
let height = canvas.height;
let x = width / 2;
let y = height / 2;
let deg = 0;
let rad = 0;
let r = height / 2 - 50;
let timer;

function draw() {
    if (deg <= 360) {
        deg++;
        rad = deg * Math.PI / 180;
        circle.beginPath();
        circle.arc(x, y, r, 0, rad, false)
        circle.fillStyle = '#EE6C4D';
        circle.fill();
        circle.closePath();
    }
    else {
        deg = 0;
        circle.clearRect(0, 0, width, height);
    }
}

timer = setInterval(draw, 1000)