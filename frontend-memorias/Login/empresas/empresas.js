const API_URL = 'http://localhost:3000/empresas';

let editando = false;

async function cargarEmpresas() {
  const res = await fetch(API_URL);
  const data = await res.json();

  const tabla = document.getElementById('tabla');
  tabla.innerHTML = '';

  data.forEach(e => {
    tabla.innerHTML += `
      <tr>
        <td>${e.id}</td>
        <td>${e.nombre}</td>
        <td>${e.rfc}</td>
        <td>${e.direccion}</td>
        <td>${e.telefono}</td>
        <td>${e.email}</td>
        <td>
          <button class="btn-edit" onclick='editar(${JSON.stringify(e)})'>Editar</button>
          <button class="btn-delete" onclick="eliminar(${e.id})">Eliminar</button>
        </td>
      </tr>
    `;
  });
}

async function guardarEmpresa(e) {
  e.preventDefault();

  const empresa = {
    nombre: document.getElementById('nombre').value,
    rfc: document.getElementById('rfc').value,
    direccion: document.getElementById('direccion').value,
    telefono: document.getElementById('telefono').value,
    email: document.getElementById('email').value
  };

  const id = document.getElementById('id').value;

  if (id) {
    await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(empresa)
    });
  } else {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(empresa)
    });
  }

  limpiar();
  cargarEmpresas();
}

function editar(e) {
  document.getElementById('id').value = e.id;
  document.getElementById('nombre').value = e.nombre;
  document.getElementById('rfc').value = e.rfc;
  document.getElementById('direccion').value = e.direccion;
  document.getElementById('telefono').value = e.telefono;
  document.getElementById('email').value = e.email;
}

async function eliminar(id) {
  if (confirm('¿Eliminar empresa?')) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    cargarEmpresas();
  }
}

function limpiar() {
  document.getElementById('id').value = '';
  document.getElementById('nombre').value = '';
  document.getElementById('rfc').value = '';
  document.getElementById('direccion').value = '';
  document.getElementById('telefono').value = '';
  document.getElementById('email').value = '';
}

cargarEmpresas();
