let mode = document.querySelector('body')
let btnTema = document.getElementById('btnTema')

let btnImagem = document.getElementById('btnImagem')
let myImage = document.getElementById('fotoPrincipal')

let btnHobbies = document.getElementById('btnAdicionarHobby')
let myHobbies = document.getElementById('listaHobbies')

let btnCor = document.getElementById('randomColors')
let myBody = document.querySelector('body')


let myName = document.getElementById('titulo')
let myDescription = document.getElementById('descricao')

let counterSpan = document.querySelector('span')
let counter = Number(localStorage.getItem('myCounter')) || 0
counterSpan.innerText = counter

let btnReset = document.getElementById('btnReset')
let btnConselho = document.getElementById('btnConselho')

//guardar estado inicial da página - para o botão RESET
let initialName = myName.innerText
let initialDescription = myDescription.innerText
let inicialImage = myImage.src
let initialHobbies = myHobbies.innerHTML
let initialBgColor = myBody.style.backgroundColor

// --- //

function changeColorMode() {

    mode.classList.toggle('dayMode')
    mode.classList.toggle('nightMode')
}

if (btnTema) {
    btnTema.addEventListener('click', changeColorMode)
}

// --- //

function changeImage() {

    let secondImageURL = "https://static.vecteezy.com/ti/vetor-gratis/p1/3354891-business-online-training-seminar-or-courses-background-illustration-vetor.jpg"

    if (myImage.src == inicialImage) {
        myImage.src = secondImageURL
    } else {
        myImage.src = inicialImage
    }
}

if (btnImagem) {
    btnImagem.addEventListener('click', changeImage)
}

// --- //

function addHobbies() {
    let myHobbie = prompt('Que Hobbie queres adicionar?')
    
    
    if (myHobbie && myHobbie.trim() != '') {
        let myLi = document.createElement('li')
        myLi.textContent = myHobbie
        myHobbies.appendChild(myLi)
    }
}

if (btnHobbies) {
    btnHobbies.addEventListener('click', addHobbies)
}

// --- //

function randomColor() {

    let r = Math.floor(Math.random() * 256)
    let g = Math.floor(Math.random() * 256)
    let b = Math.floor(Math.random() * 256)

    let color = "rgb(" + r + "," + b + "," + g + ")"

    myBody.style.backgroundColor = color

}

if (btnCor) {
    btnCor.addEventListener('click', randomColor)
}

// --- //

let myForm = document.getElementById('formPerfil')

myForm.addEventListener('submit', function (event) {
    event.preventDefault()

    let formData = new FormData(this)

    myName.innerText = formData.get('nome') + ' Portfólio'
    myDescription.innerText = formData.get('frase')
    myBody.style.backgroundColor = formData.get('cor')
    myImage.src = formData.get('novaFoto')

    this.reset()

    //extra contador
    counter++
    localStorage.setItem('myCounter', counter)
    counterSpan.innerText = counter

})

// --- //

window.addEventListener("keydown", function (event) {
    if (event.key == 'e') {
        alert('Tem a certeza que acabou o exercício?')
    }
})

//extra botão reset
function resetAll() {

    if (myBody.classList.contains('nightMode')) {
        myBody.classList.remove('nightMode')
        myBody.classList.add('dayMode')
    }

    myImage.src = inicialImage
    myHobbies.innerHTML = initialHobbies
    myBody.style.backgroundColor = initialBgColor
    myName.innerText = initialName
    myDescription.innerText = initialDescription

}

if (btnReset) {
    btnReset.addEventListener('click', resetAll)
}

//extra API

btnConselho.addEventListener('click', function(){
    fetch('https://api.adviceslip.com/advice')
    .then(response => response.json())
    .then(data => {
        console.log(data.slip.advice)

        let myAdvice = document.createElement('p')
        myAdvice.textContent = data.slip.advice
        myAdvice.id = 'pgConselho'

        let antigo = document.getElementById('pgConselho')
        if (antigo){
            antigo.remove()
        }

        document.getElementById('portfolio').appendChild(myAdvice)
    })
})