const idade = [10, 19, 25, 11, 14]

const novaIdade = idade.map((x) => x * 2)

console.log(`Sua idade nova: ${novaIdade}`)

//criar um array de nomes e utilizando
//map mapear nos nomes do array e criar um
//novo array com seu sobrenome
const nomes = ["Maria", "Pedro", "Paulo", "Lucas", "Isabel"]

const sobrenome = [" da Silva", " Antunes", " Fagundes", " Medeiros", " Rufino"]

const novoNome = nomes.map((nome, indice) => nome + sobrenome[indice])

console.log(`Seu nome completo: ${novoNome}`)
