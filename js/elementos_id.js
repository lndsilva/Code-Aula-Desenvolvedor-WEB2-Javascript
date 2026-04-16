//acesso aos elementos pelo id
const escrevendoID = document.getElementById("demo")
const tituloID = document.getElementById("titulo")

//acesso aos elementos pela tag
const textos = document.getElementsByTagName("h3")

//acessando elementos pela classe
const elementos = document.getElementsByClassName("subTitulo")


//modificar o conteudo do elemento selecionado pelo ID
escrevendoID.innerHTML = "O empenho em analisar o novo modelo estrutural aqui preconizado agrega valor ao estabelecimento dos paradigmas corporativos."
tituloID.innerHTML = "Trabalhando com elementos de ID"

//modificando o conteudo pela tag
for (let i = 0; i < textos.length; i++) {
    textos[i].innerHTML = "Alterado pelo javascript"
}
if (textos[0] > 0) {
    textos[0].innerHTML = "Colocar texto"
}

//modificando o conteudo pela classe
for(let i=0; i < elementos.length; i++){
    elementos[i].innerHTML = "Textos modificados"
}

console.log(escrevendoID)
console.log(tituloID)

