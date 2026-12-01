document.getElementById("btnLogin").addEventListener("click", function () {
  const correoInput = document.getElementById("correo");
  const claveInput = document.getElementById("clave");
  const correo = correoInput.value.trim();
  const clave = claveInput.value.trim();
  const mensaje = document.getElementById("errorLogin");

  if (correo === "") {
    mensaje.textContent = "Ingresa tu correo electrónico.";
    correoInput.focus();
    mensaje.style.color = "red";
    return;
  }

  if (!correoInput.validity.valid) {
    mensaje.textContent = "Ingresa un correo electrónico válido.";
    correoInput.focus();
    mensaje.style.color = "red";
    return;
  }

  if (clave === "") {
    mensaje.textContent = "Ingresa tu contraseña.";
    claveInput.focus();
    mensaje.style.color = "red";
    return;
  }

  mensaje.textContent = "Datos ingresados correctamente.";
  mensaje.style.color = "green";
  
  localStorage.setItem('correo', correo);

  window.location.href = "Nicolas.Principal/index.html";



});