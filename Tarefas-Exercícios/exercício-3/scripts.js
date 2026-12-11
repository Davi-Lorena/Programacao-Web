const btnAdd = document.querySelector("#btn-add")
const ul = document.querySelector("ul")
const inputNome = document.querySelector("input")

btnAdd.addEventListener("click", () => {
    const nomeProduto = inputNome.value

    if(!nomeProduto) {
        alert("Digite o nome do produto")
        return
    }

    const newLi = gerarLista(nomeProduto)
    ul.innerHTML += newLi

    inputNome.value = ""
})

const gerarLista = (nome) => {
    return `
            <li>
                <p>${nome}, quantidade: <span>1</span></p>
                <button onclick="inc(this)" class="btn-inc">+</button>
                <button onclick="dec(this)" class="btn-dec">-</button>
            </li>
            `
}

const inc = (e) => {
    const li = e.parentNode
    const span = li.querySelector("span")
    let qtd = Number(span.innerText)

    qtd++ 

    span.innerText = qtd
}

const dec = (e) => {
    const li = e.parentNode
    const span = li.querySelector("span")
    let qtd = Number(span.innerText)

    qtd-- 

    if(qtd <= 0) {
        li.remove()
        return
    }

    span.innerText = qtd
}