

let cNome2 = document.querySelector("#nome2")
let cIdade = document.querySelector("#idade")
let cResultado2 = document.querySelector("#resultado2")
let cadastro = document.querySelector("#cadastro")



cadastro.addEventListener("submit", function(event){
    event.preventDefault()

    if(cNome2.value === ""){
        cResultado2.textContent = "Preencher nome"
    } else if(cIdade.value === ""){
        cResultado2.textContent = "Preencher idade"
    } else{
        cResultado2.textContent = "Cadastro valido!"
    }
})