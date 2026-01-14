function run() {
    let data = document.querySelector(".data"); // помещаем в переменную верхнее поле ввода
    let rez = document.querySelector(".rez"); // помещаем в переменную нижнее поле ввода
    let number = data.value; // помещаем в переменную содержимое верхнего поля ввода

    number = Math.round(number); // округляем
    rez.value = number; // выводим результат в нижнее поле
}
