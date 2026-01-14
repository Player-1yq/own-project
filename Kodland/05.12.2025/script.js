import { colord } from "https://unpkg.com/colord@2.9.3/index.mjs";
import randomColor from 'https://cdn.jsdelivr.net/npm/randomcolor@0.6.2/+esm'

const colorBlocks = document.querySelectorAll(".color-block")
//const colorName = document.querySelector(".color-name")
const btn = document.querySelector("#btn")
const color = document.querySelector("#color")
const poletteRotate = document.querySelector("#palette-rotate")
const colorsGenerateBtn = document.querySelector("#random-colors")

const currentRandomColor = randomColor()
const randomColors = generatePolette(currentRandomColor, 25)
showPalette(randomColors)

colorsGenerateBtn.addEventListener('click', function(){
    const currentRandomColor = randomColor()
    const randomColors = generatePolette(currentRandomColor, 25)
    showPalette(randomColors)
})

btn.addEventListener('click', function(){
    const currentColor = color.value
    const currentRotateAngle = poletteRotate.value
    const colors = generatePolette(currentColor, currentRotateAngle)
    

    showPalette(colors)
//    console.log(generatePolette(color.value))
})

function generatePolette(userHexColor, userRotateAngle) {
    let generate = []
    for(let i=0; i<5; i++){
        const newColor = colord(userHexColor).rotate(i*userRotateAngle).toHex()
        generate.push(newColor)
    }
    return generate
}

function showPalette(colors){
    color.value = colors[0]
    for(let i=0; i<colors.length; i++){
        colorBlocks[i].style.backgroundColor = colors[i]
        const colorName = colorBlocks[i].querySelector(".color-name")
        colorName.textContent = colors[i]
    }
}
