let data = []
document.getElementById("btn-adicionar").addEventListener("click", function(){
    const tarefa = document.getElementById("input-tarefa").value
    if(tarefa.trim()){
        data.push({
            tarefa: tarefa,
            concluida: false
        })
    }
})