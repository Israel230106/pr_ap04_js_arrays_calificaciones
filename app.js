"use strict";

let notas = [];

const notaInput = document.getElementById("notaInput");
const btnAgregar = document.getElementById("btnAgregar");
const btnOrdenAsc = document.getElementById("btnOrdenAsc");
const btnOrdenDesc = document.getElementById("btnOrdenDesc");
const btnLimpiar = document.getElementById("btnLimpiar");
const listaNotas = document.getElementById("listaNotas");
const txtResumen = document.getElementById("txtResumen");
const mensaje = document.getElementById("mensaje");


function init() {
  btnAgregar.addEventListener("click", agregarNota);
  btnOrdenAsc.addEventListener("click", ordenarAsc);
  btnOrdenDesc.addEventListener("click", ordenarDesc);
  btnLimpiar.addEventListener("click", limpiarTodo);

  notaInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      agregarNota();
    }
  });

  render();
}

init();


function agregarNota() {
  const valor = Number(notaInput.value);

  if (isNaN(valor) || valor < 0 || valor > 10) {
    mostrarMensaje("La nota debe ser un número entre 0 y 10.");
    return;
  }

  notas.push(valor);
  notaInput.value = "";
  notaInput.focus();
  render();
}

function ordenarAsc() {
  notas.sort((a, b) => a - b);
  render();
}

function ordenarDesc() {
  notas.sort((a, b) => b - a);
  render();
}

function limpiarTodo() {
  notas = [];
  render();
}


function render() {
  pintarLista();
  pintarResumen();
}

function pintarLista() {
  listaNotas.innerHTML = "";

  notas.forEach((nota) => {
    const li = document.createElement("li");
    li.textContent = nota.toFixed(1);
    listaNotas.appendChild(li);
  });
}

function pintarResumen() {
  if (notas.length === 0) {
    txtResumen.textContent = "Aún no hay notas.";
    return;
  }

  const total = notas.length;
  const media = calcularMedia(notas).toFixed(2);
  const max = calcularMax(notas);
  const min = calcularMin(notas);
  const aprobados = contarAprobados(notas);
  const suspensos = total - aprobados;

  txtResumen.textContent =
    `Total: ${total} | Media: ${media} | Máx: ${max} | Mín: ${min} | ` +
    `Aprobados: ${aprobados} | Suspensos: ${suspensos}`;
}


function calcularMedia(array) {
  let suma = 0;
  for (let n of array) {
    suma += n;
  }
  return suma / array.length;
}

function calcularMax(array) {
  let max = array[0];
  for (let n of array) {
    if (n > max) max = n;
  }
  return max;
}

function calcularMin(array) {
  let min = array[0];
  for (let n of array) {
    if (n < min) min = n;
  }
  return min;
}

function contarAprobados(array) {
  let contador = 0;
  for (let n of array) {
    if (n >= 5) contador++;
  }
  return contador;
}



let timeoutMensaje = null;

function mostrarMensaje(texto) {
  mensaje.textContent = texto;

  if (timeoutMensaje) {
    clearTimeout(timeoutMensaje);
  }

  timeoutMensaje = setTimeout(() => {
    limpiarMensaje();
  }, 3000);
}

function limpiarMensaje() {
  mensaje.textContent = "";
}
