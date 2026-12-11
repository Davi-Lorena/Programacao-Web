const input = document.querySelector("input")

const btnAdd = document.querySelector("#add-btn")
const btnDec = document.querySelector("#dec-btn")
const btnInsert = document.querySelector("#insert-btn")

const qtdItens = document.querySelector("#qtd")
const total = document.querySelector("#total")
const ul = document.querySelector("ul")

let contador = 0

btnAdd.onclick = () => {
    let qtd = Number(qtdItens.textContent)
    qtd++ 
    qtdItens.textContent = qtd 
}

btnDec.onclick = () => {
    let qtd = Number(qtdItens.textContent)
    if(qtd > 1) {
        qtd--
    }
    qtdItens.textContent = qtd 
}

btnInsert.onclick = () => {
    const nome = input.value.trim()

    if(!nome) {
        alert("Vazio não da, uai")
        return
    }

    const qtd = Number(qtdItens.textContent)

    const novoItem = itemLista(nome, qtd)

    ul.innerHTML += novoItem

    let totalProdutos = Number(total.textContent)
    totalProdutos++
    total.innerText = totalProdutos

    qtdItens.innerText = 1
    input.value = ""
}

const removeItem = (e) => {
    const li = e.parentNode

    li.remove()

    let totalProdutos = Number(total.textContent)
    totalProdutos--
    total.innerText = totalProdutos
}

const itemLista = (nome, quantidade) => {
    return  `
        <li>
            <p>${nome}. Quantidade:       
                <span>${quantidade}</span>
            </p>    
            <button onclick={removeItem(this)} class="rem-btn">X</button>
        </li>
    `
}