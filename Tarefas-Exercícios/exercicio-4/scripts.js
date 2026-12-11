const inputInicio = document.querySelector("#inicio")
const inputFim = document.querySelector("#fim")
const inputNumero = document.querySelector("#numero")

const botaoPensar = document.querySelector("#pensar")
const botaoAdivinhar = document.querySelector("#adivinhar")

const sectionResultado = document.querySelector("#area-resultado")

sectionResultado.innerText = `Digite um número inteiro nos campos "Início" e "fim"!`

let pensarClicado = false
let contador = 0
let numeroPensado

botaoPensar.addEventListener("click", () => {
    const valorInicio = Number(inputInicio.value)
    const valorFim = Number(inputFim.value)

    if(inputInicio.value === "" || inputFim.value === "") {
        sectionResultado.innerText = `Ótimo, não estou pensando em nada.`
        return
    }

    numeroPensado = Math.floor(Math.random() * (valorFim - valorInicio + 1)) + valorInicio

    sectionResultado.innerText = `Pronto! Pensei em um número entre ${valorInicio} e ${valorFim}. Tente Adivinhar.`

    pensarClicado = true
    return numeroPensado
})

botaoAdivinhar.addEventListener('click', () => {
    if(!pensarClicado) {
        sectionResultado.innerText = `Calma Jovem! Nem pensei em nenhum número. Lembrou de clicar no "Pensar"?`
        return
    }

    const valorAdivinhacao = Number(inputNumero.value)

    if(inputNumero.value === "") {
        sectionResultado.innerText = "Digite um número inteiro para tentar adivinhar o que pensei"
        return
    }

    contador++
    if(valorAdivinhacao > numeroPensado) {
        sectionResultado.innerText = "O numero que pensei é menor"
    } else if (valorAdivinhacao < numeroPensado) {
        sectionResultado.innerText = "O numero que pensei é maior"
    } else {
        sectionResultado.innerText = `Parabens!!! Eu pensei no número ${numeroPensado}. Você conseguiu após ${contador} tentativa(s).`
    }
})