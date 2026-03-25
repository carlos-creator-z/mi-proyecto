const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const password = document.getElementById("password");
const errorNombre = document.getElementById("errorNombre");
const errorCorreo = document.getElementById("errorCorreo");
const errorPassword = document.getElementById("errorPassword");
const confirm_pasword = document.getElementById("confirm_pasword")
const erroPassword = document.getElementById("erroPassword");
const mensajeExito = document.getElementById("mensajeExito");
formulario.addEventListener("submit", function (e) {
  e.preventDefault();
   errorNombre.textContent = "";
   errorCorreo.textContent = "";
   errorPassword.textContent = "";
   erroPassword.textContent = "";
   mensajeExito.textContent = "";

    let esValido = true;
    if (nombre.value.trim() === "") {
      errorNombre.textContent = "El nombre es obligatorio.";
     esValido = false;
    }
    if (correo.value.trim() === "") {
      errorCorreo.textContent = "El correo es obligatorio.";
      esValido = false;
    } else if (!validarCorreo(correo.value)) {
      errorCorreo.textContent = "Ingrese un correo válido.";
      esValido = false;
    }
    if (password.value.trim() === "") {
      errorPassword.textContent = "La contraseña es obligatoria.";
      esValido = false;
    } else if (password.value.length < 6) {
     errorPassword.textContent = "La contraseña debe tener al menos 6 caracteres.";
     esValido = false;
    }
    if (confirm_pasword.value !== password.value ) {
        erroPassword.textContent = "La confirmacion de la conrtraseña es obligatoria.";
        esValido = false;
    }
    if (esValido) {
        mensajeExito.textContent = "Formulario enviado correctamente.";
        formulario.reset();
    }
});
function validarCorreo(correo) {
const expresion = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
return expresion.test(correo);
}