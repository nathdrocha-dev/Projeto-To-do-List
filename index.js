let data = carregarTarefas()

const inputTarefa = document.getElementById("input-tarefa")
const botaoAdicionar = document.getElementById("btn-adicionar")
const listaTarefas = document.getElementById("lista-tarefas")

function gerarId() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
        return crypto.randomUUID()
    }

    return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function gerarIdUnico(idsExistentes) {
    let id

    do {
        id = gerarId()
    } while (idsExistentes.has(id))

    return id
}

function normalizarTarefas(tarefas) {
    const idsExistentes = new Set()

    return tarefas.map((item) => {
        let id = typeof item.id === "string" ? item.id : ""

        if (!id || idsExistentes.has(id)) {
            id = gerarIdUnico(idsExistentes)
        }

        idsExistentes.add(id)

        return {
            id,
            tarefa: typeof item.tarefa === "string" ? item.tarefa : "",
            concluida: item.concluida === true
        }
    })
}

function carregarTarefas() {
    try {
        const tarefasSalvas = localStorage.getItem("tarefas")

        if (!tarefasSalvas) {
            return []
        }

        const tarefas = JSON.parse(tarefasSalvas)

        if (!Array.isArray(tarefas)) {
            return []
        }

        const tarefasNormalizadas = normalizarTarefas(tarefas)
        localStorage.setItem("tarefas", JSON.stringify(tarefasNormalizadas))
        return tarefasNormalizadas
    } catch (error) {
        console.warn("Não foi possível carregar as tarefas salvas.", error)
        return []
    }
}

function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(data))
}

function escapeHtml(texto) {
    const caracteres = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    }

    return texto.replace(/[&<>"']/g, (caractere) => caracteres[caractere])
}

function adicionarTarefa() {
    const tarefa = inputTarefa.value

    if (!tarefa.trim()) {
        return
    }

    const idsExistentes = new Set(data.map((item) => item.id))

    data.push({
        id: gerarIdUnico(idsExistentes),
        tarefa,
        concluida: false
    })

    salvarTarefas()
    inputTarefa.value = ""
    renderizarTarefas()
}

function renderizarTarefas() {
    let lista = ""

    if (data.length > 0) {
        lista = data.map((item) => `
        <tr data-id="${escapeHtml(item.id)}">
            <td class="text-center"><input class="form-check-input" type="checkbox" ${item.concluida ? "checked" : ""}></td>
            <td class="${item.concluida ? "tarefa-concluida" : ""}">${escapeHtml(item.tarefa)}</td>
            <td class="text-center"><button class="btn btn-danger" title="Excluir tarefa"><i class="bi bi-trash"></i></button></td>
        </tr>
        `).join("")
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

    listaTarefas.innerHTML = lista
}

function encontrarTarefaPorId(id) {
    return data.find((item) => item.id === id)
}

function marcarTarefa(event) {
    if (!event.target.matches(".form-check-input")) {
        return
    }

    const linha = event.target.closest("tr")
    const tarefa = linha ? encontrarTarefaPorId(linha.dataset.id) : undefined

    if (!tarefa) {
        return
    }

    tarefa.concluida = event.target.checked
    salvarTarefas()
    renderizarTarefas()
}

function excluirTarefa(event) {
    const botao = event.target.closest(".btn-danger")

    if (!botao) {
        return
    }

    const linha = botao.closest("tr")
    const tarefa = linha ? encontrarTarefaPorId(linha.dataset.id) : undefined

    if (!tarefa) {
        return
    }

    data = data.filter((item) => item.id !== tarefa.id)
    salvarTarefas()
    renderizarTarefas()
}

botaoAdicionar.addEventListener("click", adicionarTarefa)

inputTarefa.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        adicionarTarefa()
    }
})

listaTarefas.addEventListener("change", marcarTarefa)
listaTarefas.addEventListener("click", excluirTarefa)

renderizarTarefas()
