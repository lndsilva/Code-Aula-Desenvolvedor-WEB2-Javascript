/*Calculadora de Área: 
Crie um objeto circulo com a propriedade raio e o pi. 
Adicione métodos para calcular a área pi*r*r e o 
perímetro(2 *pi * r) do círculo.*/
const circulo = {
    raio: 10,
    pi: 3.141552,
    area: function (raio, pi) {
        return (pi * raio * raio)
    },
    perimetro: function (raio, pi) {
        return (2 * pi * raio)
    },
    valida: true
}

console.log(`O raio ${circulo.raio} 
    o pi ${circulo.pi} 
    a área ${circulo.area(circulo.raio, circulo.pi)}
    o perímetro ${circulo.perimetro(circulo.raio, circulo.pi)}`)



