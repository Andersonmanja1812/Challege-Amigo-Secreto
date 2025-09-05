// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
  // Lista de amigos
let amigos = [];

function agregarAmigo() {
  // 1. Capturar el valor del campo de entrada
  const input = document.querySelector("#amigo");
  const nombre = input.value.trim();

  // 2. Validar la entrada
  if (nombre === "") {
    alert("Por favor, inserte un nombre.");
    return;
  }

  // 3. Actualizar el array de amigos
  amigos.push(nombre);

  // 4. Mostrar en la lista
  const lista = document.querySelector("#listaAmigos");
  lista.innerHTML += `<li>${nombre}</li>`;

  // 5. Limpiar el campo de entrada
  input.value = "";
}

// Evento al hacer click en el botón
document.querySelector(".button-add").addEventListener("click", agregarAmigo);

// Evento al presionar Enter en el input
document.querySelector("#amigo").addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    agregarAmigo();
  }
});

// Función para sortear un amigo secreto
function sortearAmigo() {
  if (amigos.length === 0) {
    alert("No hay amigos en la lista para sortear.");
    return;
  }

  const indice = Math.floor(Math.random() * amigos.length);
  const resultado = document.querySelector("#resultado");
  resultado.innerHTML = `<li>🎉 Tu amigo secreto es: <strong>${amigos[indice]}</strong></li>`;
}
