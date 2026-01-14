const field = document.querySelector('.background')
field.style.width = window.innerWidth * 0.6 +'px'
field.style.height = window.innerHeight * 0.6 / 2 + 'px'

let size = window.innerWidth * 0.6 / 6 - 2
let amount = 0

const amountText = document.querySelector('.amount')
amountText.innerHTML = 18 - amount

const text = document.querySelector('.text')

const thanos = document.querySelector('.block')
thanos.addEventListener('click', function() {
    amount = amount + 1
    amountText.innerHTML = 18 - amount
    if (amount < 18) {

    }
    else {
        text.innerHTML = 'Вы спасли мир!'
    }
})