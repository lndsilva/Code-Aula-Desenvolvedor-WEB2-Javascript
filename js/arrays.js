//array de linha -> vetor
// const nomes = ['Maria','José','Jesus']
// nomes[3] = 'Deus'

// console.log(nomes)
// console.log(nomes[2])
// console.log(nomes[3])
// console.log(nomes[0])
// console.log(nomes[2],nomes[0],nomes[1])
// console.log(`${nomes[2]} é filho de ${nomes[0]} e ${nomes[1]}`)
// const carros = [] //criando um vetor

// //inserindo valores nas posições do vetor
// carros[0] = 'BMW'
// carros[10] = 'Fusca'
// carros[15] = 'Fiat'
// carros[2] = 'Monza'
// carros[30] = 'BYD'
// carros[31] = 'Voyage'
// carros[1] = 'Corsa'
// console.log(carros)
// console.log(carros[1])

//instanciando arrays
const carros = new Array('Fusca', 1972, 'Preto', 'WHC 2538', 10500)

console.log(carros)
carros[5] = 'Placa preta'
console.log(`Valor do carro: R$ ${carros[4]}`)
console.log(carros)