const pessoa = {
    nome: "João Andrade",
    idade: 45,
    cidade: 'São Paulo',
    atividades: [
        "Pescar", "Viajar",
        "Ler", "Escrever"
    ],
    cargo: ["Administrador",
        "Secretária", "Diretor", "Gerente"],
    estado: "São Paulo"
}

console.log(`Seu nome ${pessoa.nome}
    sua idade ${pessoa.idade}
    sua cidade ${pessoa.cidade}
    seu estado ${pessoa.estado}
    sua atividade ${pessoa.atividades[3]}
    seu cargo ${pessoa.cargo[2]}`)