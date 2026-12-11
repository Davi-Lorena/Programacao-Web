const express = require('express')
const fs = require('fs')
const path = require('path')
const cors = require('cors')

const app = express()

app.use(cors())

app.get("/buscar", (req, res) => {
    const data = fs.readFileSync(path.join(__dirname, 'db', 'pokemon.json'), "utf-8")
    const pokemon = JSON.parse(data)
    console.log(pokemon)

    res.json(pokemon)
})

app.get("/buscar/:tipo", (req, res) => {
    const {tipo} = req.params
    
    const data = fs.readFileSync(path.join(__dirname, 'db', 'pokemon.json'), "utf-8")
    const pokemon = JSON.parse(data)

    const resposta = pokemon.filter(pok => pok.tipos.includes(tipo))

    res.json(resposta)
})

app.get("/buscar/id/:id", (req, res) => {
    const {id} = req.params
    
    const data = fs.readFileSync(path.join(__dirname, 'db', 'pokemon.json'), "utf-8")
    const pokemon = JSON.parse(data)

    const resposta = pokemon.find(p => p.id === Number(id))

    res.json(resposta)
})

app.listen(3000, () => {
    console.log("trem funcionando")
})