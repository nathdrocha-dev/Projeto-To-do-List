let data = []
const tarefasSalvas = localStorage.getItem("tarefas")
if(tarefasSalvas){
    data = JSON.parse(tarefasSalvas)
}
adicionarTarefas()
document.getElementById("btn-adicionar").addEventListener("click", function(){
    const input = document.getElementById("input-tarefa");
    const tarefa = input.value
    if(tarefa.trim()){
        data.push({
            tarefa: tarefa,
            concluida: false
        })
        localStorage.setItem("tarefas", JSON.stringify(data))
        input.value = ""
        adicionarTarefas()
    }
})
document.getElementById("input-tarefa").addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        const input = document.getElementById("input-tarefa");
        const tarefa = input.value
        if(tarefa.trim()){
            data.push({
                tarefa: tarefa,
                concluida: false
            })
            localStorage.setItem("tarefas", JSON.stringify(data))
            input.value = ""
            adicionarTarefas()
        }
    }
});
function adicionarTarefas() {
    let lista = ""
    if(data.length > 0){
        data.forEach((item, index) =>{lista += `
        <tr data-index = "${index}" >
            <td class="text-center"><input class="form-check-input" type="checkbox" ${item.concluida ? "checked" : ""}></td>
            <td class="${item.concluida ? 'tarefa-concluida' : ''}">${item.tarefa}</td>
            <td class="text-center"><button class="btn btn-danger" title="Excluir tarefa"><i class="bi bi-trash"></i></button></td>
        </tr>
        `
        })
    } else {
        lista = `
        <tr id="estado-vazio">
            <td colspan="3" class="text-center py-5">
                <i class="bi bi-journal-x icone-vazio"></i>

                <p class="titulo-vazio mt-3 mb-1">
                    Nenhuma tarefa encontrada
                </p>

                <p class="texto-vazio mb-0">
                    Adicione uma tarefa para começar.
                </p>
            </td>
        </tr>
        `
    }
    document.getElementById("lista-tarefas").innerHTML = lista
    document.querySelectorAll(".form-check-input").forEach((checkbox) => {
    checkbox.addEventListener("change", function(){
        const index = this.closest("tr").dataset.index
        data[index].concluida = this.checked
        localStorage.setItem("tarefas", JSON.stringify(data))
        adicionarTarefas()
        })
    })
    document.querySelectorAll(".btn-danger").forEach((botao) => {
    botao.addEventListener("click", function() {
        const linha = this.closest("tr")
        const index = linha.dataset.index
        data.splice(index, 1)
        localStorage.setItem("tarefas", JSON.stringify(data))
        adicionarTarefas()
    })
})
}