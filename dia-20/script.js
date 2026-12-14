let cadastro = document.querySelector("#cadastro")
let nome = document.querySelector("#nome")
let idade = document.querySelector("#idade")
let email = document.querySelector("#email")
let msgErro = document.querySelector("#erro")

cadastro.addEventListener("submit", function(event){
    event.preventDefault()

    let idadeNumero = Number(idade.value)


    if(nome.value === ""){
        msgErro.textContent = "Preencha o seu nome"
    }else if(idadeNumero === ""){
        msgErro.textContent = "Preencha sua idade"
    }else if(email.value === ""){
        msgErro.textContent = "Preencha o seu e-mail"
    }else{
        msgErro.textContent = "Cadastro valido"
    }
    


})
