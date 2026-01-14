function dogrun() {
    let petAge = document.querySelector(".petAge");
    let humanAge = document.querySelector(".humanAge");

    let age = Math.log(petAge.value) * 16 + 31;

    humanAge.value = Math.floor(age);
}

const dogButton = document.querySelector('.btn1');
dogButton.addEventListener('click', dogrun);

function catrun() {
    let catAge = document.querySelector(".catAge");
    let humanAge = document.querySelector(".humanAge2");

    let age = 24 + (catAge.value - 2) * 4;

    humanAge.value = Math.floor(age);
}

const catButton = document.querySelector('.btn2');
catButton.addEventListener('click', catrun);