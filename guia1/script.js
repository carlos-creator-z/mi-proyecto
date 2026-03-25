
const boton = document.getElementById("boton");
const mensaje = document.getElementById("mensaje");
boton.addEventListener("click", function () {

mensaje.textContent = "¡Has hecho clic en el botón!";
document.body.style.backgroundColor = "#89ff28";
});