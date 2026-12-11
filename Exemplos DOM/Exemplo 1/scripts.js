const main = document.querySelector("main")
const span = document.querySelector("span")
const button = document.querySelector("button")

const geraCorAleatória = () => {
    const novaCor = {
        r: Math.trunc(Math.random() * 256),
        g: Math.trunc(Math.random() * 256),
        b: Math.trunc(Math.random() * 256)
    }

    return novaCor
}

button.onclick = () => {
    const cor = geraCorAleatória()

    main.style.backgroundColor = `rgb(${cor.r}, ${cor.g}, ${cor.b})`

    span.innerText = `rgb(${cor.r}, ${cor.g}, ${cor.b})`

}