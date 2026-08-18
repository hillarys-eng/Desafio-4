const nome=document.getElementById("nome");
const card=document.getElementById("card");


card.addEventListener("click",criarTitulo);

 function criarTitulo(){
const NovoTitulo=document.createElement("h2");
NovoTitulo.textContent=nome.value;
card.appendChild(NovoTitulo);
}
const tarefa = document.getElementById("tarefa");
const botao = document.getElementById("btn-tarefa");
const lista = document.querySelector("ul");

botao.addEventListener("click", adicionarTarefa);

function adicionarTarefa() {
    const novaTarefa = document.createElement("li");
    novaTarefa.textContent = tarefa.value;
    lista.appendChild(novaTarefa);

}

