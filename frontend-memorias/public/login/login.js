const form = document.getElementById('loginForm');
const mensaje = document.getElementById('mensaje');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const correo = document.getElementById('correo').value;
  const contrasena = document.getElementById('contrasena').value;

  mensaje.textContent = 'Validando...';
  mensaje.style.color = 'black';

  try {
    const response = await fetch('http://localhost:5500/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        correo_electronico: correo,
        contrasena: contrasena,
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.message || 'Credenciales incorrectas');
    }

    const data = await response.json();

    // Guardar usuario
    localStorage.setItem('usuario', JSON.stringify(data.user));

    mensaje.style.color = 'green';
    mensaje.textContent = 'Login exitoso';

    console.log('Usuario:', data.user);

    window.location.href = '../enlaces/index.html';

  } catch (error) {
    mensaje.style.color = 'red';
    mensaje.textContent = error.message;
    console.error(error);
  }
});