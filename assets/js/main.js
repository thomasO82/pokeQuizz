const API_URL = "https://pokeapi.co/api/v2/pokemon/"
let pokename = ""

document.querySelector('#btnvalid').addEventListener("click", (e)=>{
    e.preventDefault()
    reply()
})

async function getPoke() {
    const random = randomize(1,151)
    const response = await fetch(API_URL + random)
    const data = await response.json()
    pokename = data.name       
    return data 
}


async function displayPoke() {
    const poke = await getPoke()    
    const imgurl = poke.sprites.front_default
    document.querySelector("#pokeimage").src = imgurl
}

function randomize(min, max) {
    return Math.round(Math.random() * (max - min) + min)
}

function reply() {
    if (document.querySelector("#response").value == pokename) {
        displayPoke()    
    }
}

displayPoke()


