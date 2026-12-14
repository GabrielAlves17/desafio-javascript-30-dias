let numero = 10

 for(let i = 0; i <= 10; i++){

    if(i % 2 === 0){
    console.log(i)
}
 }


 let acumulador = 0

 for(let i = 1; i <= 5; i++){
    acumulador = acumulador + i
 }

 console.log(acumulador)

 
 let contador = 0

 for(let i = 1; i <= 20; i++){

    if(i % 3 === 0){
        
    contador = contador + 1
    }
 }

 console.log(contador)

    for(let i = 10; i >= 1; i--){
        console.log(i)
    }

let acumulador2 = 0

for(let i = 1; i <= 10; i++){
    if(i % 2 === 0){
        acumulador2 = acumulador2 + i
    }
}

console.log(acumulador2)

let contador2 = 0

for(let i = 1; i <= 15; i++){
    if(i % 2 != 0){
        contador2 = contador2 + 1
    }
}

console.log(contador2)



for(let i = 1; i <= 20; i++){
    if(i % 3 === 0){
        console.log("fizz")
    }
}


let contador3 = 0
let contador4 = 0

for(let i = 1; i <= 30; i++){
    if(i % 3 === 0){
    contador3++
}

if(i % 5 === 0){
    contador4++
}
}

console.log(contador3)
console.log(contador4)