let titulo = document.querySelector("#titulo")
let paragrafo = document.querySelector(".mensagem")
let botao = document.querySelector("#botao")
let n2Caixa = document.querySelector("#caixa")
let botao2 = document.querySelector("#tema")
let lista = document.querySelector("#lista")
let botao3 = document.querySelector("#adicionar")
let e3 = document.querySelector("#aviso")
let botao4 = document.querySelector("#mostrar")
let finaltitulo = document.querySelector("#tituloFinal")
let finalTexto = document.querySelector("#textoFinal")
let botaoFinal = document.querySelector("#botaoFinal")

botao.addEventListener("click", function(){

    titulo.textContent = "Titulo alterado"
    paragrafo.textContent = "Dom funcuonando!"
})

botao2.addEventListener("click" , function(){

    n2Caixa.classList.toggle("escuro")
    

})

botao.addEventListener("click" , function(){
    let novoitem = document.createElement("li")

    novoitem.textContent = "novo item"

    lista.append(novoitem)
})


botao4.addEventListener("click", function(){
    e3.classList.toggle("escondido")

})

botaoFinal.addEventListener("click", function(){
    finaltitulo.textContent = "Dia 23 concluído"
    finalTexto.textContent = "Revisão de DOM finalizada"
    finaltitulo.classList.add("concluido")
})