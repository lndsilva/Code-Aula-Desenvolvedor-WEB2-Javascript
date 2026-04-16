//Uma escola tem 5 alunos, deseja-se saber o nome de cada aluno
//a nota1, nota2, nota3 e sua média (media = soma / 3)
//Utilizar vetores para resolver esse exercício.
const nomes = ['Maria', 'José', 'Madalena', 'João', 'Priscila']
const nota1 = [9.5, 8.0, 7.5, 9.0, 8.5]
const nota2 = [9.5, 8.0, 7.5, 9.0, 8.5]
const nota3 = [9.5, 8.0, 7.5, 9.0, 8.5]
for (let i = 0; i < 5; i++) {
    console.log(`Aluno(a) 
        ${nomes[i]} suas notas: n01: 
        ${nota1[i]} - n02: 
        ${nota2[i]} - n03: 
        ${nota3[i]} - média: 
        ${(nota1[i] + nota2[i] + nota3[i]) / 3}`)
}