//criar uma estrutura de decisão para acessar o tipo de calculo desejado (switch case)
//criar funções para resolver os calculos
//soma, subtração, multiplicação e divisão
let resp, num1, num2, op, opNome

num1 = 50
num2 = 20
op = 2

console.log(`Escolha a operação desejada:\n 
    1-Somar\n 
    2-Subtrair\n 
    3-Multiplicar\n 
    4-Dividir\n`)

switch (op) {
    case 1: resp = somar(num1, num2)
        opNome = "soma"
        break
    case 2: resp = subtrair(num1, num2)
        opNome = "subtração"
        break
    case 3: resp = multiplicar(num1, num2)
        opNome = "multiplicação"
        break
    case 4: resp = dividir(num1, num2)
        opNome = "divisão"
        break
}

console.log(`A ${opNome} de ${num1} e ${num2} é: ${resp}`)


//criando funções
function somar(v1, v2) {
    return (v1 + v2)
}
function subtrair(v1, v2) {
    return (v1 - v2)
}
function multiplicar(v1, v2) {
    return (v1 * v2)
}
function dividir(v1, v2) {
    if (v2 === 0) {
        return "Impossível divisão por 0"
    } else {
        return (v1 / v2)
    }
}