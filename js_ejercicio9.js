const input = document.getElementById('input');
const agregarBtn = document.getElementById('agregar');
const listaTareas = document.getElementById('lista-tareas');
const limpiarBtn = document.getElementById('limpiar');

agregarBtn.addEventListener('click', agregarTarea);
limpiarBtn.addEventListener('click', limpiarTareasCompletadas);

function agregarTarea() {
  const tareaTexto = input.value.trim();
  if (tareaTexto !== '') {
    const tarea = {
      texto: tareaTexto,
      completada: false
    };
    guardarTareaEnLocalStorage(tarea);
    mostrarTarea(tarea);
    input.value = '';
  }
}

function mostrarTarea(tarea) {
  const li = document.createElement('li');
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = tarea.completada;
  checkbox.addEventListener('change', () => {
    tarea.completada = checkbox.checked;
    actualizarLocalStorage();
  });
  
  li.appendChild(document.createTextNode(tarea.texto));
  li.appendChild(checkbox);
  listaTareas.appendChild(li);
}

function guardarTareaEnLocalStorage(tarea) {
  let tareas = JSON.parse(localStorage.getItem('tareas')) || [];
  tareas.push(tarea);
  localStorage.setItem('tareas', JSON.stringify(tareas));
}

function actualizarLocalStorage() {
  const tareas = [];
  listaTareas.querySelectorAll('li').forEach(li => {
    const checkbox = li.querySelector('input[type="checkbox"]');
    const texto = li.textContent;
    tareas.push({ texto, completada: checkbox.checked });
  });
  localStorage.setItem('tareas', JSON.stringify(tareas));
}

function limpiarTareasCompletadas() {
  const tareas = JSON.parse(localStorage.getItem('tareas')) || [];
  const tareasFiltradas = tareas.filter(tarea => !tarea.completada);
  localStorage.setItem('tareas', JSON.stringify(tareasFiltradas));
  listaTareas.innerHTML = '';
  tareasFiltradas.forEach(mostrarTarea);
}

document.addEventListener('DOMContentLoaded', () => {
  const tareas = JSON.parse(localStorage.getItem('tareas')) || [];
  tareas.forEach(mostrarTarea);
});