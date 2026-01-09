const form = document.getElementById("form");
const lista = document.getElementById("lista");

let entradas = JSON.parse(localStorage.getItem("entradas")) || [];

function salvarLocalStorage() {
  localStorage.setItem("entradas", JSON.stringify(entradas));
}

function renderizar() {
  lista.innerHTML = "";

  entradas.forEach((entrada, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <strong>${entrada.titulo}</strong><br>
      ${entrada.descricao}<br>
      <small>${entrada.data}</small><br>
      <button onclick="remover(${index})">Remover</button>
    `;

    lista.appendChild(li);
  });
}

function remover(index) {
  entradas.splice(index, 1);
  salvarLocalStorage();
  renderizar();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const titulo = document.getElementById("titulo").value;
  const descricao = document.getElementById("descricao").value;
  const data = document.getElementById("data").value;

  entradas.push({ titulo, descricao, data });

  salvarLocalStorage();
  renderizar();
  form.reset();
});

renderizar();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}

let deferredPrompt;
const btnInstall = document.getElementById("btnInstall");

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  btnInstall.hidden = false;
});

btnInstall.addEventListener("click", async () => {
  if (!deferredPrompt) return;

  deferredPrompt.prompt();

  const { outcome } = await deferredPrompt.userChoice;
  console.log("Usuário escolheu:", outcome);

  deferredPrompt = null;
  btnInstall.hidden = true;
});
