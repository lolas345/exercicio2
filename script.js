// Nome
let nome = prompt("Digite o seu nome:");
while (nome === "" || nome === null) {
  alert("Erro: Digite um nome válido!");
  nome = prompt("Digite o seu nome:");
}
localStorage.setItem("nome", nome);
const nomeSalvo = localStorage.getItem("nome");
console.log("Nome armazenado no localStorage:", nomeSalvo);

const textoNome = document.querySelector("p");
textoNome.innerHTML = `❤️ Olá ${nomeSalvo}`;


const usuario = {
  nome: "Eloáa",
  idade: 17,
};
localStorage.setItem("usuario", JSON.stringify(usuario));
const usuarioSalvo = JSON.parse(localStorage.getItem("usuario"));
console.log(usuarioSalvo);


localStorage.removeItem("usuario");

const input = document.getElementById("inputTarefa");
const botao = document.getElementById("btnAdicionar");
const listaTarefa = document.getElementById("lista");


let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function atualizarLista() {
  listaTarefa.innerHTML = "";

  tarefas.forEach((tarefa, index) => {
    let itemTarefa = document.createElement("li");

    if (tarefa.concluida) {
      itemTarefa.classList.add("concluida");
    }

    itemTarefa.innerHTML = `
            <span>${tarefa.texto}</span>
            <button class="btn-apagar">❌</button>
        `;

    itemTarefa.addEventListener("click", () => {
      tarefas[index].concluida = !tarefas[index].concluida;
      atualizarLista();
    });

    itemTarefa.querySelector(".btn-apagar").addEventListener("click", (e) => {
      removerTarefa(index);
    });

    listaTarefa.appendChild(itemTarefa);
  });

  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function removerTarefa(index) {
  tarefas.splice(index, 1);
  atualizarLista();
}

botao.addEventListener("click", () => {
  const tarefa = input.value;
  if (tarefa) {
    tarefas.push({
      texto: tarefa,
      concluida: false,
    });
    input.value = "";
    atualizarLista();
  }
});


const btnTema = document.getElementById("tema");
const modeIcon = document.getElementById("mode-icon");
const body = document.body;

btnTema.addEventListener("click", () => {
  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    modeIcon.classList.replace("fa-moon", "fa-sun");
  } else {
    modeIcon.classList.replace("fa-sun", "fa-moon");
  }
});

atualizarLista();