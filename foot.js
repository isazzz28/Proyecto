document.getElementById("btnLogin").addEventListener("click", function () {
  const correo = document.getElementById("correo").value.trim();
  const clave = document.getElementById("clave").value.trim();
  const mensaje = document.getElementById("errorLogin");

  if (correo === "" || clave === "") {
    mensaje.textContent = "Completa tu correo y contraseña.";
    mensaje.style.color = "red";
    return;
  }

  mensaje.textContent = "Datos ingresados correctamente.";
  mensaje.style.color = "green";
  
  localStorage.setItem('correo', correo);

  window.location.href = "Nicolas.Principal/index.html";



});