document.getElementById('form').addEventListener('submit', function(event) {

    event.preventDefault();


    const nombre = document.getElementById('name').value.trim();
    const telefono = document.getElementById('fon').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
    const mensajeError = document.getElementById('error-register');


    if (nombre === "" || telefono === "" || email === "" || mensaje === "") {
        mensajeError.style.color = "#731500";
        mensajeError.innerText = "Todos los campos deben de completarse.";
        
    } else if (nombre.length < 3) {
        mensajeError.style.color = "#731500";
        mensajeError.innerText = "Ingresar nombre completo.";

    } else if (telefono.length < 8) {
        mensajeError.style.color = "#731500";
        mensajeError.innerText = "Ingresa un teléfono válido.";

    } else if (!email.includes("@")) {
        mensajeError.style.color = "#731500";
        mensajeError.innerText = "El formato de email no es válido.";

    } else {
        mensajeError.style.color = "#00074A"; 
        mensajeError.innerText = "¡Mensaje enviado con éxito!";
        
               event.target.reset();
    }
});

