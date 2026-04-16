//acessando os elementos html por id
const inputTarefas = document.getElementById("inputTarefas")
const btnAdicionar = document.getElementById("btnAdicionar")
const listaTarefas = document.getElementById("listaTarefas")
const btnLimpar = document.getElementById("btnLimpar")

//função no botão adicionar
btnAdicionar.addEventListener("click", adicionarTarefas)

btnLimpar.addEventListener("click", () => alert("Limpando..."))

function adicionarTarefas() {
    const vTarefa = inputTarefas.value

    if (vTarefa === "") {
        alert("Digite uma tarefa")
        return
    }

    const li = document.createElement("li")
    li.innerText = vTarefa

    //marcar como concluida
    li.addEventListener("click", () => {
        li.classList.toggle("concluída")
    })

    //remover itens da lista
    li.addEventListener("dblclick", () => {
        li.remove()
    })

    //adiciona itens na lista
    listaTarefas.appendChild(li)

    inputTarefas.value = ""    


}
