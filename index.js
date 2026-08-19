let data = []
document.getElementById("btn-adicionar").addEventListener("click", function(){
    const input = document.getElementById("input-tarefa");
    const tarefa = input.value
    if(tarefa.trim()){
        data.push({
            tarefa: tarefa,
            concluida: false
        })
        input.value = ""
        Adicionartarefas()
    }
    console.log(data)
})
function Adicionartarefas() {
    let lista = ""
    if(data.length > 0){
        data.forEach((item) =>{lista += `
        <tr>
            <td class="text-center"><input class="form-check-input" type="checkbox"></td>
            <td>${item.tarefa}</td>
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
}