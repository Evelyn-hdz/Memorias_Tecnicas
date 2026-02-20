const API_URL = 'http://localhost:3000/empresas';

async function cargarEmpresas() {
  const res = await fetch(API_URL);
  const empresas = await res.json();

  const contenedor = document.getElementById('empresas');
  contenedor.innerHTML = '';

  empresas.forEach(e => {
    const div = document.createElement('div');
    div.className = 'empresa-card';
    div.innerHTML = `
      <h3>${e.nombre}</h3>
      <p>${e.rfc}</p>
    `;

    div.onclick = () => {
      localStorage.setItem('empresa_id', e.id);
      localStorage.setItem('empresa_nombre', e.nombre);

      // 👇 REDIRIGE A SUCURSALES
      window.location.href = '../sucursales/menu-sucursales.html';
    };

    contenedor.appendChild(div);
  });
}

cargarEmpresas();
