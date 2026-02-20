async function login() {
  const correo = document.getElementById("correo_electronico").value;
  const password = document.getElementById("password").value;

  const res = await fetch("http://localhost:3000/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ correo_electronico: correo, password: password })
  });

  if (res.ok) {
    // REDIRIGE A EMPRESAS
    window.location.href = "../Login/empresas/menu-empresas.html";
  } else {
    document.getElementById("msg").innerText = "Credenciales incorrectas";
  }
}
