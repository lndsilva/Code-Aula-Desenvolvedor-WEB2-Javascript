let cont = 0

while (cont <= 10) {
    console.log(`Você está repetindo ${cont}`)
    cont++
    //cont = cont + 1
}

let i = 0
while (i < 10) {
    console.log("Número: " + 1)
    i++
}

let contagem = 5
while (contagem >= 0) {
    console.log(`Lançamento em: ${contagem}`)
    contagem--
    //contagem = contagem - 1
}

//encontrar o próximo número primo
let num = 265897
let encontrar = true

while (encontrar) {
    num++
    //num = num + 1
    if (num % 2 !== 0 && num % 3 !== 0) {
        console.log(`Próximo primo: ${num}`)
        encontrar = false
    }
}

let soma = 0; let num1 = 1
while(soma < 100){
    soma += num1
    //soma = soma + num1
    num1++
    console.log(`Numeros que entraram na soma: ${soma}`)
}
console.log(`Somatória total: ${soma}`)
