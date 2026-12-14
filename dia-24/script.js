let msg = document.querySelector("#mensagem")
let botao = document.querySelector("#botao")


botao.addEventListener("click" , function(){
    msg.textContent = "clique funcionando"
})

let cNome = document.querySelector("#nome")
let cResultado = document.querySelector("#resultado")

cNome.addEventListener("input" , function(){
    cResultado.textContent = cNome.value
})

let cad = document.querySelector("#cadastro")
let nome2 = document.querySelector("#nomeForm")
let msgerro = document.querySelector("#mensagemForm")

cad.addEventListener("submit" ,  function(event){
    event.preventDefault()

    if(nome2.value == ""){
        msgerro.textContent = "Preencha seu nome"
    } else {
        msgerro.textContent = "Enviado cm sucessp"
    }
})