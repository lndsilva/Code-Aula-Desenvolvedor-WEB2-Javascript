const pessoa = {
    nome: "Senac",
    email: "sac@sp.senac.br",
    telefone: 37373900
}

console.log(pessoa)
console.log(`Seu nome é ${pessoa.nome} 
    seu e-mail ${pessoa.email} 
    seu telefone ${pessoa.telefone}`)

const usuario = {
    nome: "Maria Joaquina",
    idade: 30,
    email: 'maria.joaquina@hotmail.com',
    ativo: true
}

console.log(`Usuário: ${usuario.nome} seu status é: ${usuario.ativo}`)

const carro = {
    marca: "Toyota",
    modelo: "Corolla",
    buzinar: function () {
        return "Beep Beep"
    }
}
console.log(`O carro ${carro.marca} - ${carro.buzinar()}`)

const produto = { nome: "Notebook", preco: 2500 }

//adicionar uma nova propriedade no objeto
produto.estoque = 10
//apagando uma propriedade criada
delete produto.estoque

console.log(`Produto: ${produto.nome}
    \nPreço: ${produto.preco}
    \nQuantidade: ${produto.estoque}`)

//Array de objetos
const carrinho = [
    { produto: "Livro", preco: 50 },
    { produto: "Caneta", preco: 5 },
    { produto: "Caderno", preco: 15 }
]

carrinho.forEach(
    (item) => console.log(`Nome do produto: ${item.produto} seu preço: ${item.preco}`)
)