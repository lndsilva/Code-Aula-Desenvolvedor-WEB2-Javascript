/*let cont = 0

do {
    console.log("Executei o código " + cont)
    cont++
    //cont = cont + 1
} while (cont <= 10)

let impar = 1
do {
    console.log(`Número impar: ${impar}`)
    impar += 2
    //impar = impar + 2

} while (impar < 10)
//simulando pelo menos uma tentativa de conexão
let conectado = false
let tentativas = 0

do {
    tentativas++
    //tentativas = tentativas + 1
    console.log(`Tentando acessar ${tentativas}`)


} while (!conectado && tentativas < 3)
console.log(`Número de tentativas: ${tentativas}`)
*/
//Gerar número aleatório até sair um número alto
let num2
do {
    //random gera valor de 0 até 1
    num2 = Math.random()
    console.log(`Número escolhido: ${num2}`)
} while (num2 <= 0.8)