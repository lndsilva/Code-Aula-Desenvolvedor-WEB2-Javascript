const paragrafo = document.getElementById("paragrafo")
const param = document.getElementById("param")

const titulo = document.getElementsByClassName("titulo")


paragrafo.innerHTML = "Pensando mais a longo prazo, a complexidade dos estudos efetuados é uma das consequências dos conhecimentos estratégicos para atingir a excelência."
paragrafo.style.color = "#05c7c7ff"
param.innerHTML = "Todavia, a complexidade dos estudos efetuados aponta para a melhoria de todos os recursos funcionais envolvidos."

for (let i = 0; i < titulo.length; i++) {
   titulo[i].innerHTML = "No mundo atual, a consolidação das estruturas estende o alcance e a importância do fluxo de informações."
   titulo[i].style.color = "green"
   titulo[i].style.fontSize = "24px"
   titulo[i].style.fontWeiht = "bold"
   titulo[i].style.fontFamily = "Arial, Helvetica, sans-serif"

}