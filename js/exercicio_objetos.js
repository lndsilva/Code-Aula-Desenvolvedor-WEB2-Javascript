/*Crie um objeto pessoa com nome, peso e altura. 
Adicione um método (função) 
chamado calcularIMC dentro desse objeto.
IMC(peso / (altura * altura))
Mostrar o resultado inserido por você.
*/

const pessoa = {
    nome: "José Averaldo",
    peso: 80.50,
    altura: 1.80,
    imc: function (peso, altura) {
        return peso / (altura * altura)
    }
}

console.log(`
    Seu nome: ${pessoa.nome} 
    seu peso: ${pessoa.peso} 
    sua altura: ${pessoa.altura}
    seu IMC: ${imc(pessoa.peso, pessoa.altura)}`)