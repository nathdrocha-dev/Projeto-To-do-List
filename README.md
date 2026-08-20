# 📝 To-Do List

Uma aplicação web de lista de tarefas desenvolvida com HTML, CSS, Bootstrap e JavaScript.

O projeto permite adicionar, concluir e excluir tarefas, além de armazenar os dados no navegador utilizando `localStorage`, garantindo que as tarefas continuem disponíveis mesmo após recarregar ou fechar a página.

---

## 📌 Sobre o projeto

Este projeto foi desenvolvido como parte da minha prática em desenvolvimento Front-end, com o objetivo de aplicar conceitos fundamentais de JavaScript na construção de uma aplicação interativa.

A aplicação possui uma interface simples e responsiva, permitindo que o usuário gerencie suas tarefas de forma rápida e intuitiva.

Além da manipulação do DOM, o projeto utiliza `localStorage` para persistência dos dados diretamente no navegador.

---

## 🚀 Funcionalidades

- [x] Adicionar novas tarefas
- [x] Adicionar tarefas pressionando `Enter`
- [x] Marcar tarefas como concluídas
- [x] Desmarcar tarefas concluídas
- [x] Aplicar estilo visual às tarefas concluídas
- [x] Excluir tarefas
- [x] Exibir estado vazio quando não existem tarefas
- [x] Persistir tarefas utilizando `localStorage`
- [x] Recuperar tarefas após recarregar a página
- [x] Limitar o tamanho das tarefas inseridas
- [x] Interface responsiva

---

## 🛠️ Tecnologias utilizadas

### HTML5

Utilizado para estruturar semanticamente a aplicação e seus componentes.

### CSS3

Utilizado para personalização da interface, estilização das tarefas e criação do estado visual das tarefas concluídas.

### Bootstrap

Utilizado para auxiliar na construção do layout responsivo, componentes da interface e estilização.

### JavaScript

Utilizado para implementar toda a lógica da aplicação, incluindo:

- Manipulação do DOM
- Eventos
- Arrays e objetos
- `forEach()`
- `push()`
- `splice()`
- Template literals
- Manipulação de classes CSS
- `localStorage`
- `JSON.stringify()`
- `JSON.parse()`

### Bootstrap Icons

Utilizado para os ícones presentes na interface, como adicionar, excluir e representar o estado vazio.

---

## 💾 Persistência de dados

As tarefas são armazenadas no `localStorage` do navegador.

Dessa forma, os dados permanecem disponíveis mesmo depois que a página é recarregada ou o navegador é fechado.

O projeto utiliza:

```javascript
localStorage.setItem("tarefas", JSON.stringify(data))
