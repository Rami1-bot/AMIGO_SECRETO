let amigos = [];

function agregarAmigo() {
  const input = document.getElementById("amigo");
  const nombre = input.value.trim();

  if (nombre === "") {
    alert("Por favor, inserte un nombre");
    return;
  }

  const nombreNormalizado = nombre.toLowerCase();

  const yaExiste = amigos.some(a => a.toLowerCase() === nombreNormalizado);
  if (yaExiste) {
    alert("Este nombre ya fue agregado (sin distinguir mayúsculas)");
    return;
  }

  amigos.push(nombre); // Guardamos el nombre con formato original
  input.value = "";
  mostrarListaAmigo();
}

function mostrarListaAmigo() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";

  amigos.forEach((nombre, index) => {
    const li = document.createElement("li");
    li.textContent = nombre;

    const btn = document.createElement("button");
    btn.textContent = "❌";
    btn.className = "btn-eliminar";
    btn.onclick = () => eliminarAmigo(index);

    li.appendChild(btn);
    lista.appendChild(li);
  });
}

function eliminarAmigo(index) {
  amigos.splice(index, 1);
  mostrarListaAmigo();
}

function sortearAmigo() {
  if (amigos.length < 2) {
    alert("Necesitas al menos 2 amigos para sortear");
    return;
  }

  const asignaciones = [];
  let disponibles = [...amigos];

  amigos.forEach(de => {
    const posibles = disponibles.filter(p => p.toLowerCase() !== de.toLowerCase());
    const elegido = posibles[Math.floor(Math.random() * posibles.length)];
    asignaciones.push({ de, para: elegido });
    disponibles = disponibles.filter(p => p.toLowerCase() !== elegido.toLowerCase());
  });

  const resultado = document.getElementById("resultado");
  resultado.innerHTML = "";
  asignaciones.forEach(({ de, para }) => {
    const li = document.createElement("li");
    li.textContent = `🎁 ${de} le toca: ${para}`;
    resultado.appendChild(li);
  });

  document.getElementById("sonidoSorteo").play();
}

function reiniciarJuego() {
  amigos = [];
  document.getElementById("listaAmigos").innerHTML = "";
  document.getElementById("resultado").innerHTML = "";
}