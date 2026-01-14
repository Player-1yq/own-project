alert("Hello world!")

function run() {
    alert("Кнопка нажата!")
}

const text = document.querySelector("#text")
const img = document.querySelector("#article-img")

const btn1 = document.querySelector(".text1")
btn1.addEventListener('click', () => openArticle('images/Aiden_Caldwell.jpg', 'Dying Light 2 Stay Human была разработана и издана компанией Techland. Команда стремилась вызвать у игроков чувство утраты и страха. Было показано, что человечество находится на грани вымирания. '))


const btn2 = document.querySelector(".text2")
btn2.addEventListener('click', () => openArticle('images/City.jpg', 'Действие Dying Light 2 происходит в Городе — огромном урбанистическом открытом мире в границах Европы, доступном игрокам для свободного исследования.Карта, которая в два раза больше (изначально задумывалась в четыре раза больше), чем Трущобы и Старый город из оригинальной игры вместе взятые (или один Пригород из расширения The Following), разбита на две отдельных области (в 2019 году заявлялась о семи), и каждой из них присущи собственные примечательные места и объекты.'))


const btn3 = document.querySelector(".text3")
btn3.addEventListener('click', function() {
    openArticle('images/Chris_Williams.jpg', 'Игра была выпущена 4 февраля 2022 года. Выяснилось, что из 7 обещанных областей до релиза дошли только Старый Вилледор и Сентрал-Луп, а Elyseum, показанный в 2018 году, упоминается лишь в диалогах; Вилледор был уменьшен в два раза.')
})


function openArticle(imgSrc, textContent) {
    img.src = imgSrc
    text.textContent = textContent
}